# PenLab Match 1.2.0 verification

[Android release](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.2.0) · [Source build instructions](BUILD.md)

| Field | Value |
| --- | --- |
| File | `PenLab-Match-1.2.0.apk` |
| Package | `com.glitch.penlabmatch.mobile` |
| Version | 1.2.0 · version code 3 |
| Size | 48,832,919 bytes |
| Minimum Android | 7.0 · API 24 |
| Target API | 35 |
| APK SHA-256 | `d7d14671c57a10c97847c28a4c0fb2bb311b09720ad9d016080453e4344bf793` |
| Signer certificate SHA-256 | `7e57f7f30fa98fe2b6f194658c618e16404850483d0d2ec2bf198bc8a799b5ec` |

The 1.2.0 release uses a new application ID and certificate. It installs alongside 1.1.0. Saved items and history stay in the original app.

## Check a download

In PowerShell, run the following command from the folder containing the APK. Compare its output with the APK SHA-256 above.

```powershell
Get-FileHash -Path .\PenLab-Match-1.2.0.apk -Algorithm SHA256
```

With Android SDK Build Tools on your path, inspect the signature using this command.

```sh
apksigner verify --verbose --print-certs PenLab-Match-1.2.0.apk
```

## What was tested

- The original APK passed signature verification with v2 and v3 and passed the alignment check. The 492 packaged files matched a second build from the source archive.
- Offline tests checked both lookup directions for all 602 pairings, decoded all 484 local product images and exercised model variants, Arabic digits, brand filters, back navigation, photo enlargement, bookmarks, history and language preferences.
- Touch tests covered image viewing directly from both result lists, pinch and double-tap zoom, panning, rotation and Back. Identification tests covered multiple simultaneous traits, BOSTO revisions, mixed references and changing either pen in a comparison.
- The compatibility checker was tested against the catalog for all 38,850 device and pen combinations, including seller listings, documented exclusions and unknowns. Guided identification, additional pictures, four-pen comparisons, synchronized zoom and Arabic and English layouts were exercised offline.
- The shared interface ran in Chromium at five viewport sizes in Arabic and English. A separate test loaded assets from the signed APK at the same local origin used by the Android app.

Installation and native startup on physical Android hardware remain unverified. The catalog records published compatibility and does not test hardware or guarantee that every manufacturer page remains online.
