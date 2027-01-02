# N8trix Clock

[Install N8trix on a new board](https://elechtma.github.io/N8trix-releases/) · [Download 1.5.65 and media v12](https://github.com/elechtma/N8trix-releases/releases/tag/v1.5.65) · [All releases](https://github.com/elechtma/N8trix-releases/releases) · [Update an existing clock](#update-an-existing-clock)

This public prerelease uses a 16 MHz panel bus and a 100 Hz minimum refresh. The driver calculates about 118 Hz on a single 64 × 64 panel. Check the timing profile before updating a clock that uses different settings.

## What’s new in 1.5.65

- **Custom dates.** On Kids, a desk calendar flips between today’s date and a gold star. Choose a recurring date under **Calendar → Birthdays & custom dates**. You can add Harbour or Party fireworks, or let both take turns.
- **Seasonal celebrations.** Valentine’s Day, St. Patrick’s Day and Halloween each have a greeting, a 10-second GIF, a main character and four visitors. All three follow local dates without a subscription. Add the group during setup or later in **Settings → Connections**.
- **New Year.** Look for a new gold clock and visitors on Kids. The greeting and Toronto fireworks join the holiday rotation. The countdown and midnight fireworks have their own timing. You can let the midnight show run during Night mode.
- **Night mode and previews.** With the day and night schedule switched off, Kids no longer puts the characters to bed at a fixed hour. Home Assistant restores the selected GIF preview after a dashboard reload.

[Browse the offline animation library](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65-animations.html) or [update an existing clock](#update-an-existing-clock).

## Calendars and special days

Choose any combination of **Canadian holidays**, **Seasonal celebrations** and **Hebcal** during setup or later in **Settings → Connections**. Connecting Hebcal adds Jewish holidays. Saving a calendar starts its artwork download. Messages stay enabled if the transfer stops. Choose **Retry artwork** beside the calendar to finish. Use **Calendar** to choose individual dates. Seasonal celebrations starts off. The first time you enable it, all three dates are selected. Pausing the group preserves your choices.

**Smart holiday GIF storage** saves space by keeping upcoming GIFs on the clock and making the rest available online. It runs automatically for installed calendars. Under **Settings → Connections**, open the relevant calendar for details.

The clock checks at **3 am local time**, on startup and after calendar changes. It covers today and the next 44 local dates, allowing for holidays that begin the previous evening. The clock keeps GIFs for two extra days. Before freeing space it verifies the online copy. Cleanup waits for a quiet clock display during Night mode, or during the 3 am hour if the schedule is off. Failed downloads and space shortages get another check in about 15 minutes.

**Show on clock** uses an installed file or a verified copy in temporary memory. An online GIF takes a few seconds to download the first time. Restarting clears temporary memory. Regular GIFs, personal files, characters and the weekly Shabbat GIF stay local.

To save a holiday GIF year-round, open **Animations → GIFs**, choose the GIF and select **Keep local**. Wait for **On clock** before going offline. Saving every GIF can fill the clock quickly. Clear **Keep local** to return a GIF to automatic storage.

Look for the storage icon below each GIF.

| Label | What it means |
| --- | --- |
| On clock | Saved locally and available after a restart. |
| In memory | Temporarily available until restart or until space is needed. |
| Online | The clock needs internet access to play this GIF. |
| Built in | The firmware draws this animation. |

## Clock faces

Choose **Classic**, **Kids**, **Toronto Skyline** or **Shuffle daily** under Display. New clocks start on Classic with a large time display, date, seconds bar and local weather. When upgrading from before 1.5.57, the original Classic face becomes Kids and both older Toronto selections become Toronto Skyline.

Under **Animations → GIFs**, each face has separate **Regular** and **Holidays** switches. Regular playback starts enabled on Kids only. Holidays start enabled on all three and follow your Calendar selections. Turning playback off keeps your GIF selections.

When **Holidays** is on, New Year, birthdays, custom celebrations, Yom HaShoah and Yom HaZikaron alternate with regular GIFs if they’re the only occasion playing. The special goes first. When **Regular** is off, that occasion gets every turn. Other illustrated holidays use every turn on their own. If multiple occasions have playable artwork, they share turns equally and regular GIFs wait. Messages alone take no GIF turns. Manual playback, moments of silence and the midnight show keep their own controls.

## First install on a blank board

The [browser installer](https://elechtma.github.io/N8trix-releases/) is a preview. USB erase, writing, restart and the Wi-Fi handoff still need testing on a blank physical board. [Use the updater](#update-an-existing-clock) for a working clock.

On a computer, connect the ESP32-S3 N16R8 with a USB **data** cable. Use Chrome or Edge to open [Install N8trix](https://elechtma.github.io/N8trix-releases/). Check the listing for a 64 × 64 HUB75E panel with **1/32 scan**. The panel lights two rows at a time, cycling through 32 pairs to show all 64 rows. This is a hardware specification. There’s nothing to configure. Check the wiring below.

1. Click **Install N8trix** and choose the board from the browser’s device list. Click **Connect** and confirm the erase when prompted. **This replaces all software, settings and media on that board.** Existing clocks should use [the updater](#update-an-existing-clock).
2. Wait for verification. If necessary tap RESET. The clock comes with 22 starter GIFs.
3. On a Wi-Fi–enabled computer, choose **N8trix Setup** in Wi-Fi settings. Enter the 10-character temporary password shown in green below the QR code. You can also scan the first QR code on a phone to join. Stay connected if you see “No internet”. Open [192.168.4.1](http://192.168.4.1) or scan the next QR code. Select your home 2.4 GHz network and enter **your home Wi-Fi password**.
4. Rejoin your home Wi-Fi and open [n8trix.local/setup](http://n8trix.local/setup). You can also use the home address or QR code shown on the panel for two minutes. Pick a city for time and weather. If you’re near the clock, you can tap **Use my location**, allow one reading and confirm the coordinates. You can also enter them manually. Tap **Continue** and choose a display. Bookmark [n8trix.local](http://n8trix.local/) when you finish. If the name doesn’t open on your network, use the IP address shown on your phone.
5. Add any optional calendars or skip this step. You can add them later in **Settings → Connections**. Keep the page open until the artwork is installed. Choose individual days and moments of silence in Calendar.

You can change your location later under **Settings → Weather location**. The clock saves the coordinates and uses them for weather requests. The optional location page needs internet access. City selection and manual entry work offline.

If you can’t identify your board in the browser’s device list after clicking **Install N8trix**, unplug it and reconnect it before installation. Select the entry that disappears and returns. If it never appears, try a USB data cable, close other apps using the board, then hold BOOT, tap RESET and release BOOT. [Espressif’s USB connection guide](https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/get-started/establish-serial-connection.html) covers additional troubleshooting.

### Manual installation for advanced users

The browser installer handles this automatically. For command-line installation on a new board, download the [complete factory file](https://elechtma.github.io/N8trix-releases/N8trix-1.5.65-factory.bin) and compare it to the [SHA-256 checksum](https://elechtma.github.io/N8trix-releases/factory.sha256). **This erases the entire board.** The address `0x0` means the start of flash memory because this single file contains the entire installation. Replace `PORT` with the board’s serial device name when using [Espressif esptool](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html).

```sh
esptool --chip esp32s3 --port PORT write-flash 0x0 N8trix-1.5.65-factory.bin
```

### Default panel connections

The following GPIO numbers match the factory firmware. Use the panel’s **IN** header. The E address line is required. Check your board and panel specifications before connecting power.

| HUB75E signal | ESP32-S3 GPIO in the same order |
| --- | --- |
| R1, G1, B1 | 4, 5, 6 |
| R2, G2, B2 | 7, 15, 16 |
| A, B, C, D, E | 18, 8, 9, 10, 42 |
| LAT, OE, CLK | 40, 2, 41 |

If the panel is blank, check the power supply and cable orientation against the default wiring before setup. The Wi-Fi code on the panel contains the temporary password.

## Update an existing clock

Keep using your current address. Updates preserve existing bookmarks and Home Assistant connections, including `digiframe.local` on older clocks.

Save a backup first. These files expect the 16 MB N8trix dual-slot layout. Keep the web page open through the restart.

### If you’re upgrading from 1.5.59 or earlier

Install the application first. Older dashboards don’t have a separate switch for Seasonal celebrations and can install the new characters even if you have not chosen them.

1. In the clock’s web interface, open **Settings → Device maintenance → Firmware → Install a .bin by hand**. Choose the [application update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65-update.bin) and select **Upload & flash**. Keep the clock powered until it restarts.
2. Reload the web page and confirm **1.5.65**. Open **Settings → Device maintenance → Storage → Update firmware and media**.
3. Choose [media v12](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-media-v12.dfmedia) or the [combined update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65.dfupdate). With the same firmware already installed, the combined update checks only the media. Select the packs you use. Keep **Restore previously deleted stock GIFs** unchecked to preserve removals. Wait for verification and reload the dashboard.

### If you already have media v12

Use the [application update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65-update.bin) for firmware only. To check or repair the library as well, use the [combined update](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65.dfupdate) in **Settings → Device maintenance → Storage → Update firmware and media**.

### Home Assistant

Download the [dashboard archive](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/N8trix-1.5.65-Home-Assistant.zip). For an existing 1.5.57 or newer dashboard, replace only `www/digiframe-control.js` and change its resource URL to `/local/digiframe-control.js?v=1.5.65`. Reload the dashboard. Integration 0.1.9, the layout and the preview module are unchanged. For a new dashboard, follow the instructions in the archive.

### Downloads

| Download | Where to use it |
| --- | --- |
| `.dfupdate` | Choose this file in the updater for the firmware and matching media together. |
| `.dfmedia` | Choose this file in the updater for media only. Match the pack to the installed firmware. |
| `-update.bin` | For firmware only, open **Device maintenance → Firmware → Install a .bin by hand**. |
| `-factory.bin` | Use USB for a new board or an intentional reset. **Factory images erase settings and media.** |
| `-Home-Assistant.zip` | Follow the included setup instructions to update the dashboard and refresh cached scripts. |
| `-animations.html` | Open the offline preview library in a browser. |

The media installer keeps edited files. The three calendar packs are optional. You can also add a calendar later under **Settings → Connections**. To check your downloads, compare each file’s SHA-256 digest with [SHA256SUMS](https://github.com/elechtma/N8trix-releases/releases/download/v1.5.65/SHA256SUMS).

This repository is for compiled releases. [Browser previews](https://github.com/elechtma/N8trix-media) are hosted separately. The clock can also retrieve verified seasonal GIFs on demand.

N8trix is based on [DigiFrame by Manohar C](https://github.com/manoharc07/DigiFrame). Use is noncommercial under the [upstream licence and required notice](UPSTREAM.md). See also the [included library notices](NOTICES.md). Third-party assets retain their own licences.
