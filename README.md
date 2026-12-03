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

## Build
```bash
./build.sh
```
Install `ApnuTV.wgt` on the TV with Apps2Samsung ("Custom WGT File", Partner certificate,
Force Samsung Certificate). See `INSTALL-gu.md`.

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
