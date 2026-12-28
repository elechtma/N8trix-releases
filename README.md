# N8trix Clock

[Download 1.5.57 and media v9](https://github.com/elechtma/N8trix-releases/releases/tag/v1.5.57) · [All releases](https://github.com/elechtma/N8trix-releases/releases) · [Update an existing clock](#update-an-existing-clock)

This public prerelease uses a 16 MHz panel bus and a 100 Hz minimum refresh. The driver calculates about 118 Hz on a single 64 × 64 panel. Check the timing profile before updating a clock that uses different settings.

## What’s new in 1.5.57

Choose **Classic**, **Kids**, **Toronto Skyline** or **Shuffle daily** under Display. New clocks start on Classic with a large time display, date, seconds bar and local weather. An existing Classic selection is preserved as Kids. Both previous Toronto selections use Toronto Skyline.

Under **Animations → GIFs**, each face has separate **Regular** and **Holidays** switches. Regular playback starts enabled on Kids only. Holidays start enabled on all three and follow your Calendar selections. Turning playback off keeps your GIF selections.

## First install on a blank board

You need an ESP32-S3 with 16 MB flash and octal PSRAM, such as an N16R8, a 64 × 64 HUB75E panel with 1/32 scan and a USB data cable. A factory image includes the bootloader, partition table, firmware and starter artwork. You can set up the clock without a GitHub account, Arduino IDE or Home Assistant.

**Writing a factory image replaces the whole flash, including saved settings and media.** If you already have a working N8trix clock, use the [update instructions](#update-an-existing-clock).

1. Download the [standard factory image](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57-factory-standard.bin) and [SHA256SUMS](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/SHA256SUMS). Compare the SHA-256 digest for the file you chose. The standard image has 24 GIFs. The optional [Jewish holidays edition](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57-factory-with-jewish-holidays.bin) includes 51 GIFs and ten character packs. Both contain the same application.
2. Connect the board to a computer over USB. Install [Espressif esptool 5](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/installation.html). Open a terminal in the download folder. Replace `PORT` below with the board’s serial port, for example `COM5` on Windows or `/dev/cu.usbmodem101` on macOS. Substitute the other filename if you chose the holiday edition.

   ```sh
   esptool --chip esp32s3 --port PORT write-flash 0x0 N8trix-1.5.57-factory-standard.bin
   ```

3. Wait for verification to finish, then reset the board if necessary. If the board will not connect, hold **BOOT**, tap **RESET**, release **BOOT** and check the port again. See [Espressif’s flashing guide](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html).
4. Scan the QR code on the panel to join the clock’s temporary **DigiFrame** Wi-Fi network. The manual password is `digiframe123`. Once connected, the panel changes the QR code to open [the clock’s setup page](http://192.168.4.1). Stay connected even if the phone reports no internet.
5. In **Settings → Wi-Fi**, enter the home network name and password and choose **Save & connect**. Use a 2.4 GHz network. Rejoin your home Wi-Fi and open [digiframe.local](http://digiframe.local) or the clock’s IP address from the router.
6. Set the time zone, weather location and day and night brightness. Optional holiday artwork is available in the media pack. Home Assistant is optional.

The QR codes work locally after the board has firmware. They join Wi-Fi and open setup. Version 1.5.57 uses manual firmware updates from the downloads above.

### Default panel connections

The following GPIO numbers match the factory firmware. Use the panel’s **IN** header. The E address line is required. Check your board and panel specifications before connecting power.

| HUB75E signal | ESP32-S3 GPIO in the same order |
| --- | --- |
| R1, G1, B1 | 4, 5, 6 |
| R2, G2, B2 | 7, 15, 16 |
| A, B, C, D, E | 18, 8, 9, 10, 42 |
| LAT, OE, CLK | 40, 2, 41 |

For a blank panel, join the hotspot manually and check **Settings → Device maintenance → Panel wiring** for your adapter and driver. Confirm a working trial before it expires.

## Update an existing clock

Save a backup first. These files expect the 16 MB N8trix dual-slot layout. Keep the web page open through the restart.

**Upgrading from 1.5.56 with current media v9** — Install the [firmware application](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57-update.bin) in **Device maintenance → Firmware → Install a .bin by hand**. Media v9 is unchanged. For Home Assistant, follow the [dashboard and integration 0.1.9 instructions in the archive](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57-Home-Assistant.zip).

**Coming from the public 1.5.42 build** — In **Settings → Device maintenance → Firmware → Install a .bin by hand**, select [the application update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57-update.bin). After restart, reload the page, verify 1.5.57, then install [media v9](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-media-v9.dfmedia) in the updated media installer. This lets you choose the new optional packs.

**Recent clocks with a matching panel profile** — Open **Settings → Device maintenance → Storage → Update firmware and media** and select the [combined update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.57/N8trix-1.5.57.dfupdate). Earlier versions call this **Update GIF library**.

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
