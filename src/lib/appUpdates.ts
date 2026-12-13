import { Capacitor, registerPlugin } from '@capacitor/core';
import { CapacitorUpdater } from '@capgo/capacitor-updater';
import { SUPABASE_URL } from './supabase';
import updatePublicKey from '../../update-signing-public.pem?raw';

const UPDATE_BUCKET_PATH = '/storage/v1/object/public/app-updates/';

interface UpdateManifest {
  signature: string;
  live: {
    version: string;
    nativeVersionCode: number;
    url: string;
    checksum: string;
  };
  android: AndroidUpdate;
}

export interface AndroidUpdate {
  versionCode: number;
  versionName: string;
  url: string;
  sha256: string;
  releaseNotes?: {
    ar: string[];
    en: string[];
  };
}

export interface UpdateCheckResult {
  currentVersionCode: number;
  liveUpdatePrepared: boolean;
  apkUpdate: AndroidUpdate | null;
}

export type UpdateUiState =
  | { status: 'idle' | 'checking' | 'installer-opened' }
  | { status: 'installing'; progress?: number }
  | { status: 'checked'; result: UpdateCheckResult }
  | { status: 'error'; error: string; result?: UpdateCheckResult };

interface AppUpdaterPlugin {
  getVersionInfo(): Promise<{ versionCode: number; versionName: string }>;
  downloadAndInstall(options: { url: string; sha256: string }): Promise<void>;
  addListener(
    eventName: 'downloadProgress',
    listener: (event: { percent: number; downloadedBytes: number; totalBytes: number }) => void
  ): Promise<{ remove: () => Promise<void> }>;
}

const AppUpdater = registerPlugin<AppUpdaterPlugin>('AppUpdater');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(canonicalJson).join(',')}]`;
  }
  if (isRecord(value)) {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`)
      .join(',')}}`;
  }
  const serialized = JSON.stringify(value);
  if (serialized === undefined) throw new Error('The update manifest cannot be verified.');
  return serialized;
}

function decodeBase64(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function verifyManifestSignature(value: unknown): Promise<boolean> {
  if (!isRecord(value) || typeof value.signature !== 'string') return false;
  const { signature, ...payload } = value;
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(signature)) return false;

  const publicKeyBytes = decodeBase64(
    updatePublicKey.replace(/-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----|\s/g, '')
  );
  const publicKey = await crypto.subtle.importKey(
    'spki',
    publicKeyBytes,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  return crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    publicKey,
    decodeBase64(signature),
    new TextEncoder().encode(canonicalJson(payload))
  );
}

function validateStorageUrl(value: unknown): string {
  if (typeof value !== 'string' || !SUPABASE_URL) {
    throw new Error('The update manifest contains an invalid file URL.');
  }

  const url = new URL(value);
  const supabaseOrigin = new URL(SUPABASE_URL).origin;
  if (
    url.protocol !== 'https:' ||
    url.origin !== supabaseOrigin ||
    !url.pathname.startsWith(UPDATE_BUCKET_PATH)
  ) {
    throw new Error('Update files must be hosted in the public Supabase app-updates bucket.');
  }

  return url.toString();
}

function parseUpdateManifest(value: unknown): UpdateManifest {
  if (
    !isRecord(value) ||
    typeof value.signature !== 'string' ||
    !isRecord(value.live) ||
    !isRecord(value.android)
  ) {
    throw new Error('The update manifest has an invalid format.');
  }

  const { live, android } = value;
  if (
    typeof live.version !== 'string' ||
    !/^[a-zA-Z0-9._-]{1,100}$/.test(live.version) ||
    !isPositiveInteger(live.nativeVersionCode) ||
    typeof live.checksum !== 'string' ||
    !/^[a-fA-F0-9]{64}$/.test(live.checksum) ||
    !isPositiveInteger(android.versionCode) ||
    typeof android.versionName !== 'string' ||
    android.versionName.length === 0 ||
    typeof android.sha256 !== 'string' ||
    !/^[a-fA-F0-9]{64}$/.test(android.sha256)
  ) {
    throw new Error('The update manifest is missing required version or integrity information.');
  }

  if (android.versionCode < live.nativeVersionCode) {
    throw new Error('The live update requires a newer Android app version.');
  }

  let releaseNotes: AndroidUpdate['releaseNotes'];
  if (isRecord(value.android) && isRecord(value.android.releaseNotes)) {
    const ar = value.android.releaseNotes.ar;
    const en = value.android.releaseNotes.en;
    if (Array.isArray(ar) && Array.isArray(en) &&
        ar.every((item) => typeof item === 'string') &&
        en.every((item) => typeof item === 'string')) {
      releaseNotes = { ar: ar as string[], en: en as string[] };
    }
  }

  return {
    signature: value.signature,
    live: {
      version: live.version,
      nativeVersionCode: live.nativeVersionCode,
      url: validateStorageUrl(live.url),
      checksum: live.checksum,
    },
    android: {
      versionCode: android.versionCode,
      versionName: android.versionName,
      url: validateStorageUrl(android.url),
      sha256: android.sha256,
      releaseNotes,
    },
  };
}

async function fetchUpdateManifest(): Promise<UpdateManifest> {
  if (!SUPABASE_URL) {
    throw new Error('Supabase is not configured for app updates.');
  }

  const response = await fetch(
    `${SUPABASE_URL}${UPDATE_BUCKET_PATH}latest.json`,
    { cache: 'no-store' }
  );
  if (!response.ok) {
    throw new Error(`Could not load the update manifest (HTTP ${response.status}).`);
  }

  const manifest = await response.json();
  if (!(await verifyManifestSignature(manifest))) {
    throw new Error('The update manifest signature is invalid.');
  }
  return parseUpdateManifest(manifest);
}

export async function initializeAndCheckUpdates(): Promise<UpdateCheckResult> {
  if (!Capacitor.isNativePlatform()) {
    throw new Error('App updates are available only in the Android app.');
  }

  const manifest = await fetchUpdateManifest();
  const { versionCode: currentVersionCode } = await AppUpdater.getVersionInfo();
  if (!Number.isSafeInteger(currentVersionCode) || currentVersionCode <= 0) {
    throw new Error('Could not read the installed app version.');
  }

  let liveUpdatePrepared = false;
  if (manifest.live.nativeVersionCode === currentVersionCode) {
    const [{ bundle: currentBundle }, { bundles }] = await Promise.all([
      CapacitorUpdater.current(),
      CapacitorUpdater.list(),
    ]);

    if (manifest.live.version !== currentBundle.version) {
      const bundle =
        bundles.find((item) => item.version === manifest.live.version) ??
        (await CapacitorUpdater.download({
          url: manifest.live.url,
          version: manifest.live.version,
          checksum: manifest.live.checksum,
        }));
      await CapacitorUpdater.next({ id: bundle.id });
      liveUpdatePrepared = true;
    }
  }

  return {
    currentVersionCode,
    liveUpdatePrepared,
    apkUpdate:
      Capacitor.getPlatform() === 'android' &&
      manifest.android.versionCode > currentVersionCode
        ? manifest.android
        : null,
  };
}

export async function installAndroidUpdate(update: AndroidUpdate): Promise<void> {
  if (Capacitor.getPlatform() !== 'android') {
    throw new Error('APK updates can only be installed on Android.');
  }
  await AppUpdater.downloadAndInstall({ url: update.url, sha256: update.sha256 });
}

export async function listenForAndroidUpdateProgress(
  callback: (progress: number) => void
): Promise<() => Promise<void>> {
  const listener = await AppUpdater.addListener('downloadProgress', (event) => {
    const percent = Math.max(0, Math.min(100, Math.round(event.percent)));
    callback(percent);
  });
  return listener.remove;
}
