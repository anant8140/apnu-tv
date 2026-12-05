#!/bin/sh
# Build the Android TV app as ApnuTV-androidtv.apk (debug-signed, for installing yourself).
# Needs the Android SDK (ANDROID_HOME or ~/Library/Android/sdk) and Java 17-21.
set -e
cd "$(dirname "$0")/android"
[ -f local.properties ] || echo "sdk.dir=${ANDROID_HOME:-$HOME/Library/Android/sdk}" > local.properties
./gradlew assembleDebug -q
cp app/build/outputs/apk/debug/app-debug.apk ../ApnuTV-androidtv.apk
rm -rf app/build build
echo "Built ApnuTV-androidtv.apk"
