package com.auramedelite.animeclash;

import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;

@CapacitorPlugin(name = "AppUpdater")
public class AppUpdaterPlugin extends Plugin {
    private static final String UPDATE_HOST = "kulbzoakqmmrgwfdkmem.supabase.co";
    private static final long MAX_APK_SIZE = 250L * 1024L * 1024L;

    @PluginMethod
    public void getVersionInfo(PluginCall call) {
        try {
            PackageInfo packageInfo = getContext()
                .getPackageManager()
                .getPackageInfo(getContext().getPackageName(), 0);
            long versionCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                ? packageInfo.getLongVersionCode()
                : packageInfo.versionCode;

            JSObject result = new JSObject();
            result.put("versionCode", versionCode);
            result.put("versionName", packageInfo.versionName);
            call.resolve(result);
        } catch (Exception exception) {
            call.reject("Could not read the installed app version: " + exception.getMessage());
        }
    }

    @PluginMethod
    public void downloadAndInstall(PluginCall call) {
        String apkUrl = call.getString("url");
        String expectedSha256 = call.getString("sha256");
        Uri uri = apkUrl == null ? null : Uri.parse(apkUrl);

        if (
            uri == null ||
            !"https".equalsIgnoreCase(uri.getScheme()) ||
            !UPDATE_HOST.equalsIgnoreCase(uri.getHost()) ||
            expectedSha256 == null ||
            !expectedSha256.matches("(?i)[0-9a-f]{64}")
        ) {
            call.reject("The update URL or checksum is invalid.");
            return;
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getContext().getPackageManager().canRequestPackageInstalls()) {
            Intent settingsIntent = new Intent(
                android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:" + getContext().getPackageName())
            );
            getActivity().startActivity(settingsIntent);
            call.reject(
                "Allow this app to install updates, then check for updates again.",
                "INSTALL_PERMISSION_REQUIRED"
            );
            return;
        }

        Thread downloadThread = new Thread(() -> {
            File apkFile = new File(getContext().getCacheDir(), "anime-clash-update.apk");
            try {
                downloadAndVerify(apkUrl, expectedSha256, apkFile);
                getActivity().runOnUiThread(() -> openInstaller(call, apkFile));
            } catch (Exception exception) {
                apkFile.delete();
                call.reject("APK update download failed: " + exception.getMessage());
            }
        });
        downloadThread.start();
    }

    private void downloadAndVerify(String apkUrl, String expectedSha256, File destination) throws Exception {
        HttpURLConnection connection = (HttpURLConnection) new URL(apkUrl).openConnection();
        connection.setConnectTimeout(20000);
        connection.setReadTimeout(60000);
        connection.setInstanceFollowRedirects(true);

        try {
            int responseCode = connection.getResponseCode();
            if (responseCode != HttpURLConnection.HTTP_OK) {
                throw new IllegalStateException("The update server returned HTTP " + responseCode + ".");
            }

            long contentLength = connection.getContentLengthLong();
            if (contentLength > MAX_APK_SIZE) {
                throw new IllegalStateException("The APK exceeds the allowed size.");
            }

            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            long downloadedBytes = 0;
            try (InputStream input = connection.getInputStream(); FileOutputStream output = new FileOutputStream(destination)) {
                byte[] buffer = new byte[8192];
                int bytesRead;
                long lastReportedPercent = -1;
                while ((bytesRead = input.read(buffer)) != -1) {
                    downloadedBytes += bytesRead;
                    if (downloadedBytes > MAX_APK_SIZE) {
                        throw new IllegalStateException("The APK exceeds the allowed size.");
                    }
                    digest.update(buffer, 0, bytesRead);
                    output.write(buffer, 0, bytesRead);
                    if (contentLength > 0) {
                        long percent = (downloadedBytes * 100L) / contentLength;
                        if (percent != lastReportedPercent) {
                            lastReportedPercent = percent;
                            JSObject progress = new JSObject();
                            progress.put("percent", percent);
                            progress.put("downloadedBytes", downloadedBytes);
                            progress.put("totalBytes", contentLength);
                            notifyListeners("downloadProgress", progress);
                        }
                    }
                }
            }

            String actualSha256 = toHex(digest.digest());
            if (!MessageDigest.isEqual(
                actualSha256.getBytes(StandardCharsets.US_ASCII),
                expectedSha256.toLowerCase(Locale.ROOT).getBytes(StandardCharsets.US_ASCII)
            )) {
                throw new SecurityException("The downloaded APK checksum does not match.");
            }
        } finally {
            connection.disconnect();
        }
    }

    private void openInstaller(PluginCall call, File apkFile) {
        try {
            Uri apkUri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                apkFile
            );
            Intent installIntent = new Intent(Intent.ACTION_VIEW);
            installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(installIntent);
            call.resolve();
        } catch (Exception exception) {
            call.reject("Could not open the Android installer: " + exception.getMessage());
        }
    }

    private String toHex(byte[] bytes) {
        StringBuilder result = new StringBuilder(bytes.length * 2);
        for (byte value : bytes) {
            result.append(String.format(Locale.ROOT, "%02x", value & 0xff));
        }
        return result.toString();
    }
}
