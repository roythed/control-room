#!/bin/bash
# Builds every package of the current version from site/
set -e; cd "$(dirname "$0")"; N="Control Room"
node i18n/build.js | head -1; [ -f site/en/manual.pdf ] || cp site/manual.pdf site/en/manual.pdf; python3 package.py | tail -1; rm -rf /tmp/L/C; python3 -c "import zipfile;zipfile.ZipFile('$N - Browser.zip').extractall('/tmp/L/C')"
timeout 240 python3 manual_shots.py >/dev/null 2>&1; python3 manual.py >/dev/null 2>&1; rm -rf /tmp/L/C; python3 -c "import zipfile;zipfile.ZipFile('$N - Browser.zip').extractall('/tmp/L/C')"; timeout 240 python3 manual_shots.py en >/dev/null 2>&1; python3 manual.py en >/dev/null 2>&1; cp site/manual.pdf "$N - Guide (Hebrew).pdf"; cp site/en/manual.pdf "$N - Guide (English).pdf"; python3 package.py | tail -1
rm -rf /tmp/out; NODE_PATH=/tmp/pk/node_modules node desktop/build.js >/dev/null 2>&1
bash android/build.sh /tmp/hb.apk >/dev/null 2>&1; cp /tmp/hb.apk "$N - Android.apk"
for a in "arm64:Mac M" "x64:Mac Intel"; do d="/tmp/out/Control Room-darwin-${a%%:*}"; /tmp/rc/bin/rcodesign sign "$d/Control Room.app" >/dev/null 2>&1; rm -f /tmp/m.zip; (cd "$d" && zip -9qry /tmp/m.zip "Control Room.app"); mv /tmp/m.zip "$N - ${a#*:}.zip"; done
python3 - <<'P'
import zipfile,os
s='/tmp/out/Control Room-win32-x64';z=zipfile.ZipFile('Control Room - Windows.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9)
for d,_,f in os.walk(s):
  for x in f:p=os.path.join(d,x);z.write(p,'Control Room/'+os.path.relpath(p,s))
z.close()
P
cat fingerprint.txt
