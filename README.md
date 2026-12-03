# Apnu TV

A Samsung Tizen TV web app for live Gujarati and Hindi channels, with old-TV style controls:
CH+/CH- to change channel, number keys to jump, OK for a grouped channel list
(News, Serials, Cartoons, Movies, Music, Infotainment, Devotional, Business, Sports), Favourites, Recently watched, a sleep timer, picture fit/fill and an English (default) / Gujarati / Hindi interface. Dead streams are skipped automatically.

Streams come from the public [iptv-org](https://github.com/iptv-org/iptv) playlists; only free/official
channels are included. Links are refreshed from iptv-org at app start.

## Layout
- `ApnuTV/` – app source (`config.xml`, `index.html`, `css/`, `js/`, `icon.png`)
  - `js/channels.js` – numbered channel list (111 channels, every stream checked to play)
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
- Search, language filter (ગુજરાતી / हिन्दी / English), groups, Favourites, Recently watched.
- Buttons: previous/next, favourite, sound, sleep timer, fill/fit picture, mini player (PiP), wide mode, full screen.
- Swipe the picture to change channel, double-tap for full screen. `?` shows all keyboard keys.
- `#12` at the end of the link opens channel 12.
- Five `http://` streams are skipped on the https site; they play in the TV app.

## Test in a browser
```bash
python3 -m http.server 8765 --directory ApnuTV
```
Open http://localhost:8765 and use arrow keys, number keys, Enter and Esc.
