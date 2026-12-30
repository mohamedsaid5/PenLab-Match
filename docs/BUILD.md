# Building PenLab Match

The native app hosts a local catalog in Android System WebView. It declares no permissions. Bookmarks, history, language and theme use local storage. The browser version requires JavaScript. Some mobile file viewers block scripts or persistent storage, so open the file in a browser.

- `web/catalog.json` holds one record per listed pen and device pair. Each source URL and any conditional notes belong to that pair. Device and pen names are scoped by brand.
- `web/images` contains the local product photos used in both lists and the full-screen viewer. The HTML renderer uses generic icons for entries without a verified picture.
- `web/index.html`, `web/style.css`, `web/app.js`, `web/viewer.js`, `web/identify.js`, `web/discover.js` and `web/compare.js` contain the shared interface. `app/src` contains the Android adapter.
- `web/guide.json` contains bilingual identification cues, their sources, filter traits, suggested comparison pairs, optional measurements, detail images and explicit incompatibility records.
- `tools/assemble.py` generates Android assets or a standalone HTML file. The Android project uses generated files under `app/assets`. Rebuild the assets before packaging.

## Build

To check the published APK against its original assets, check out [v1.2.1](https://github.com/mohamedsaid5/PenLab-Match/tree/v1.2.1) before running `tools/assemble.py` and `tests/check_apk.py`. Use a matching local build for the APK check when testing other revisions.

The Android application ID for 1.2.1 is `com.glitch.penlabmatch.catalog`. Its launcher still uses the fully qualified Java class `com.glitch.penlabmatch.MainActivity`. This installs alongside 1.2.0 and 1.1.0 and keeps separate local storage. Use the same application ID and signing certificate for future in-place updates.

Use Linux or WSL, Python 3.10 or newer, a JDK with `javac`, `zip`, Android SDK Platform 35 and Android Build Tools 35.0.0. Set `ANDROID_HOME` to the SDK location. `JAVA_HOME` and `PATH` should point to the same JDK.

```sh
python3 tools/assemble.py
python3 tools/assemble.py PenLab-Match-1.2.1.html
```

Use your own signing key outside the source directory. The signing key for the supplied APK is private and is excluded from this repository. A build signed with another key requires a different package ID or removal of the previously installed build. Removing the app clears its local data.

```sh
export KEYSTORE="$HOME/.android/penlab-match.p12"
export KEY_ALIAS=penlab
read -rsp 'Keystore password ' SIGN_PASS
export SIGN_PASS
bash build.sh app PenLab-Match-1.2.1.apk
unset SIGN_PASS
```

If the key password differs, provide `KEY_PASS` as an environment variable. The script verifies the signature, checks alignment and prints a SHA-256 digest.

## GitHub Pages

[Open the public app](https://mohamedsaid5.github.io/PenLab-Match/). The site uses the same catalog and JavaScript as the Android app. The browser loads fonts and product photos from the same site as needed.

Run `python3 tools/pages.py _site` from the root of a clean checkout. Choose an empty output folder. Run the web tests below with `_site/index.html` as the input. To update the public app, publish the contents of that folder, including `.nojekyll`, to the root of the `gh-pages` branch. Changes on `main` alone do not republish the site.

## Standalone HTML

The downloadable file is built from the same catalog, UI code and image files as the Android app. Use the checkout root and pass the output path explicitly to embed the photos. No local server is required. Rebuild and verify from the project root with these commands.

```sh
python3 tools/assemble.py offline/PenLab-Match-1.2.1.html
python3 tests/check.py offline/PenLab-Match-1.2.1.html
python3 tests/guide.py offline/PenLab-Match-1.2.1.html
python3 tests/discover.py offline/PenLab-Match-1.2.1.html
```

The 1.2.1 HTML SHA-256 is `832010e8f5b483f3ea8e8df6dafa573b1869230a299744f11d55bc5a92baab15`.

## Tests

Install Python Playwright and its Chromium browser. To use a system Chromium, set `CHROMIUM` to its absolute executable path.

```sh
python3 tests/check.py
python3 tests/check.py PenLab-Match-1.2.1.html
python3 tests/guide.py
python3 tests/discover.py
python3 tests/check_apk.py PenLab-Match-1.2.1.apk
```

These tests run offline. They check bidirectional indexing, local image decoding, model searches and revisions, languages, persistence, navigation and responsive layouts. The APK test compares packaged assets against the build and loads them in Chromium at the same intercepted origin used by the Android adapter. Physical pen operation and the current availability of external pages are outside these automated checks.

## Catalog updates

Keep the product names, codes, aliases and photos consistent when adding a second match for an existing device or pen. Include an HTTPS `source` for every pairing. Prefer manufacturer references. For retailer listings set `"seller": true` to show the revision warning and retailer attribution. Use `note` and `noteEn` together for revision, serial range, or other requirements. Device images use `photo` and pen images use `penPhoto`. Both keys are optional integers pointing to matching JPEG filenames. In `web/guide.json`, match the exact brand and pen names in the catalog. Supply both `ar` and `en` descriptions and an HTTPS reference for each cue. Keep observations separate from pairing records. Use the `negative` list only for a documented exclusion. Unlisted combinations automatically remain unknown. Reference additional image IDs in `photos` and include their source. Check `callouts` in `web/compare.js` before replacing a pen photo. Its marker coordinates are expressed as fractions of that specific image. Rebuild both editions after changes and run the tests.

## Credits

[Developed by Glitch](https://github.com/mohamedsaid5)

The catalog includes PenLab photos and additional images from product and support pages. See `penPhotoSource`, device references in the catalog, and the photo references in the guide. Images and trademarks belong to their respective owners. Review rights to third-party assets before public redistribution. Font notices for Inter and Noto Sans Arabic are included under [notices](../notices) and in Settings.
