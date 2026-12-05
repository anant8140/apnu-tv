# Apnu TV

A Samsung Tizen TV web app for live Gujarati and Hindi channels, with old-TV style controls:
CH+/CH- to change channel, number keys to jump, OK for a grouped channel list
(Serials, Movies, Music, Cartoons, News, Infotainment, Devotional, Business, Sports), Favourites, Recently watched, a sleep timer, picture fit/fill and an English (default) / Gujarati / Hindi interface. Dead streams are skipped automatically.

Streams come from public [iptv-org](https://github.com/iptv-org/iptv) playlists.
Eligible links are refreshed from iptv-org at app start. Channels with verified backup links try those
automatically if the main stream fails. International feeds are labeled by region.

## Layout
- `ApnuTV/` – app source (`config.xml`, `index.html`, `css/`, `js/`, `icon.png`)
  - `js/channels.js` – 250 built-in Hindi, Gujarati, and English channels numbered in group order. Keep `legacyNum` when moving an existing channel.
  - `js/i18n.js` – UI text in English, Gujarati, Hindi
  - `js/player.js` – Samsung AVPlay on TV, hls.js in a normal browser
  - `js/app.js` – remote keys, banner, channel list, auto-skip
- `INSTALL-gu.md` – install and remote guide (Gujarati)
- `build.sh` – packages `ApnuTV.wgt`
- `webos/` and `build-webos.sh` – LG webOS app (`appinfo.json`, icons, packager) → `com.apnutv.app_1.0.0_all.ipk`

## Build
```bash
./build.sh
```
Install `ApnuTV.wgt` on the TV with Apps2Samsung ("Custom WGT File", Partner certificate,
Force Samsung Certificate). See `INSTALL-gu.md`.

### LG webOS app
```bash
./build-webos.sh
```
Install on your own LG TV in Developer Mode (no LG store):
1. Make a free account at webostv.developer.lge.com, install the "Developer Mode" app from the
   TV's LG Content Store, sign in, turn Dev Mode on and note the TV's IP and passphrase.
2. On the computer (same Wi-Fi): `npm install -g @webos-tools/cli`, then
   `ares-setup-device` (add the TV), `ares-novacom --device tv --getkey` (enter the passphrase),
   `ares-install --device tv com.apnutv.app_1.0.0_all.ipk`, `ares-launch --device tv com.apnutv.app`.
3. Dev Mode ends after 50 hours unless you press "Extend" in the Developer Mode app; the app is removed when it ends.

The LG app uses the TV layout and remote keys (Back 461, CH+/CH− as Page Up/Down, colour keys).
HTTP streams work in the app. When hls.js cannot read a stream (CORS), it falls back to the TV's own HLS player.

### Android TV app
```bash
JAVA_HOME=<JDK 17-21> ./build-android.sh
```
`android/` is a small WebView app (`com.apnutv.tv`) for Android TV, Google TV and Fire TV. It opens the website in
TV mode, so channel changes reach it without an app update. Sound starts without a tap, `http://` streams play,
and remote keys the page cannot see (Back, CH+/CH−, Info, Guide, colour keys) are passed to it. Back twice closes the app.
Install `ApnuTV-androidtv.apk` yourself: allow "unknown sources" on the TV, then copy it with a USB stick,
the "Send Files to TV" app, or `adb install ApnuTV-androidtv.apk`. Test a local copy with
`adb shell am start -n com.apnutv.tv/.MainActivity -e url http://10.0.2.2:8765/`.

### TV mode in any TV's browser
LG, Android TV / Google TV, Fire TV, Mi TV, Sony, Hisense and the Samsung browser open the website in TV mode
(big screen, remote keys, Back key). `?tv=1` turns it on for a TV that is not detected, `?tv=0` turns it off.

## Website
Live at https://anant8140.github.io/apnu-tv/ (GitHub Pages from `main`).
- Laptop: player with the channel list beside it. Phone: player stays on top, list below.
- Search, language filter, groups (the last one is remembered), Favourites, Recently watched.
- Green/red dot per channel: daily server check plus a quick check from your device.
- Now / next programme with a progress bar (guide from epgshare01, about 60 channels).
- Buttons: previous/next, favourite, sound + volume, sleep timer, fit/fill, quality (auto / saver / best),
  multi-view (2 or 4 channels), mini player, wide mode, full screen.
- Add your own free `.m3u8` link or `.m3u` playlist. Custom channels are saved on that device and numbered after the built-in list.
- Installs as an app (PWA) on phones and Chrome. `?` shows all keyboard keys. `#num=12` opens the current channel 12. Links from the address bar keep pointing to the same channel when the lineup moves.
- HTTP-only streams, including Big Magic (#14) and Star Gold HD (#54), are available to the Samsung TV app. The website requires HTTPS streams.

## Daily job
`.github/workflows/update.yml` runs `scripts/update.py` every night (12:30 AM India time) and can be run by hand
from the Actions tab. It refreshes links from iptv-org (same server only), checks every stream and YouTube channel,
and writes `ApnuTV/data/status.json` and `ApnuTV/data/epg.json`. The TV app reads these files from the website.

## Test in a browser
```bash
python3 -m http.server 8765 --directory ApnuTV
```
Open http://localhost:8765 and use arrow keys, number keys, Enter and Esc.
