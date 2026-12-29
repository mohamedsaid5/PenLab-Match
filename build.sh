#!/usr/bin/env bash
# bash build.sh PROJECT OUT.apk  (set KEYSTORE, SIGN_PASS and KEY_ALIAS)
set -euo pipefail
project=$(cd "${1:?Project root containing AndroidManifest.xml, res, assets and src}" && pwd)
out=$(realpath -m "${2:?output filename.apk}")
if [[ -z "${ANDROID_HOME:-}" && -f "$(dirname "$0")/env.sh" ]]; then source "$(dirname "$0")/env.sh"; fi
: "${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK root}"
: "${KEYSTORE:?Set KEYSTORE to the keystore path}"
: "${SIGN_PASS:?Set SIGN_PASS to the keystore password}"
: "${KEY_ALIAS:?Set KEY_ALIAS to the signer alias}"
export SIGN_PASS KEY_PASS="${KEY_PASS:-$SIGN_PASS}"
api="${ANDROID_JAR:-$ANDROID_HOME/platforms/android-35/android.jar}"
tools="${BUILD_TOOLS:-$ANDROID_HOME/build-tools/35.0.0}"
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
mkdir -p "$work"/{gen,classes,dex} "$(dirname "$out")"
"$tools/aapt2" compile --dir "$project/res" -o "$work/res.zip"
"$tools/aapt2" link -o "$work/base.apk" -I "$api" --manifest "$project/AndroidManifest.xml" \
    --java "$work/gen" -A "$project/assets" --auto-add-overlay "$work/res.zip"
find "$project/src" "$work/gen" -name '*.java' -print0 | xargs -0 "${JAVAC:-javac}" \
    -source 8 -target 8 -Xlint:-options -encoding UTF-8 -g:none -proc:none \
    -bootclasspath "$api:$tools/core-lambda-stubs.jar" -d "$work/classes"
find "$work/classes" -name '*.class' -print0 | xargs -0 "$tools/d8" --min-api 24 \
    --release --lib "$api" --output "$work/dex"
(cd "$work/dex"; zip -q -0 "$work/base.apk" classes*.dex)
"$tools/zipalign" -f -p 4 "$work/base.apk" "$work/aligned.apk"
"$tools/apksigner" sign --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
    --ks-pass env:SIGN_PASS --key-pass env:KEY_PASS --v4-signing-enabled false \
    --out "$work/final.apk" "$work/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs "$work/final.apk"
"$tools/zipalign" -c -p 4 "$work/final.apk"
"$tools/aapt" dump badging "$work/final.apk" | grep -E '^(package:|sdkVersion:|targetSdkVersion:|launchable-activity:|uses-permission:)'
cp "$work/final.apk" "$out"
sha256sum "$out"
