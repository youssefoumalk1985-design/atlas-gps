#!/usr/bin/env bash
# Manual APK build (no Gradle): aapt2 + javac + d8 + zipalign + apksigner.
# Requires JDK 21 + Android SDK 35 in ~/workspace/.apkbuild (see README).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUILD_HOME="$HOME/workspace/.apkbuild"
MANUAL="$BUILD_HOME/manual"
export JAVA_HOME="$BUILD_HOME/jdk"
BT=$(ls -d "$BUILD_HOME"/android-sdk/build-tools/*/ | sort -V | tail -1)
ANDROID_JAR="$BUILD_HOME/android-sdk/platforms/android-35/android.jar"
export PATH="$JAVA_HOME/bin:$PATH"

# Sync sources + web assets (offline fallback copy inside the APK)
cp "$ROOT/android-app/AndroidManifest.xml" "$MANUAL/AndroidManifest.xml"
mkdir -p "$MANUAL/src/com/youssefoumalk/atlasgps"
cp "$ROOT/android-app/src/com/youssefoumalk/atlasgps/MainActivity.java" \
   "$MANUAL/src/com/youssefoumalk/atlasgps/"
rm -rf "$MANUAL/assets/www"
mkdir -p "$MANUAL/assets/www"
for f in index.html landing.html sw.js counters.js update-check.js \
         manifest.webmanifest; do
  [ -f "$ROOT/$f" ] && cp "$ROOT/$f" "$MANUAL/assets/www/"
done
mkdir -p "$MANUAL/assets/www/icons"
cp "$ROOT/icons/icon.svg" "$MANUAL/assets/www/icons/"
cp -r "$ROOT/vendor" "$MANUAL/assets/www/"

cd "$MANUAL"
rm -rf build/classes build/dex build/res.zip build/unsigned.apk build/aligned.apk
mkdir -p build/classes build/dex
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/unsigned.apk -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml -A assets build/res.zip
javac -source 17 -target 17 -cp "$ANDROID_JAR" -d build/classes \
  src/com/youssefoumalk/atlasgps/MainActivity.java
"$BT/d8" --lib "$ANDROID_JAR" --output build/dex \
  build/classes/com/youssefoumalk/atlasgps/*.class
cd build && zip -q unsigned.apk -j dex/classes.dex && cd ..
"$BT/zipalign" -f 4 build/unsigned.apk build/aligned.apk
"$BT/apksigner" sign --ks build/debug.keystore \
  --ks-pass pass:android --key-pass pass:android \
  --out "$ROOT/atlas-gps.apk" build/aligned.apk
"$BT/apksigner" verify "$ROOT/atlas-gps.apk"
"$BT/aapt2" dump badging "$ROOT/atlas-gps.apk" | sed -n "1,5p" || true
ls -lh "$ROOT/atlas-gps.apk"
sha256sum "$ROOT/atlas-gps.apk"
