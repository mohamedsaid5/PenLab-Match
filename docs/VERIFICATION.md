# PenLab Match 1.0.0 verification

[Android release](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.0.0) · [Source build instructions](BUILD.md)

| Field | Value |
| --- | --- |
| File | `PenLab-Match-1.0.0.apk` |
| Package | `com.glitch.penlabmatch` |
| Version | 1.0.0 · version code 1 |
| Size | 12,502,568 bytes |
| Minimum Android | 7.0 · API 24 |
| Target API | 35 |
| APK SHA-256 | `3a2fc7d68de25e7588ca6b5685e8bf9927c339082031f444a706fbcea3f37963` |
| Signer certificate SHA-256 | `5b28f000d2517273a69f1da29e9a28ed35379289035c979332354546b85d5672` |

## Check a download

In PowerShell, run the following command from the folder containing the APK. Compare its output with the APK SHA-256 above.

```powershell
Get-FileHash -Path .\PenLab-Match-1.0.0.apk -Algorithm SHA256
```

With Android SDK Build Tools on your path, inspect the signature using this command.

```sh
apksigner verify --verbose --print-certs PenLab-Match-1.0.0.apk
```

## What was tested

- The original APK passed signature verification with v2 and v3 and passed the alignment check. The 208 packaged files matched a second build from the source archive.
- Offline tests checked both lookup directions for all 458 pairings, decoded all 200 local product images and exercised model variants, Arabic digits, brand filters, back navigation, photo enlargement, bookmarks, history and language preferences.
- The shared interface ran in Chromium at five viewport sizes in Arabic and English. A separate test loaded assets from the signed APK at the same local origin used by the Android app.

The Android 12 emulator restarted during system startup before installation completed. Native startup and installation on a physical phone remain unverified. The catalog records published compatibility and does not test hardware or guarantee that every manufacturer page remains online.
