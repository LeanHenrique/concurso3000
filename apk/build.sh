#!/bin/bash
# Requer (Ubuntu): aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-8-jdk-headless
set -e; cd "$(dirname "$0")"
J=/usr/lib/android-sdk/platforms/android-23/android.jar; J8=/usr/lib/jvm/java-8-openjdk-amd64/bin; rm -rf o; mkdir -p o/g o/c o/assets; cp -r ../docs o/assets/web; rm -f o/assets/web/sw.js o/assets/web/{icone512,atalho,apple,favicon}.png
aapt package -f -m -J o/g -M AndroidManifest.xml -S res -A o/assets -I $J -F o/a.apk
$J8/javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath $J -d o/c o/g/br/gabarito/R.java src/br/gabarito/*.java
dalvik-exchange --dex --min-sdk-version=24 --output=o/classes.dex o/c
(cd o && aapt add a.apk classes.dex >/dev/null); zipalign -f -p 4 o/a.apk o/b.apk
apksigner sign --ks chave.jks --ks-pass file:senha.txt --min-sdk-version 24 --out ../concurso3000.apk o/b.apk
apksigner verify --print-certs --min-sdk-version 24 ../concurso3000.apk; rm -f ../concurso3000.apk.idsig
