# PenLab Match

**Find a pen for your drawing tablet, or check which tablets work with a pen you already have.**

[**Download the Android APK**](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.0.0/PenLab-Match-1.0.0.apk) · [**دليل الاستخدام بالعربي**](README-AR.md) · [Release notes](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.0.0) · [Build from source](docs/BUILD.md)

PenLab Match works offline in English and Arabic. Search by model number, check the exact revision and open the manufacturer's reference before ordering a replacement. No account or tablet connection is required.

<p align="center">
  <a href="docs/screens/overview.png"><img src="docs/screens/overview.png" width="940" alt="From right to left, search by tablet, view the matching pens, then open a pen to see compatible tablets"></a>
</p>

## Install on Android

1. Download [PenLab-Match-1.0.0.apk](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.0.0/PenLab-Match-1.0.0.apk) on a phone with Android 7.0 or later and an up-to-date Android System WebView.
2. Open the APK from Downloads and follow Android’s installation prompts. The source archives on the release page are for developers.
3. Open **PenLab Match**. To use English, tap the gear and choose **اللغة → English**. You can switch between dark and light themes on the same screen.

## Look up a match

| Start with | What to do |
| --- | --- |
| A drawing tablet or pen display | Tap **I have a tablet**. Type the model number from the back label, such as `MD180UH`. Open the matching revision to see its pen list. |
| A pen | Tap **I have a pen**. Type its name or code, such as `PW600`. Tap the pen and search within the list of compatible devices. |
| Two similar names | Check the brand, suffix and generation. Try `G960S` and `G960S+` separately. Read the note about the exact revision before choosing a replacement. |

Swipe the brand row to see all seven manufacturers. Tap a match to follow it in the other direction. Tap a product photo on its detail page for a larger view. **Official source** opens the manufacturer's page in your browser and needs internet access.

<p align="center">
  <a href="docs/screens/light.png"><img src="docs/screens/light.png" width="30%" alt="Tablet search in English with the light theme"></a>
  <a href="docs/screens/pens-list.png"><img src="docs/screens/pens-list.png" width="30%" alt="Pen search in Arabic with brand filters"></a>
  <a href="docs/screens/huion.png"><img src="docs/screens/huion.png" width="30%" alt="Device results for Huion PW600 with manufacturer links"></a>
</p>

*Screenshots show the bundled interface rendered at a phone viewport. Select an image to enlarge it.*

## What the catalog covers

Version 1.0.0 lists **259 device models and revisions**, **74 pens** and **458 documented pairings** across XPPen, Huion, DigiDraw, Wacom, VEIKK, UGEE and Xencelabs. Each pairing has a [source link in the catalog](web/catalog.json). A missing entry means the guide has no record of that combination. Product images are illustrative. Purple icons stand in for missing photos.

- **Saved** keeps bookmarks on this device. **History** shows up to 40 recently opened models and can be cleared.
- The APK declares no Android permissions. Search, filters and photos work without a network connection.
- PenLab Match looks up model compatibility. For hands-on pressure, button and USB checks on Windows, see [DGtizers PenLab](https://github.com/mohamedsaid5/DGtizers-PenLab).

## Release and development

[APK checksum and test coverage](docs/VERIFICATION.md) · [Build and catalog instructions](docs/BUILD.md) · [Report a missing pairing](https://github.com/mohamedsaid5/PenLab-Match/issues/new)

For a correction, include the brand, exact model number, pen code and a manufacturer link if available. Leave out full serial numbers and personal details.

[**Developed by Glitch ↗**](https://github.com/mohamedsaid5)
