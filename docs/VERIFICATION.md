# PenLab Match 1.2.1 verification

[Android release](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.2.1) · [Source build instructions](BUILD.md)

| Field | Value |
| --- | --- |
| File | `PenLab-Match-1.2.1.apk` |
| Package | `com.glitch.penlabmatch.catalog` |
| Version | 1.2.1 · version code 4 |
| Size | 50,233,887 bytes |
| Minimum Android | 7.0 · API 24 |
| Target API | 35 |
| APK SHA-256 | `6ee5a4e0a0ed7ce618c445e33529a61ac142e0e90c3c1a3e659cee699010b4c1` |
| Signer certificate SHA-256 | `b5c5d8b10265011fe9a14cca9bf8609e84a5d7367be6a412293a7a2126dc82c8` |

Version 1.2.1 installs alongside 1.2.0 and earlier versions because it has a different application ID and signing certificate. The old app retains its saved items and history until it is uninstalled.

## Check a download

In PowerShell, run the following command from the folder containing the APK. Compare its output with the APK SHA-256 above.

```powershell
Get-FileHash -Path .\PenLab-Match-1.2.1.apk -Algorithm SHA256
```

With Android SDK Build Tools on your path, inspect the signature using this command.

```sh
apksigner verify --verbose --print-certs PenLab-Match-1.2.1.apk
```

## What was tested

- The release APK passed signature verification with v2 and v3 and passed the alignment check. The 494 packaged files matched a second build from the source archive.
- Offline tests checked both lookup directions for all 602 pairings, decoded all 486 local product images and exercised model variants, Arabic digits, brand filters, back navigation, photo enlargement, bookmarks, history and language preferences.
- Touch tests covered image viewing directly from both result lists, pinch and double-tap zoom, panning, rotation and Back. Identification tests covered multiple simultaneous traits, BOSTO revisions, mixed references and changing either pen in a comparison.
- The compatibility checker was tested against the catalog for all 38,850 device and pen combinations, including seller listings, documented exclusions and unknowns. Guided identification, additional pictures, four-pen comparisons, synchronized zoom, detail markers on similar pens and Arabic and English layouts were exercised offline.
- The shared interface ran in Chromium at five viewport sizes in Arabic and English. A separate test loaded assets from the signed APK at the same local origin used by the Android app.

Installation and native startup on physical Android hardware remain unverified. The catalog records published compatibility and does not test hardware or guarantee that every manufacturer page remains online.
