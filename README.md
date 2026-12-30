# PenLab Match

[**Open PenLab Match in your browser · افتح البرنامج مباشرة**](https://mohamedsaid5.github.io/PenLab-Match/)

Use the web app on a phone or computer without installing anything. For offline use, download the standalone HTML below.

**Find a replacement pen for your drawing tablet, identify an unfamiliar pen or check whether two models work together.** PenLab Match works offline in English and Arabic. You can use it without an account or a connected tablet.

[**Download PenLab Match 1.2.1 for Android (APK)**](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.2.1/PenLab-Match-1.2.1.apk) · [**دليل الاستخدام بالعربي**](README-AR.md) · [Release notes](https://github.com/mohamedsaid5/PenLab-Match/releases/tag/v1.2.1)

[**Download standalone HTML · تحميل بدون تثبيت**](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.2.1/PenLab-Match-1.2.1.html)

> **Already using 1.2.0 or earlier?** Keep the old app if you need its bookmarks and history. A new signing certificate and application ID allow **PenLab Match 1.2.1** to install alongside your existing version. Local data stays in the original app.

[![PenLab Match on Android, with model search, a compatibility check and synchronized photo zoom](docs/screens/overview.png)](docs/screens/overview.png)

## Single-file edition for phones and computers

1. Download [PenLab-Match-1.2.1.html](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.2.1/PenLab-Match-1.2.1.html) once. The 65.4 MiB file includes the app, catalog, fonts and all 486 photos at their original quality.
2. Open it from Downloads in a modern browser. If a file manager only shows a preview, choose **Open with** and select your browser.
3. Try `MD180UH` or `PW600`, identify a pen, compare models or zoom in on a photo. Only external reference links require internet access.

Bookmarks and history are separate from the Android app. Keep the same browser and file path. Persistence depends on local file storage support and browser privacy settings.

[File in this project](offline/PenLab-Match-1.2.1.html) · [Rebuild from source](docs/BUILD.md) · [Windows diagnostics](https://github.com/mohamedsaid5/DGtizers-PenLab)

## Install on Android

1. Download [PenLab-Match-1.2.1.apk](https://github.com/mohamedsaid5/PenLab-Match/releases/download/v1.2.1/PenLab-Match-1.2.1.apk) on a phone running Android 7.0 or later with an up-to-date Android System WebView.
2. Open the APK from Downloads and follow Android’s installation prompts. The source archives on GitHub are for developers.
3. Open **PenLab Match 1.2.1**. Tap the gear and choose **اللغة → English** to change the language. The same screen has the dark mode switch.

## Choose where to start

| On the home screen | What to do |
| --- | --- |
| **I have a tablet** | Search for the code on the back of your tablet. Try `MD180UH` to see the pens listed for the XPPen Artist Pro 19 (Gen 2). |
| **I have a pen** | Enter a name or code such as `PW600`. Tap the name to see the tablets listed for that pen. |
| **Identify a pen** | Try the illustrated six-question quiz. Choose a brand if you know it, then describe the pen. Skip any detail you can’t verify. |
| **Check a pair** | Choose the exact tablet revision and pen. Read the verdict and open its reference before ordering a replacement. |

Tap a **photo** in the results or details to see it full screen. Pinch or double-tap to zoom, drag to inspect the nib and buttons, or rotate the photo. Tap the percentage to return to the original view.

<p align="center">
  <a href="docs/screens/english.png"><img src="docs/screens/english.png" width="30%" alt="Checking a GAOMON pair in English"></a>
  <a href="docs/screens/questions.png"><img src="docs/screens/questions.png" width="30%" alt="Illustrated question about visible pen features"></a>
  <a href="docs/screens/found.png"><img src="docs/screens/found.png" width="30%" alt="Suggested pens based on the quiz answers"></a>
</p>

## Tell similar pens apart

1. In the quiz, count a side switch that clicks at both ends as two controls. Look at the tail, barrel and trim. If you have a ruler or scale, add the length or weight to narrow the results.
2. Tap **Compare top two** in the results. To pick pens yourself, open **Identify**, choose **Select to compare** and then **Compare with first**. Use **Add pen** to compare up to four pens.
3. Tap **Zoom together**. Pinch or drag one photo to inspect the same area on all of them. Some images have markers for features such as an eraser or a switch surround. Tinted table rows show documented differences. A dash means the detail is unavailable.
4. Check the printed pen code and tablet revision. Similar finishes can occur across models, and photos vary in quality and scale.

For example, search for `BT-16HD`. A retailer lists **W09** for the **8,192-level** version, while BOSTO lists **W10** for **16K**. The photos show silver and gold switch surrounds respectively. Confirm the pressure specification on your display before buying.

<p align="center">
  <a href="docs/screens/syncPh.png"><img src="docs/screens/syncPh.png" width="30%" alt="Synchronized zoom on XPPen pens"></a>
  <a href="docs/screens/compareHuion.png"><img src="docs/screens/compareHuion.png" width="30%" alt="Side-by-side Huion pen comparison"></a>
  <a href="docs/screens/wacom.png"><img src="docs/screens/wacom.png" width="30%" alt="Wacom Pro Pen 2 and its listed tablets"></a>
</p>

*Tap any screenshot to enlarge it. Screenshots show the app interface at a phone viewport.*

## Read a compatibility result

| Result | How to use it |
| --- | --- |
| **Listed by the manufacturer** | The manufacturer lists the pair. Check any generation or revision notes. |
| **Retailer listing** | A seller lists the pair. Confirm the exact revision with the seller. |
| **Incompatible** | A reference specifically rules out this combination. |
| **Unknown** | The catalog lacks evidence for this exact pair. It may still work. |

## Catalog and privacy

Version 1.2.1 includes **370 tablet models and revisions** across BOSTO, XPPen, Huion, DigiDraw, Wacom, VEIKK, UGEE, Xencelabs, GAOMON and TCL. All **105 pens** have photos and [identification notes](web/guide.json). **366 device entries** have photos. The other four show a generic purple icon. The [602 recorded pairings](web/catalog.json) include 35 retailer listings.

- Search, photos, the quiz and comparisons work offline. Opening an external source needs an internet connection.
- **Saved** stores bookmarks locally. **History** keeps up to 40 recent models and can be cleared.
- For hands-on pressure, button and USB tests on Windows, see [DGtizers PenLab](https://github.com/mohamedsaid5/DGtizers-PenLab).

## New photos in 1.2.1

Version 1.2.1 adds a photo of the [GAOMON PD1620](web/images/1842.jpg). It also includes higher-resolution photos for five pens and three tablets, a [close-up of the Hi-uni Digital nib](web/images/2060.jpg) and the [U-Pencil 311A in use](web/images/2061.jpg). New markers point to buttons, scroll wheels and erasers. Always confirm the model code before ordering a replacement.

<p align="center">
  <a href="docs/screens/source-wacom.png"><img src="docs/screens/source-wacom.png" width="30%" alt="Third button on Pro Pen 3D"></a>
  <a href="docs/screens/source-huion.png"><img src="docs/screens/source-huion.png" width="30%" alt="PW600 and PW600S button comparison"></a>
  <a href="docs/screens/source-xppen.png"><img src="docs/screens/source-xppen.png" width="30%" alt="X3 Pro Roller scroll wheel"></a>
</p>

## Development and corrections

[APK verification and tests](docs/VERIFICATION.md) · [Build from source](docs/BUILD.md) · [Report a missing model or correction](https://github.com/mohamedsaid5/PenLab-Match/issues/new)

Include the brand, exact model number, pen code and a manufacturer link if available. Leave out full serial numbers and personal details.

[**Developed by Glitch ↗**](https://github.com/mohamedsaid5)
