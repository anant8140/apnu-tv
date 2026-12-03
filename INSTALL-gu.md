# Apnu TV: Samsung TV પર install કરવાની રીત

TV: Samsung Crystal UHD 55" (`UA55DUE60...`, 2024, Tizen 8)
File: `ApnuTV.wgt`

## 1. Phone પર તૈયારી
1. `ApnuTV.wgt` file Android phone માં લઈ લો (WhatsApp પર પોતાને મોકલો, અથવા Google Drive દ્વારા).
2. Phone પર **Apps2Samsung** install કરો: https://github.com/Apps2Samsung/Apps2Samsung/releases
3. Phone અને TV એક જ Wi-Fi પર હોવા જોઈએ.
4. Phone નું IP જોઈ લો: Settings → Wi-Fi → જોડાયેલું network → IP address.

## 2. TV માં Developer Mode
(TizenTube માટે આ કરી દીધું હોય, તો ફક્ત Host PC IP phone નું જ છે એ ચકાસી લો.)
1. TV પર **Apps** ખોલો → remote થી `12345` દબાવો.
2. Developer mode **On** કરો, Host PC IP માં phone નું IP નાખો, પછી **OK** દબાવો.
3. Power button લાંબું દબાવીને TV restart કરો.

## 3. Install
1. Apps2Samsung ખોલો અને તમારું TV પસંદ કરો.
2. ⚙️ → Certificate → **Partner** પસંદ કરો અને **Force Samsung Certificate** ચાલુ કરો.
3. Release → **Custom WGT File** → `ApnuTV.wgt` પસંદ કરો.
4. **Install** દબાવો.
5. TV ના Apps માં **Apnu TV** દેખાશે.

## Remote થી વાપરવાની રીત
| Button | કામ |
|---|---|
| CH ▲ / CH ▼ (અથવા ▲ ▼) | આગળની / પાછળની channel |
| 0–9 | channel નંબર સીધો ખોલો (દા.ત. `2` → Sandesh News) |
| OK | channel યાદી ખોલો |
| યાદીમાં ◀ ▶ | group બદલો: All / Favourites / Recently watched / News / Serials / Cartoons / Movies / Music / Infotainment / Devotional / Business / Sports / Others |
| યાદીમાં ▲ ▼, OK | channel પસંદ કરો અને જુઓ |
| પીળું (YELLOW) બટન | channel ને Favourites ★ માં ઉમેરો કે કાઢો |
| લીલું (GREEN) બટન | Sleep timer: 15 → 30 → 60 → 90 મિનિટ → બંધ |
| વાદળી (BLUE) બટન | ચિત્ર: આખું દેખાય / આખી screen ભરાય |
| લાલ (RED) બટન | app ની ભાષા બદલો: English (default) → ગુજરાતી → हिन्दी |
| PRE-CH | છેલ્લે જોયેલી channel |
| INFO | channel નું નામ અને સમય બતાવો |
| BACK | યાદી બંધ કરો. યાદી બંધ હોય ત્યારે બે વાર દબાવો તો app બંધ થાય |

App ખોલતાં જ છેલ્લે જોયેલી channel ચાલુ થાય છે. જે channel ન ચાલે, એ આપમેળે skip થઈ જાય છે.

## Website (phone / laptop)
https://anant8140.github.io/apnu-tv/
- Laptop પર player ની બાજુમાં યાદી, phone પર player ઉપર અને યાદી નીચે. છેલ્લે જોયેલો group યાદ રહે છે.
- **Phone માં app તરીકે:** Android Chrome માં ઉપરનું **Install** બટન (કે મેનુ ⋮ → Install app). iPhone Safari માં Share → **Add to Home Screen**.
- દરેક ચેનલ પાસે 🟢 ચાલુ / 🔴 બંધ નું ટપકું. Links રોજ રાતે 12:30 AM એ આપમેળે ચકાસાય છે.
- Player નીચે **હમણાં અને પછી** કયો કાર્યક્રમ છે એ દેખાય છે (લગભગ 60 ચેનલ માટે).
- બટન: પાછળ/આગળ, ☆ મનપસંદ, અવાજ અને volume slider, Sleep timer, Fill, **ક્વોલિટી** (Auto / બચત / બેસ્ટ), **મલ્ટી** (એક સાથે 2 કે 4 ચેનલ), Mini player, Wide, Full screen.
- **YouTube Live** group (112–133): TV9, Sandesh, ABP Asmita, Aaj Tak વગેરેની official YouTube live.
- યાદીમાં **+** બટનથી તમારી પોતાની મફત `.m3u8` link કે `.m3u` playlist ઉમેરી શકાય ("મારી ચેનલ", 201 થી).
- Picture પર swipe થી ચેનલ બદલાય, બે વાર tap થી full screen. ? બટન બધાં keyboard બટન બતાવે.

## Channel નંબર (કુલ 186)
| Group | નંબર |
|---|---|
| News | 1–45 (1–12 ગુજરાતી, 13–37, 153–155 અને 163–179 (રાજ્યવાર News18 / Zee / NDTV વગેરે) હિન્દી, 38–45 English) |
| Serials | 46–64, 156–157 (DD National HD, DD Madhya Pradesh) |
| Cartoons | 65–68, 139–140 |
| Movies | 69–80, 134–138, 141–142 |
| Music | 81–87, 143–147 |
| Infotainment | 88–91, 148–152 (History TV18, Travelxp, Love Nature, WildEarth, Gyan Darshan) |
| Devotional | 92–102, 158–162, 180–185 |
| Business | 103–109 |
| Sports | 110, 186 (Kabaddi 24x7) |
| Others | 111 (DD Kisan) |
| YouTube Live | 112–133 |

નવી ચેનલને 134 થી આગળના નંબર મળે છે, જેથી જૂના નંબર કદી ન બદલાય.

## તકલીફ આવે તો
- **Install વખતે error:** Force Samsung Certificate અને Partner ચાલુ છે કે નહીં એ તપાસો, અને Host PC IP ફરીથી જોઈ લો.
- **ઘણી channels skip થાય:** TV નું internet તપાસો. App ચાલુ થતાં જ iptv-org પરથી channels ની નવી links લઈ લે છે.
