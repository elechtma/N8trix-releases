# N8trix Clock · Updates

[Browse firmware and media downloads](https://github.com/elechtma/N8trix-releases/releases)

These updates are for N8trix clocks with the ESP32-S3 and the matching 16 MB dual-slot partition layout. Earlier builds use the DigiFrame name in the dashboard. Check the compatibility notes for your release before installing.

| Download | Where to use it |
| --- | --- |
| `.dfupdate` | Firmware and matching media together. Open the clock's web page and choose **Settings → Device maintenance → Update GIF library**. Leave the tab open during the restart. |
| `-update.bin` | Firmware only. Under **Device maintenance → Firmware**, select **Install a .bin by hand**. |
| `.dfmedia` | Media only. Choose **Update GIF library** and select the pack for the installed version. |

The media installer keeps edited files. Leave **Restore previously deleted stock GIFs** unchecked to preserve removals. You can select the optional Jewish holiday GIFs separately.

This repository is for compiled releases. [Browser previews](https://github.com/elechtma/N8trix-media) are hosted separately. The device plays its installed media locally.

N8trix is based on [DigiFrame by Manohar C](https://github.com/manoharc07/DigiFrame). Use is noncommercial under the [upstream licence and required notice](UPSTREAM.md). See also the [included library notices](NOTICES.md). Third-party assets retain their own licences.
