# 一键打包 APK（默认 Release，侧载安装更顺畅）
param(
  [ValidateSet('release', 'debug')]
  [string]$Variant = 'release'
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

# 使用项目内便携 JDK 21（Capacitor 8 需要 Java 21）
$jdkRoot = Get-ChildItem (Join-Path $root ".tools\jdk21") -Directory -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $jdkRoot) {
  Write-Error "JDK 21 not found at .tools\jdk21"
}
$env:JAVA_HOME = $jdkRoot.FullName
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

$androidDir = Join-Path $root "android"
$keystoreFile = Join-Path $androidDir "app\release.keystore"
$keystoreProps = Join-Path $androidDir "keystore.properties"

# Release 包需要签名文件（Demo 用固定密码，仅本地测试）
if ($Variant -eq 'release' -and -not (Test-Path $keystoreFile)) {
  Write-Host "Generating demo keystore for release build..."
  & "$env:JAVA_HOME\bin\keytool.exe" -genkeypair -v `
    -keystore $keystoreFile `
    -alias expensepack `
    -keyalg RSA -keysize 2048 -validity 10000 `
    -storepass expensepack123 -keypass expensepack123 `
    -dname "CN=ExpensePack Demo, OU=Demo, O=Demo, L=Guangzhou, ST=GD, C=CN"
}

if ($Variant -eq 'release' -and -not (Test-Path $keystoreProps)) {
  $content = "storeFile=app/release.keystore`nstorePassword=expensepack123`nkeyAlias=expensepack`nkeyPassword=expensepack123`n"
  [System.IO.File]::WriteAllText($keystoreProps, $content)
}

Push-Location $root
try {
  npm run build:android
  Push-Location $androidDir

  if ($Variant -eq 'release') {
    .\gradlew.bat assembleRelease --no-daemon
    $src = Join-Path $androidDir "app\build\outputs\apk\release\app-release.apk"
    $dstName = "ExpensePackAgent-release.apk"
  } else {
    .\gradlew.bat assembleDebug --no-daemon
    $src = Join-Path $androidDir "app\build\outputs\apk\debug\app-debug.apk"
    $dstName = "ExpensePackAgent-debug.apk"
  }

  Pop-Location

  $dstDir = Join-Path $root "release"
  New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
  $dst = Join-Path $dstDir $dstName
  Copy-Item $src $dst -Force
  Write-Host "APK ready: $dst"
  Write-Host "Release APK is for local sideload testing only."
} finally {
  Pop-Location
}
