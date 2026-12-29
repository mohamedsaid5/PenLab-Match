# PenLab Match

**Find a pen for your drawing tablet, or check which tablets work with a pen you already have.**

[**Download the Android APK**](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.1.0/PenLab-Match-1.1.0.apk) · [**دليل الاستخدام بالعربي**](README-AR.md) · [Release notes](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.1.0) · [Build from source](docs/BUILD.md)

PenLab Match works offline in English and Arabic. Search by model number, check the exact revision and check the linked reference before ordering a replacement. No account or tablet connection is required.

<p align="center">
  <a href="docs/screens/overview.png"><img src="docs/screens/overview.png" width="940" alt="From right to left, start a search, identify a BOSTO pen and compare W09 with W10"></a>
</p>

## Install on Android

1. Download [PenLab-Match-1.1.0.apk](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.1.0/PenLab-Match-1.1.0.apk) on a phone with Android 7.0 or later and an up-to-date Android System WebView.
2. Open the APK from Downloads and follow Android’s installation prompts. The source archives on the release page are for developers.
3. Open **PenLab Match**. To use English, tap the gear and choose **اللغة → English**. You can switch between dark and light themes on the same screen.

## Look up a match

| Start with | What to do |
| --- | --- |
| A drawing tablet or pen display | Tap **I have a tablet**. Type the model number from the back label, such as `MD180UH`. Open the matching revision to see its pen list. |
| A pen | Tap **I have a pen**. Type its name or code, such as `PW600`. Tap the pen and search within the list of compatible devices. |
| Two similar names | Check the brand, suffix and generation. Try `G960S` and `G960S+` separately. Read the note about the exact revision before choosing a replacement. |

Choose **All brands** to view every manufacturer. Tap a **name** to open compatibility details. Tap a **photo** directly in the list, comparison or detail view to open it full screen. Pinch or double-tap to zoom, drag to inspect buttons and use the rotation control to change orientation. Tap the percentage to reset zoom. Back returns to your search.

## Tell similar pens apart

1. Open **Identify**, select a brand and look for a visible feature such as a rear eraser, roller or button count. The filter covers only pens with documented features.
2. Tap **Select to compare** on one pen and **Compare with first** on another. Type the tablet code below the photos to check both records. If a tablet lists multiple pens, **Compare listed pens** opens the comparison from the tablet page.
3. Check the pen code on the box and the exact tablet revision. For example, the BOSTO **W09** and **W10** photos show silver and gold switch surrounds, respectively. Both pens have the same listed length. Colors can vary and some stores reuse a single photo for several models.

Search for `BT-16HD` to see why the revision matters. The **8192** entry lists **W09** based on a retailer reference. The **16K** entry lists **W10** based on a manufacturer reference. Check the pressure specification for your exact display before ordering.

<p align="center">
  <a href="docs/screens/guide-en.png"><img src="docs/screens/guide-en.png" width="30%" alt="Identify a BOSTO pen in English"></a>
  <a href="docs/screens/ph.png"><img src="docs/screens/ph.png" width="30%" alt="Compare XPPen PH2 and PH3"></a>
  <a href="docs/screens/tablet-view.png"><img src="docs/screens/tablet-view.png" width="30%" alt="Full-screen photo of a BOSTO tablet"></a>
</p>

*Screenshots show the bundled interface rendered at a phone viewport. Select an image to enlarge it.*

## What the catalog covers

Version 1.1.0 includes **327 tablet models and revisions**, **90 pens** and **546 [pair records](web/catalog.json)** across BOSTO, XPPen, Huion, DigiDraw, Wacom, VEIKK, UGEE, Xencelabs, GAOMON and TCL. This includes **56 BOSTO models and revisions** and [identification notes](web/guide.json) for 39 pens across the catalog.

- **Official source** opens the manufacturer reference. **Retailer source** and **Check revision** flag seller listings for separate confirmation. Opening a reference requires internet access.
- **Unlisted** means the catalog has no record of the combination. Photos are illustrative and shown at different scales. Purple symbols stand in for missing photos.
- **Saved** keeps bookmarks on this device. **History** shows up to 40 recently opened models and can be cleared.
- The APK declares no Android permissions. Search, filters and photos work without a network connection.
- PenLab Match looks up model compatibility. For hands-on pressure, button and USB checks on Windows, see [DGtizers PenLab](https://github.com/mohamedsaid5/DGtizers-PenLab).

## Release and development

[APK checksum and test coverage](docs/VERIFICATION.md) · [Build and catalog instructions](docs/BUILD.md) · [Report a missing pairing](https://github.com/mohamedsaid5/PenLab-Match/issues/new)

For a correction, include the brand, exact model number, pen code and a manufacturer link if available. Leave out full serial numbers and personal details.

[**Developed by Glitch ↗**](https://github.com/mohamedsaid5)
