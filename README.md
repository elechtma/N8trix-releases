# N8trix Clock · Updates

[Browse firmware and media downloads](https://github.com/elechtma/N8trix-releases/releases)

These updates are for N8trix clocks with the ESP32-S3 and the matching 16 MB dual-slot partition layout. Check the panel clock and refresh profile in the release notes and save a backup before upgrading. Keep the browser tab open through the restart.

On the clock’s web page, open **Settings → Device maintenance → Storage → Update firmware and media**. Earlier versions call this **Update GIF library**.

| Download | Where to use it |
| --- | --- |
| `.dfupdate` | Choose this file in the updater for the firmware and matching media together. |
| `.dfmedia` | Choose this file in the updater for media only. Match the pack to the installed firmware. |
| `-update.bin` | For firmware only, open **Device maintenance → Firmware → Install a .bin by hand**. |
| `-factory-*.bin` | Use USB for a new board or an intentional reset. **Factory images erase settings and media.** |
| `-Home-Assistant.zip` | Follow the included setup instructions to update the dashboard and refresh cached scripts. |
| `-animations.html` | Open the offline preview library in a browser. |

The media installer keeps edited files. Leave **Restore previously deleted stock GIFs** unchecked to preserve removals. Depending on the release, you can select Canadian and Jewish holiday artwork separately.

This repository is for compiled releases. [Browser previews](https://github.com/elechtma/N8trix-media) are hosted separately. The device plays its installed media locally.

N8trix is based on [DigiFrame by Manohar C](https://github.com/manoharc07/DigiFrame). Use is noncommercial under the [upstream licence and required notice](UPSTREAM.md). See also the [included library notices](NOTICES.md). Third-party assets retain their own licences.
