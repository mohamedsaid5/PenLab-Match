# PenLab Match 1.1.0 verification

[Android release](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.1.0) · [Source build instructions](BUILD.md)

| Field | Value |
| --- | --- |
| File | `PenLab-Match-1.1.0.apk` |
| Package | `com.glitch.penlabmatch` |
| Version | 1.1.0 · version code 2 |
| Size | 15,351,560 bytes |
| Minimum Android | 7.0 · API 24 |
| Target API | 35 |
| APK SHA-256 | `c19a5dbaffdb84325c379e7f4db17db9ed27d4b88a52a9768f4bed7b47dc2baa` |
| Signer certificate SHA-256 | `5b28f000d2517273a69f1da29e9a28ed35379289035c979332354546b85d5672` |

## Check a download

In PowerShell, run the following command from the folder containing the APK. Compare its output with the APK SHA-256 above.

```powershell
Get-FileHash -Path .\PenLab-Match-1.1.0.apk -Algorithm SHA256
```

With Android SDK Build Tools on your path, inspect the signature using this command.

```sh
apksigner verify --verbose --print-certs PenLab-Match-1.1.0.apk
```

## What was tested

- The original APK passed signature verification with v2 and v3 and passed the alignment check. The 242 packaged files matched a second build from the source archive.
- Offline tests checked both lookup directions for all 546 pairings, decoded all 234 local product images and exercised model variants, Arabic digits, brand filters, back navigation, photo enlargement, bookmarks, history and language preferences.
- Touch tests covered image viewing directly from both result lists, pinch and double-tap zoom, panning, rotation and Back. Identification tests covered multiple simultaneous traits, BOSTO revisions, mixed references and changing either pen in a comparison.
- The shared interface ran in Chromium at five viewport sizes in Arabic and English. A separate test loaded assets from the signed APK at the same local origin used by the Android app.

Installation and native startup on physical Android hardware remain unverified. The catalog records published compatibility and does not test hardware or guarantee that every manufacturer page remains online.
