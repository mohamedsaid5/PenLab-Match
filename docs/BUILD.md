# Building PenLab Match

The native app hosts a local catalog in Android System WebView. It declares no permissions. Bookmarks, history, language and theme use local storage. The browser version requires JavaScript. Some mobile file viewers block scripts or persistent storage, so open the file in a browser.

- `web/catalog.json` holds one record per confirmed pen and device pair. Each source URL and any conditional notes belong to that pair. Device and pen names are scoped by brand.
- `web/images` contains local product thumbnails. The HTML renderer uses generic icons for entries without a verified picture.
- `web/index.html`, `web/style.css` and `web/app.js` contain the shared interface. `app/src` contains the Android adapter.
- `tools/assemble.py` generates Android assets or a standalone HTML file. The Android project uses generated files under `app/assets`. Rebuild the assets before packaging.

## Build

Use Linux or WSL, Python 3.10 or newer, a JDK with `javac`, `zip`, Android SDK Platform 35 and Android Build Tools 35.0.0. Set `ANDROID_HOME` to the SDK location. `JAVA_HOME` and `PATH` should point to the same JDK.

```sh
python3 tools/assemble.py
python3 tools/assemble.py PenLab-Match-1.0.0.html
```

Use your own signing key outside the source directory. The signing key for the supplied APK is private and is excluded from this repository. A build signed with another key requires a different package ID or removal of the previously installed build. Removing the app clears its local data.

```sh
export KEYSTORE="$HOME/.android/penlab-match.p12"
export KEY_ALIAS=penlab
read -rsp 'Keystore password ' SIGN_PASS
export SIGN_PASS
bash build.sh app PenLab-Match-1.0.0.apk
unset SIGN_PASS
```

If the key password differs, provide `KEY_PASS` as an environment variable. The script verifies the signature, checks alignment and prints a SHA-256 digest.

## Tests

Install Python Playwright and its Chromium browser. To use a system Chromium, set `CHROMIUM` to its absolute executable path.

```sh
python3 tests/check.py
python3 tests/check.py PenLab-Match-1.0.0.html
python3 tests/check_apk.py PenLab-Match-1.0.0.apk
```

These tests run offline. They check bidirectional indexing, local image decoding, model searches and revisions, languages, persistence, navigation and responsive layouts. The APK test compares packaged assets against the build and loads them in Chromium at the same intercepted origin used by the Android adapter. Physical pen operation and the current availability of external pages are outside these automated checks.

## Catalog updates

Keep the product names, codes, aliases and photos consistent when adding a second match for an existing device or pen. Add an official HTTPS `source` to every pair. Use `note` and `noteEn` together for revision, serial range, or other requirements. Device images use `photo` and pen images use `penPhoto`. Both keys are optional integers pointing to matching JPEG filenames. Rebuild both editions after changing the catalog and run the tests.

## Credits

[Developed by Glitch](https://github.com/mohamedsaid5)

Device images and selected pen thumbnails come from the PenLab catalog. Additional stylus images are linked to their original sources in `penPhotoSource`. Images and trademarks belong to their respective owners. Review rights to third-party assets before public redistribution. Font notices for Inter and Noto Sans Arabic are included under [notices](../notices) and in Settings.
