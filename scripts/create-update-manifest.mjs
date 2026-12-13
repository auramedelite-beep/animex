import { createHash, sign } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [bundleId, versionCodeInput, versionName, liveFileName, apkFileName] =
  process.argv.slice(2);
const versionCode = Number(versionCodeInput);

if (
  !bundleId ||
  !Number.isSafeInteger(versionCode) ||
  versionCode < 1 ||
  !versionName ||
  !liveFileName ||
  !apkFileName
) {
  throw new Error('Usage: node create-update-manifest.mjs <bundleId> <versionCode> <versionName> <liveZip> <apk>');
}

function readEnvValue(name) {
  const envFile = readFileSync('.env', 'utf8');
  const line = envFile.split(/\r?\n/).find((entry) => entry.startsWith(`${name}=`));
  if (!line) throw new Error(`Missing ${name} in .env.`);
  return line.slice(name.length + 1).trim();
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map(canonicalJson).join(',')}]`;
  }
  if (value !== null && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value);
}

const projectUrl = readEnvValue('VITE_SUPABASE_URL')
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const baseStorageUrl = `${projectUrl}/storage/v1/object/public/app-updates`;
const livePath = path.join('update-release', liveFileName);
const apkPath = path.join('update-release', apkFileName);
const liveBundle = readFileSync(livePath);
const apk = readFileSync(apkPath);
const privateKey = readFileSync('.update-signing-private.pem', 'utf8');

const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  live: {
    version: bundleId,
    nativeVersionCode: versionCode,
    url: `${baseStorageUrl}/${liveFileName}`,
    checksum: sha256(liveBundle),
  },
  android: {
    versionCode,
    versionName,
    url: `${baseStorageUrl}/${apkFileName}`,
    sha256: sha256(apk),
    releaseNotes: {
      ar: [
        'توحيد تقييم قوة الشخصيات على مقياس من 10 إلى 200.',
        'تحسين سرعة وسلاسة التنقل بين الأقسام.',
        'تحسين وضوح النصوص البنية والذهبية في الوضع النهاري.',
        'مشاركة نتيجة المباراة كصورة وإرسالها إلى التطبيقات.',
        'إزالة متجر المظهر.',
        'إضافة 107 شخصيات من سولو ليفيلنغ وهنتر × هنتر وبلاك كلوفر وديمون سلاير.',
        'الوضع النهاري والليلي من إعدادات الحساب.',
        'المواسم التصنيفية لمباريات الصديق مقابل الصديق.',
        'الإبلاغ عن الغش والمطابقات المشبوهة.',
        'تحسينات الاتصال وإعادة المزامنة وسبب الانسحاب.',
      ],
      en: [
        'Unified character power ratings on a scale from 10 to 200.',
        'Improved brown and gold text contrast in light mode.',
        'Share match results as an image with other apps.',
        'Smoother, faster navigation between sections.',
        'Removed the cosmetic store.',
        'Added 107 characters from Solo Leveling, Hunter x Hunter, Black Clover, and Demon Slayer.',
        'Day and night appearance modes in account settings.',
        'Seasonal ranking for Friend vs Friend matches.',
        'Match reporting and suspicious behavior review.',
        'Improved reconnect feedback and disconnect result reasons.',
      ],
    },
  },
};
const signature = sign('sha256', Buffer.from(canonicalJson(payload)), privateKey).toString('base64');
const manifest = { ...payload, signature };

writeFileSync('update-release/latest.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Created update-release/latest.json for Android ${versionName} (code ${versionCode}).`);
