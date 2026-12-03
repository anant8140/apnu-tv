#!/usr/bin/env python3
"""Daily update for Apnu TV (run by GitHub Actions, or by hand).

1. Refresh stream links from iptv-org (same server only, never a new source).
2. Check every stream (with retries) and every YouTube channel's live state.
3. Build a small now/next programme guide from epgshare01's India guides.
Writes ApnuTV/js/channels.js (links), ApnuTV/data/status.json and ApnuTV/data/epg.json.
"""
import concurrent.futures as cf
import datetime as dt
import gzip
import io
import json
import re
import ssl
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CH_FILE = ROOT / 'ApnuTV' / 'js' / 'channels.js'
DATA = ROOT / 'ApnuTV' / 'data'
PLAYLISTS = [
    'https://iptv-org.github.io/iptv/languages/guj.m3u',
    'https://iptv-org.github.io/iptv/languages/hin.m3u',
    'https://iptv-org.github.io/iptv/countries/in.m3u',
]
EPG_FILES = ['IN1', 'IN2', 'IN4']
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'
CTX = ssl.create_default_context()
CTX.check_hostname = False
CTX.verify_mode = ssl.CERT_NONE   # some free CDNs have broken certificates; we only read playlists


def fetch(url, ua=UA, timeout=20, limit=None):
    # The cookies skip YouTube's consent page, which servers outside India get.
    req = urllib.request.Request(url, headers={'User-Agent': ua, 'Accept-Language': 'en', 'Cookie': 'CONSENT=YES+cb; SOCS=CAI'})
    with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
        return r.read(limit) if limit else r.read()


def host(u):
    m = re.match(r'https?://([^/:?#]+)', u or '')
    return m.group(1) if m else ''


def load_channels():
    src = CH_FILE.read_text()
    head = src[:src.index('var CHANNELS')]
    return head, json.loads(src[src.index('['):src.rindex(']') + 1])


def save_channels(head, chs):
    CH_FILE.write_text(head + 'var CHANNELS = ' + json.dumps(chs, ensure_ascii=False, indent=1) + ';\n')


def legacy_num(ch):
    # Installed TV apps still use the original numbers to read shared data.
    return ch.get('legacyNum', ch['num'])


def refresh_links(chs):
    by_id = {}
    for pl in PLAYLISTS:
        try:
            text = fetch(pl).decode('utf8', 'ignore')
        except Exception as e:
            print('playlist failed', pl, e)
            continue
        cur = None
        for line in text.splitlines():
            line = line.strip()
            if line.startswith('#EXTINF'):
                m = re.search(r'tvg-id="([^"]*)"', line)
                cur = m.group(1).split('@')[0] if m else None
            elif line and not line.startswith('#') and cur:
                by_id.setdefault(cur, line)
                cur = None
    changed = 0
    for ch in chs:
        if ch.get('refresh') is False:
            continue
        new = by_id.get(ch.get('id') or '')
        if new and ch.get('url') and new != ch['url'] and host(new) == host(ch['url']):
            ch['url'] = new
            changed += 1
    print('links refreshed:', changed)
    return changed


def check_stream(ch):
    for attempt in range(3):
        for source in [ch, *ch.get('fallbacks', [])]:
            try:
                body = fetch(source['url'], ua=source.get('ua') or UA, timeout=12, limit=4000).decode('utf8', 'ignore')
                if body.lstrip().startswith('#EXTM3U'):
                    return True
            except Exception:
                pass
        if attempt < 2:
            time.sleep(2)
    return False


def check_youtube(ch):
    """Live video id, None if not live, or 'unknown' if YouTube did not show the real page."""
    try:
        t = fetch('https://www.youtube.com/channel/%s/live' % ch['yt']).decode('utf8', 'ignore')
    except Exception:
        return 'unknown'
    if ch['yt'] not in t:
        return 'unknown'   # consent / bot page
    m = re.search(r'<link rel="canonical" href="https://www.youtube.com/watch\?v=([\w-]{11})"', t)
    if m and ('"isLiveNow":true' in t or '"isLive":true' in t):
        return m.group(1)
    return None


def norm(s):
    s = re.sub(r'\.in\d?$', '', s or '', flags=re.I)
    s = re.sub(r'[^a-z0-9]', '', s.lower())
    for suf in ('hd', 'tv', 'channel', 'news'):
        if s.endswith(suf) and len(s) > len(suf) + 2:
            s = s[:-len(suf)]
    return s


def parse_time(s):
    return int(dt.datetime.strptime(s[:20], '%Y%m%d%H%M%S %z').timestamp())


def build_epg(chs):
    wanted = {}
    for ch in chs:
        if ch.get('yt'):
            continue
        for key in {norm(ch['name']), norm(ch.get('id') or '')}:
            if key:
                wanted.setdefault(key, legacy_num(ch))
    now = time.time()
    lo, hi = now - 3 * 3600, now + 30 * 3600
    epg, matched = {}, {}
    for f in EPG_FILES:
        try:
            raw = gzip.decompress(fetch('https://epgshare01.online/epgshare01/epg_ripper_%s.xml.gz' % f, timeout=120))
        except Exception as e:
            print('epg failed', f, e)
            continue
        idmap = {}
        for ev, el in ET.iterparse(io.BytesIO(raw)):
            if el.tag == 'channel':
                cid = el.get('id')
                names = [cid] + [d.text or '' for d in el.findall('display-name')]
                for n in names:
                    num = wanted.get(norm(n))
                    if num and num not in matched.values():
                        idmap[cid] = num
                        matched[cid] = num
                        break
                el.clear()
            elif el.tag == 'programme':
                num = idmap.get(el.get('channel'))
                if num:
                    try:
                        a, b = parse_time(el.get('start')), parse_time(el.get('stop'))
                    except Exception:
                        a = b = 0
                    title = (el.findtext('title') or '').strip()
                    if title and b > lo and a < hi:
                        epg.setdefault(str(num), []).append([a, b, title[:80]])
                el.clear()
    for k in epg:
        epg[k].sort()
    print('epg channels:', len(epg))
    return epg


def main():
    head, chs = load_channels()
    refresh_links(chs)
    streams = [c for c in chs if c.get('url')]
    yts = [c for c in chs if c.get('yt')]
    with cf.ThreadPoolExecutor(4) as ex:
        ok = dict(zip([legacy_num(c) for c in streams], ex.map(check_stream, streams)))
        live = dict(zip([legacy_num(c) for c in yts], ex.map(check_youtube, yts)))
    known = {n: v for n, v in live.items() if v != 'unknown'}
    if known and not any(known.values()):
        # Not one 24x7 news channel live means YouTube hid the real page from this
        # server (it does that for cloud servers): leave the YouTube state unknown.
        known = {}
    status = {
        'checked': int(time.time()),
        'ok': {str(n): 1 if v else 0 for n, v in ok.items()},
        'yt': {str(n): v for n, v in known.items()},
    }
    for n, v in known.items():
        status['ok'][str(n)] = 1 if v else 0
    print('streams ok: %d/%d, youtube live: %d/%d (unknown %d)' % (sum(ok.values()), len(ok),
          sum(1 for v in known.values() if v), len(live), len(live) - len(known)))
    DATA.mkdir(exist_ok=True)
    (DATA / 'status.json').write_text(json.dumps(status, separators=(',', ':')))
    if '--no-epg' not in sys.argv:
        (DATA / 'epg.json').write_text(json.dumps(build_epg(chs), ensure_ascii=False, separators=(',', ':')))
    save_channels(head, chs)


if __name__ == '__main__':
    main()
