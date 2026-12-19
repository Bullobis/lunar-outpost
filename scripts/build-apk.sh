#!/usr/bin/env bash
# 把 web/ 同步进 Android 工程的 assets/www，并构建、签名 APK。
# 依赖：JDK 17（keytool/javac）、Android SDK（build-tools 34+、platform android-35）
# 可用环境变量覆盖：ANDROID_HOME / BUILD_TOOLS / ANDROID_JAR / KEYSTORE / KS_PASS / KEY_PASS / KEY_ALIAS
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

ANDROID_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
BT="${BUILD_TOOLS:-$(ls -d "$ANDROID_HOME"/build-tools/* 2>/dev/null | sort -V | tail -1 || true)}"
AJ="${ANDROID_JAR:-$(ls "$ANDROID_HOME"/platforms/android-*/android.jar 2>/dev/null | sort -V | tail -1 || true)}"
if [ -z "$BT" ] || [ -z "$AJ" ]; then
  echo "找不到 Android SDK：请设置 ANDROID_HOME，或显式传入 BUILD_TOOLS / ANDROID_JAR" >&2
  exit 1
fi

KEYSTORE="${KEYSTORE:-$ROOT/android/moon.keystore}"
KS_PASS="${KS_PASS:-moon123}"
KEY_PASS="${KEY_PASS:-moon123}"
KEY_ALIAS="${KEY_ALIAS:-moon}"
if [ ! -f "$KEYSTORE" ]; then
  echo "未找到签名密钥，生成新的密钥库：$KEYSTORE"
  keytool -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 \
    -validity 10000 -storepass "$KS_PASS" -keypass "$KEY_PASS" -dname "CN=Lunar Outpost, O=Open Source"
fi

# 1. 打包网页
bash "$ROOT/scripts/build-web.sh"

# 2. 同步静态资源到 Android assets
BUILD="$ROOT/android/build"
rm -rf "$BUILD"
mkdir -p "$BUILD/assets/www" "$BUILD/classes" "$BUILD/dex"
cp "$ROOT/web/index.html" "$ROOT/web/bundle.js" "$ROOT/web/styles.css" "$BUILD/assets/www/"
cp -r "$ROOT/web/assets" "$BUILD/assets/www/assets"

# 3. 资源编译与链接
"$BT/aapt2" compile --dir "$ROOT/android/res" -o "$BUILD/res.zip"
"$BT/aapt2" link -o "$BUILD/base.apk" -I "$AJ" \
  --manifest "$ROOT/android/AndroidManifest.xml" \
  -A "$BUILD/assets" "$BUILD/res.zip" --auto-add-overlay

# 4. Java -> dex
javac -source 8 -target 8 -bootclasspath "$AJ" -classpath "$AJ" \
  -d "$BUILD/classes" "$ROOT/android/src/com/lunar/outpost/MainActivity.java" 2>/dev/null
"$BT/d8" --release --lib "$AJ" --min-api 24 --output "$BUILD/dex" "$BUILD"/classes/com/lunar/outpost/*.class

# 5. 组装、对齐、签名
cp "$BUILD/base.apk" "$BUILD/unsigned.apk"
cp "$BUILD/dex/classes.dex" "$BUILD/classes.dex"
( cd "$BUILD" && zip -q unsigned.apk classes.dex )
"$BT/zipalign" -f 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"
mkdir -p "$ROOT/dist"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KS_PASS" --key-pass "pass:$KEY_PASS" \
  --out "$ROOT/dist/lunar-outpost.apk" "$BUILD/aligned.apk"
"$BT/apksigner" verify "$ROOT/dist/lunar-outpost.apk"
echo "OK: dist/lunar-outpost.apk"