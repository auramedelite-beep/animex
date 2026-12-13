$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Web app build failed.' }

npx.cmd cap sync android
if ($LASTEXITCODE -ne 0) { throw 'Capacitor Android sync failed.' }

$androidJbr = 'C:\Program Files\Android\Android Studio\jbr'
if (Test-Path (Join-Path $androidJbr 'bin\java.exe')) {
  $env:JAVA_HOME = $androidJbr
  $env:PATH = "$androidJbr\bin;$env:PATH"
}

& .\android\gradlew.bat -p android assembleDebug
if ($LASTEXITCODE -ne 0) { throw 'Android APK build failed.' }

$gradleFile = Get-Content '.\android\app\build.gradle' -Raw
$codeMatch = [regex]::Match($gradleFile, 'versionCode\s+(\d+)')
$nameMatch = [regex]::Match($gradleFile, 'versionName\s+"([^"]+)"')
if (-not $codeMatch.Success -or -not $nameMatch.Success) {
  throw 'Could not read Android versionCode and versionName.'
}

$versionCode = $codeMatch.Groups[1].Value
$versionName = $nameMatch.Groups[1].Value
$bundleId = "bundle-$versionCode-$(Get-Date -Format 'yyyyMMddHHmmss')"
$releaseDir = Join-Path $root 'update-release'
New-Item -ItemType Directory -Path $releaseDir -Force | Out-Null

$liveFileName = "live-$bundleId.zip"
$apkFileName = "ANIME-CLASH-v$versionName.apk"
$liveBundlePath = Join-Path $releaseDir $liveFileName
$distPath = Join-Path $root 'dist'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open(
  $liveBundlePath,
  [IO.Compression.ZipArchiveMode]::Create
)
try {
  Get-ChildItem -LiteralPath $distPath -File -Recurse | ForEach-Object {
    $relativePath = $_.FullName.Substring($distPath.Length).TrimStart([char[]]@('\', '/'))
    $entryName = $relativePath.Replace('\', '/')
    [IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $archive,
      $_.FullName,
      $entryName,
      [IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
}
finally {
  $archive.Dispose()
}
Copy-Item -LiteralPath '.\android\app\build\outputs\apk\debug\app-debug.apk' `
  -Destination (Join-Path $releaseDir $apkFileName) -Force
Copy-Item -LiteralPath '.\android\app\build\outputs\apk\debug\app-debug.apk' `
  -Destination (Join-Path $root $apkFileName) -Force

node .\scripts\create-update-manifest.mjs `
  $bundleId $versionCode $versionName $liveFileName $apkFileName
if ($LASTEXITCODE -ne 0) { throw 'Update manifest generation failed.' }

Write-Output "Upload latest.json, $liveFileName, and $apkFileName from $releaseDir to the Supabase app-updates bucket."
