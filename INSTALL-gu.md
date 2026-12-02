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
| યાદીમાં ◀ ▶ | group બદલો: બધી / સમાચાર / સિરિયલ / કાર્ટૂન / ફિલ્મો / સંગીત / ભક્તિ / બિઝનેસ / રમતગમત / અન્ય |
| યાદીમાં ▲ ▼, OK | channel પસંદ કરો અને જુઓ |
| PRE-CH | છેલ્લે જોયેલી channel |
| INFO | channel નું નામ અને સમય બતાવો |
| BACK | યાદી બંધ કરો. યાદી બંધ હોય ત્યારે બે વાર દબાવો તો app બંધ થાય |

App ખોલતાં જ છેલ્લે જોયેલી channel ચાલુ થાય છે. જે channel ન ચાલે, એ આપમેળે skip થઈ જાય છે.

## Channel નંબર
| Group | નંબર |
|---|---|
| સમાચાર | 1–24 (1–12 ગુજરાતી, 13–24 હિન્દી) |
| સિરિયલ | 25–40 |
| કાર્ટૂન | 41–44 (Green Gold TV, WOW Kidz, The Jungle Book, Epic Kids) |
| ફિલ્મો | 45–48 |
| સંગીત | 49–51 |
| ભક્તિ | 52–59 |
| બિઝનેસ | 60–62 |
| રમતગમત | 63 |
| અન્ય | 64 (DD Kisan) |

## તકલીફ આવે તો
- **Install વખતે error:** Force Samsung Certificate અને Partner ચાલુ છે કે નહીં એ તપાસો, અને Host PC IP ફરીથી જોઈ લો.
- **ઘણી channels skip થાય:** TV નું internet તપાસો. App ચાલુ થતાં જ iptv-org પરથી channels ની નવી links લઈ લે છે.
