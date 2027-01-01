#!/bin/bash
# Builds and signs the Android app from the same site files
set -e
cd "$(dirname "$0")/.."; J=/usr/lib/android-sdk/platforms/android-23/android.jar; O=/tmp/apk; rm -rf $O; mkdir -p $O/cls $O/assets
V=$(node -e "global.self={};require('./site/version.js');console.log(self.APP.version)"); sed "s/@@V@@/$V/g" android/AndroidManifest.xml > $O/AndroidManifest.xml; cp -r site $O/assets/site
aapt package -f -M $O/AndroidManifest.xml -S android/res -A $O/assets -I $J -F $O/a.apk
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath $J -d $O/cls $(find android/src -name '*.java') 2>&1 | grep -v "warning\|JAVA_TOOL" || true
dalvik-exchange --dex --min-sdk-version=24 --output=$O/classes.dex $O/cls 2>&1 | grep -v JAVA_TOOL || true
(cd $O && aapt add a.apk classes.dex >/dev/null); zipalign -f 4 $O/a.apk $O/b.apk
[ -f android/key.jks ] || keytool -genkeypair -keystore android/key.jks -storepass "$(cat android/key.pass 2>/dev/null || (openssl rand -hex 20 | tee android/key.pass))" -alias hb -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=Heder Bakara" 2>/dev/null
apksigner sign --ks android/key.jks --ks-pass file:android/key.pass --min-sdk-version 24 --out "$1" $O/b.apk
apksigner verify --verbose --min-sdk-version 24 "$1" 2>/dev/null | head -5
