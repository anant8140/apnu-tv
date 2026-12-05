/*
 * Apnu TV: live Indian channels with old-TV style controls.
 *
 * TV remote: CH▲▼ change channel · 0-9 channel number · OK channel list (◀ ▶ group)
 *   PRE-CH last channel · INFO banner · YELLOW favourite · GREEN sleep timer
 *   BLUE picture fit/fill · RED language · BACK close list / press twice to exit
 *
 * Website: the list sits beside the player (laptop) or below it (phone), with search,
 *   a language filter, groups, favourites and recently watched. Buttons for sound,
 *   sleep timer, fit/fill, mini player (PiP), wide mode and full screen.
 *   Keys: ↑↓ channel, 0-9, Enter full screen, / search, F favourite, M sound,
 *   P last channel, S sleep, A fit/fill, T wide, L language, ? help.
 *
 * A channel that does not play is skipped automatically.
 */
(function () {
    var KEY = {
        UP: 38, DOWN: 40, LEFT: 37, RIGHT: 39, ENTER: 13, SPACE: 32,
        PAGE_UP: 33, PAGE_DOWN: 34, ESC: 27, BACKSPACE: 8,
        CH_UP: 427, CH_DOWN: 428, BACK: 10009, INFO: 457, LG_BACK: 461, ANDROID_BACK: 4,
        CH_LIST: 10073, PRE_CH: 10190, RED: 403, GREEN: 404, YELLOW: 405, BLUE: 406
    };
    var STORE_CH = 'apnutv.lastChannel';
    var STORE_LANG = 'apnutv.uiLang';
    var STORE_FAV = 'apnutv.favs';
    var STORE_RECENT = 'apnutv.recent';
    var STORE_ASPECT = 'apnutv.aspect';
    var STORE_LF = 'apnutv.langFilter';
    var STORE_QUALITY = 'apnutv.quality';
    var STORE_VOL = 'apnutv.volume';
    var STORE_CAT = 'apnutv.group';
    var STORE_CUSTOM = 'apnutv.custom';
    var PLAYLISTS = [
        'https://iptv-org.github.io/iptv/languages/guj.m3u',
        'https://iptv-org.github.io/iptv/languages/hin.m3u',
        'https://iptv-org.github.io/iptv/countries/in.m3u'
    ];
    var SLEEP_STEPS = [0, 15, 30, 60, 90];   // minutes
    var MAX_RECENT = 12;

    var ICON = {
        up: '<path d="M6 15l6-6 6 6"/>',
        down: '<path d="M6 9l6 6 6-6"/>',
        star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
        vol: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>',
        mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
        moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
        fit: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 9.5V8.5h2M16 9.5V8.5h-2M8 14.5v1h2M16 14.5v1h-2"/>',
        pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="6.5" height="5.5" rx="1"/>',
        wide: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 12h12"/>',
        full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
        exitfull: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>',
        list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
        gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
        help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 014.8.9c0 1.7-2.4 2.1-2.4 3.6M12 17h.01"/>',
        close: '<path d="M6 6l12 12M18 6L6 18"/>',
        hd: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6M11 9v6M7 12h4M14 9v6h1.5a3 3 0 000-6z"/>',
        grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
        trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
    };
    function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>'; }

    var $ = function (id) { return document.getElementById(id); };
    var root = document.documentElement;
    var video = Player.video;

    function load(key, fallback) {
        try { var v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    }
    function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    }
    function closest(el, sel) {
        while (el && el.nodeType === 1) { if (el.matches && el.matches(sel)) return el; el = el.parentNode; }
        return null;
    }
    function noop() {}

    var isTV = Player.isTizen || !!window.APNU_TV;   // TV layout and remote keys (Samsung app, or a TV's browser)

    // The old numbers key saved selections, shared links, and TV guide data.
    function legacyNumber(ch) { return ch.legacyNum || ch.num; }

    // ---------- your own channels (website only), after the built-in channels ----------
    var custom = [];
    if (!isTV) { try { custom = JSON.parse(load(STORE_CUSTOM, '[]')) || []; } catch (e) {} }
    if (!Array.isArray(custom)) custom = [];
    function pushCustom(c) {
        var n = CHANNELS[CHANNELS.length - 1].num, legacy = 200;
        CHANNELS.forEach(function (x) { if (x.custom) legacy = Math.max(legacy, legacyNumber(x)); });
        while (CHANNELS.some(function (x) { return legacyNumber(x) === legacy + 1; })) legacy++;
        var ch = { num: n + 1, legacyNum: legacy + 1, name: c.name, cat: 'custom', lang: '', url: c.url, logo: c.logo || '', custom: true };
        CHANNELS.push(ch);
        return ch;
    }
    custom.forEach(pushCustom);
    var isTouch = !isTV && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    root.className = isTV ? 'tv im' + (Player.isTizen ? '' : ' tvweb') : 'web' + (isTouch ? ' touch' : '');

    var current = 0;          // index into CHANNELS
    var previous = null;      // for PRE-CH
    var direction = 1;        // which way to skip a dead channel
    var skipsInRow = 0;
    var playDelay = null, bannerTimer = null, toastTimer = null, controlsTimer = null;
    var numBuffer = '', numTimer = null;
    var listOpen = false;     // list over the picture (TV / full screen)
    var listSel = 0;
    var listCat = 0;          // index into CATS
    var query = '';
    var backPressedAt = 0;
    var failed = {};          // channel num -> time it failed (forgotten after 3 min)
    var autoSkip = true;      // skip a dead channel only while surfing with CH+/CH-
    function isFailed(ch) { return failed[ch.num] && Date.now() - failed[ch.num] < 180000; }
    var serverOk = {};        // from the daily check (data/status.json)
    var probeOk = {};         // from this device's own quick check
    // Channels that played on this device, with the time (kept for a day).
    var playedAt = {};
    try { playedAt = JSON.parse(localStorage.getItem('apnutv.played') || '{}') || {}; } catch (e) {}
    if (typeof playedAt !== 'object' || Array.isArray(playedAt)) playedAt = {};
    var DAY = 86400000;
    function markPlayed(ch, ok) {
        var key = legacyNumber(ch);
        if (ok) playedAt[key] = Date.now(); else delete playedAt[key];
        try { localStorage.setItem('apnutv.played', JSON.stringify(playedAt)); } catch (e) {}
    }
    var epg = {};             // channel num -> [[start, stop, title], ...]
    function health(ch) {     // ok | bad | unk, shown as a coloured dot
        if (isFailed(ch)) return 'bad';                                   // just failed here
        var key = legacyNumber(ch);
        if (playedAt[key] && Date.now() - playedAt[key] < DAY) return 'ok';   // played here today
        if (probeOk[ch.num] !== undefined) return probeOk[ch.num] ? 'ok' : 'bad';  // this device's check
        // The daily check runs on servers outside India, where many Indian
        // streams are blocked: trust its "works", but not its "doesn't work".
        if (serverOk[key]) return 'ok';
        return 'unk';
    }
    var quality = load(STORE_QUALITY, 'auto');
    if (['auto', 'saver', 'best'].indexOf(quality) < 0) quality = 'auto';
    var volume = parseFloat(load(STORE_VOL, '1'));
    if (!(volume >= 0 && volume <= 1)) volume = 1;
    var status = 'load';      // load | live | off | stop
    var isFs = false;
    var sleepIdx = 0, sleepEnd = 0, sleepTimer = null, sleeping = false;
    var aspect = load(STORE_ASPECT, 'fit') === 'fill' ? 'fill' : 'fit';
    // Languages shown at all (Settings). Hidden ones leave the list and CH+/CH- surfing.
    var STORE_LANGS = 'apnutv.langs';
    var shownLangs = load(STORE_LANGS, 'gu,hi,en').split(',').filter(function (l) { return ['gu', 'hi', 'en'].indexOf(l) >= 0; });
    if (!shownLangs.length) shownLangs = ['gu', 'hi', 'en'];
    function langShown(c) { return c.custom || shownLangs.indexOf(c.lang) >= 0; }
    var langFilter = load(STORE_LF, 'all');
    if (['all', 'gu', 'hi', 'en'].indexOf(langFilter) < 0 || (langFilter !== 'all' && shownLangs.indexOf(langFilter) < 0)) langFilter = 'all';
    var pipOk = !isTV && !!document.pictureInPictureEnabled && !!video.requestPictureInPicture;

    function immersive() { return isTV || isFs; }

    // ---------- language ----------
    var uiLang = load(STORE_LANG, 'en');
    if (!I18N[uiLang]) uiLang = 'en';
    function T() { return I18N[uiLang]; }
    function fmt(s, n) { return s.replace('{n}', n); }

    // ---------- favourites and recently watched (stored by name so renumbering keeps them) ----------
    var favs = {};
    try { JSON.parse(load(STORE_FAV, '[]')).forEach(function (n) { favs[n] = true; }); } catch (e) {}
    var recent = [];
    try { recent = JSON.parse(load(STORE_RECENT, '[]')) || []; } catch (e) {}
    if (!Array.isArray(recent)) recent = [];
    function isFav(ch) { return !!favs[ch.name]; }
    function toggleFav(idx) {
        var ch = CHANNELS[idx];
        if (favs[ch.name]) { delete favs[ch.name]; toast(T().favRemoved); }
        else { favs[ch.name] = true; toast(T().favAdded); }
        save(STORE_FAV, JSON.stringify(Object.keys(favs)));
        renderList();
        updateNow();
        if (isTV && !listOpen) showBanner(current, '', false, false);
    }
    function addRecent(ch) {
        var i = recent.indexOf(ch.name);
        if (i >= 0) recent.splice(i, 1);
        recent.unshift(ch.name);
        if (recent.length > MAX_RECENT) recent.length = MAX_RECENT;
        save(STORE_RECENT, JSON.stringify(recent));
    }

    // ---------- remote keys on the TV ----------
    if (isTV && window.tizen && tizen.tvinputdevice) {
        ['ChannelUp', 'ChannelDown', 'Info', 'ChannelList', 'PreviousChannel',
         'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue',
         '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach(function (k) {
            try { tizen.tvinputdevice.registerKey(k); } catch (e) {}
        });
    }

    // ---------- clock (AM/PM) ----------
    function clock(d) {
        d = d || new Date();
        var h = d.getHours(), m = d.getMinutes();
        var ap = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
    }
    function tick() {
        $('clock').textContent = clock();
        $('banner-clock').textContent = clock();
        updateSleepLabel();
        updateEpg();
    }
    setInterval(tick, 15000);

    // ---------- icons ----------
    function drawIcons(scope) {
        var els = (scope || document).querySelectorAll('[data-icon]');
        for (var i = 0; i < els.length; i++) els[i].innerHTML = svg(els[i].getAttribute('data-icon'));
    }
    // Set icon and "on" state of every button with this data-act.
    function setAct(act, icon, on) {
        var els = document.querySelectorAll('[data-act="' + act + '"]');
        for (var i = 0; i < els.length; i++) {
            var ic = els[i].querySelector('.ic');
            if (icon && ic && ic.getAttribute('data-icon') !== icon) {
                ic.setAttribute('data-icon', icon);
                ic.innerHTML = svg(icon);
            }
            els[i].classList.toggle('on', !!on);
        }
    }
    function logoHtml(ch, cls) {
        var ini = ch.name.replace(/[^A-Za-z0-9 ]/g, ' ').split(' ').filter(Boolean)
            .slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || 'TV';
        return '<span class="' + cls + '"><span class="ph">' + ini + '</span>' +
            (ch.logo ? '<img src="' + esc(ch.logo) + '" alt="" loading="lazy" onerror="this.parentNode.removeChild(this)">' : '') +
            '</span>';
    }

    // ---------- banner / toast / spinner / message ----------
    var bannerIdx = 0;
    function showBanner(idx, statusText, isError, sticky) {
        var ch = CHANNELS[idx];
        bannerIdx = idx;
        $('banner-num').textContent = ch.num;
        var logo = $('banner-logo');
        if (ch.logo) {
            logo.onerror = function () { logo.style.display = 'none'; };
            logo.style.display = '';
            if (logo.getAttribute('src') !== ch.logo) logo.src = ch.logo;
        } else {
            logo.style.display = 'none';
        }
        $('banner-name').textContent = (isFav(ch) ? '★ ' : '') + ch.name;
        $('banner-lang').textContent = T().cats[ch.cat] + '  ·  ' + langName(ch);
        var info = epgFor(ch);
        $('banner-epg').textContent = info ? T().epgNow + ': ' + info.now[2] : '';
        $('banner-status').textContent = statusText || '';
        $('banner-status').className = isError ? 'error' : '';
        $('banner-clock').textContent = clock();
        $('banner').classList.remove('hidden');
        clearTimeout(bannerTimer);
        if (!sticky) bannerTimer = setTimeout(function () { $('banner').classList.add('hidden'); }, 4000);
    }
    function toast(msg, ms) {
        $('toast').textContent = msg;
        $('toast').classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { $('toast').classList.add('hidden'); }, ms || 2500);
    }
    function spinner(on) { $('spinner').classList.toggle('hidden', !on); }

    // ---------- now playing card (website) ----------
    var nowLogoFor = null;
    function updateNow() {
        if (isTV) return;
        var ch = CHANNELS[current], t = T();
        if (nowLogoFor !== ch) { $('now-logo').innerHTML = logoHtml(ch, 'logo-box'); nowLogoFor = ch; }
        $('now-num').textContent = 'CH ' + ch.num;
        $('now-status').className = 'badge ' + status;
        $('now-status').textContent = t.status[status];
        $('now-name').textContent = ch.name;
        $('now-meta').textContent = t.cats[ch.cat] + ' · ' + langName(ch) + (Player.level && status === 'live' ? ' · ' + Player.level + 'p' : '');
        setAct('quality', 'hd', quality !== 'auto');
        var qs = document.querySelectorAll('[data-act="quality"] small');
        for (var qi = 0; qi < qs.length; qi++) qs[qi].textContent = t.q[quality];
        updateEpg();
        setAct('fav', 'star', isFav(ch));
        setAct('mute', Player.isMuted() ? 'mute' : 'vol', Player.isMuted());
        setAct('aspect', 'fit', aspect === 'fill');
        setAct('pip', 'pip', !!document.pictureInPictureElement);
        setAct('theater', 'wide', root.classList.contains('theater'));
        setAct('full', isFs ? 'exitfull' : 'full', false);
        updateSleepLabel();
        document.title = ch.num + ' · ' + ch.name + ' – Apnu TV';
    }
    function setStatus(s) { status = s; updateNow(); }

    // ---------- playback ----------
    function tune(idx, opts) {
        opts = opts || {};
        idx = (idx + CHANNELS.length) % CHANNELS.length;
        // Surfing or skipping passes over languages hidden in Settings.
        if ((opts.surf || opts.isSkip) && idx !== current) {
            for (var k = 0; k < CHANNELS.length && !langShown(CHANNELS[idx]); k++) {
                idx = (idx + (direction < 0 ? -1 : 1) + CHANNELS.length) % CHANNELS.length;
            }
        }
        if (idx !== current && !opts.isSkip) previous = current;
        current = idx;
        listSel = idx;
        if (!opts.isSkip) { skipsInRow = 0; autoSkip = !!opts.surf; }
        sleeping = false;
        $('msg').classList.add('hidden');
        save(STORE_CH, String(legacyNumber(CHANNELS[idx])));
        if (!isTV && window.history && history.replaceState) {
            try { history.replaceState(null, '', '#' + legacyNumber(CHANNELS[idx])); } catch (e) {}
        }
        status = 'load';
        updateNow();
        showBanner(idx, T().loading, false, true);
        renderList(true);

        // Wait a moment so fast CH+ presses only load the channel you stop on.
        clearTimeout(playDelay);
        Player.stop();
        playDelay = setTimeout(function () { start(idx, 0); }, opts.now ? 0 : 450);
    }

    function start(idx, attempt) {
        var ch = CHANNELS[idx];
        Player.play(ch, {
            onBuffering: spinner,
            onReady: function () {
                skipsInRow = 0;
                probeOk[ch.num] = true;
                markPlayed(ch, true);
                delete failed[ch.num];
                addRecent(ch);
                setStatus('live');
                showBanner(idx, '', false, false);
                renderList();
                updateNow();   // shows the "tap for sound" button if the browser started muted
            },
            onError: function (reason) {
                if (window.console) console.log('Channel ' + ch.num + ' failed: ' + reason);
                // A fresher link may have arrived from the playlist refresh: try it once.
                // Weak internet: try the same channel again (with any fresher link) before giving up.
                var alternateCount = Player.streamSources(ch).length;
                var retries = reason === 'no-compatible-source' ? 0 :
                    (reason === 'timeout' || alternateCount > 1 ? 1 : 2);
                if (attempt < retries) {
                    showBanner(idx, T().retrying, false, true);
                    playDelay = setTimeout(function () { start(idx, attempt + 1); }, 1500 + attempt * 1500);
                    return;
                }
                failed[ch.num] = Date.now();
                markPlayed(ch, false);
                setStatus('off');
                renderList();
                if (!autoSkip) {      // a channel picked on purpose: stay on it
                    var message = reason === 'no-compatible-source' && /^http:/i.test(ch.url || '') ?
                        T().tvOnlyStream : T().notPlaying;
                    showBanner(idx, message, true, true);
                    toast(message, 6000);
                    return;
                }
                skipsInRow++;
                if (skipsInRow >= CHANNELS.length) {
                    showBanner(idx, T().allDead, true, true);
                    toast(T().allDead, 6000);
                    return;
                }
                showBanner(idx, T().skip, true, true);
                if (!immersive()) toast(T().skip);
                playDelay = setTimeout(function () {
                    tune(current + direction, { isSkip: true, now: true });
                }, 1500);
            }
        });
    }

    function channelUp() { direction = 1; tune(current + 1, { surf: true }); }
    function channelDown() { direction = -1; tune(current - 1, { surf: true }); }
    function lastChannel() { if (previous !== null) { direction = 1; tune(previous, { now: true }); } }

    function goToNumber(n) {
        for (var i = 0; i < CHANNELS.length; i++) {
            if (CHANNELS[i].num === n) { direction = 1; tune(i, { now: true }); return; }
        }
        toast(fmt(T().noChannel, n));
    }

    // ---------- number entry ----------
    function typeDigit(d) {
        var maxDigits = String(CHANNELS.reduce(function (max, ch) { return Math.max(max, ch.num); }, 0)).length;
        numBuffer += d;
        $('numentry').textContent = numBuffer;
        $('numentry').classList.remove('hidden');
        clearTimeout(numTimer);
        var commit = function () {
            var n = parseInt(numBuffer, 10);
            numBuffer = '';
            $('numentry').classList.add('hidden');
            if (n > 0) goToNumber(n);
        };
        if (numBuffer.length >= maxDigits) commit();
        else numTimer = setTimeout(commit, 1500);
    }

    // ---------- channel list: groups, language filter, search ----------
    var CATS = ['all', 'fav', 'recent'];
    CHANNELS.forEach(function (c) { if (CATS.indexOf(c.cat) < 0) CATS.push(c.cat); });

    function langOk(c) { return langShown(c) && (langFilter === 'all' || c.lang === langFilter); }
    function inCat(c, cat) {
        if (cat === 'all') return true;
        if (cat === 'fav') return isFav(c);
        if (cat === 'recent') return recent.indexOf(c.name) >= 0;
        return c.cat === cat;
    }
    function visible() {      // CHANNELS indexes shown under the current filter
        var out = [], cat = CATS[listCat], q = query.toLowerCase();
        if (cat === 'recent' && !q) {
            recent.forEach(function (name) {
                for (var i = 0; i < CHANNELS.length; i++) {
                    if (CHANNELS[i].name === name && langOk(CHANNELS[i])) { out.push(i); break; }
                }
            });
            return out;
        }
        for (var i = 0; i < CHANNELS.length; i++) {
            var c = CHANNELS[i];
            if (!langOk(c)) continue;
            if (q) { if (c.name.toLowerCase().indexOf(q) >= 0 || String(c.num) === q) out.push(i); }
            else if (inCat(c, cat)) out.push(i);
        }
        return out;
    }
    function countIn(cat) {
        var n = 0;
        for (var i = 0; i < CHANNELS.length; i++) if (langOk(CHANNELS[i]) && inCat(CHANNELS[i], cat)) n++;
        return n;
    }

    function renderHead(count) {
        var t = T(), cat = CATS[listCat];
        if (isTV) {
            $('cat-title').innerHTML = '<span class="arrow">◀</span>' + t.cats[cat] +
                '<span class="count">(' + count + ')</span><span class="arrow">▶</span>' +
                '<span class="lang-tag">' + t.short[uiLang] + '</span>';
            return;
        }
        var chips = $('chips'), keep = chips.scrollLeft, html = '';
        for (var k = 0; k < CATS.length; k++) {
            var c = CATS[k], n = countIn(c);
            if (!n && c !== 'fav' && c !== 'recent' && k !== listCat) continue;
            html += '<button class="chip' + (k === listCat && !query ? ' on' : '') + '" data-cat="' + k + '">' +
                t.cats[c] + '<span class="n">' + n + '</span></button>';
        }
        chips.innerHTML = html;
        chips.scrollLeft = keep;
        var segs = document.querySelectorAll('#lang-filter [data-lf]');
        for (var s = 0; s < segs.length; s++) {
            var lf = segs[s].getAttribute('data-lf');
            segs[s].classList.toggle('on', lf === langFilter);
            segs[s].classList.toggle('hidden', lf !== 'all' && shownLangs.indexOf(lf) < 0);
        }
    }

    // follow: bring the selected / playing row into view
    function renderList(follow) {
        var body = $('list-body'), t = T(), idx = visible(), cat = CATS[listCat];
        var showSel = immersive() && listOpen;
        renderHead(idx.length);
        var html = '', lastCat = null;
        if (!idx.length) {
            html = '<div class="empty">' + (query ? t.noResults : cat === 'fav' ? t.favEmpty : cat === 'recent' ? t.recentEmpty : t.noResults) + '</div>';
        }
        for (var n = 0; n < idx.length; n++) {
            var i = idx[n], ch = CHANNELS[i], fav = isFav(ch), playing = i === current;
            if (cat === 'all' && !query && ch.cat !== lastCat) {
                html += '<div class="group-title">' + t.cats[ch.cat] + '</div>';
                lastCat = ch.cat;
            }
            html += '<div class="row' + (showSel && i === listSel ? ' sel' : '') + (playing ? ' playing' : '') +
                (isFailed(ch) ? ' dead' : '') + '" data-i="' + i + '">' +
                '<span class="num">' + ch.num + '</span><span class="dot ' + health(ch) + '"></span>' + logoHtml(ch, 'logo') +
                '<span class="info"><span class="name">' + esc(ch.name) + '</span>' +
                '<span class="sub">' + langName(ch) + ((cat === 'all' && !query) || cat === ch.cat ? '' : ' · ' + t.cats[ch.cat]) +
                (epgFor(ch) ? ' · ' + esc(epgFor(ch).now[2]) : '') + '</span></span>' +
                (ch.custom && !isTV ? '<button class="star" data-del="' + ch.num + '" title="' + t.remove + '">' + svg('trash') + '</button>' : '') +
                (playing && status === 'live' ? '<span class="eq"><i></i><i></i><i></i></span>' : '') +
                (isFailed(ch) ? '<span class="bad">' + t.offline + '</span>' : '') +
                (isTV ? (fav ? '<span class="star on">' + svg('star') + '</span>' : '')
                      : '<button class="star' + (fav ? ' on' : '') + '" data-fav="' + i + '" title="' + t.btn.fav + '">' + svg('star') + '</button>') +
                '</div>';
        }
        var keep = body.scrollTop;
        body.innerHTML = html;
        body.scrollTop = keep;
        if (follow) {
            var row = body.querySelector(showSel ? '.row.sel' : '.row.playing');
            if (row) ensureVisible(body, row, isTV);
        }
        $('list-hint').textContent = t.hintTv;
    }
    function ensureVisible(box, el, center) {
        var top = el.offsetTop, h = el.offsetHeight, view = box.clientHeight;
        if (!view || box.scrollHeight <= view) return;
        if (center || top < box.scrollTop + 48 || top + h > box.scrollTop + view) {
            box.scrollTop = Math.max(0, top - view / 2 + h / 2);
        }
    }

    function openList() {
        if (!immersive()) {   // docked list is always shown: just bring the playing channel into view
            var r = $('list-body').querySelector('.row.playing');
            if (r) ensureVisible($('list-body'), r, true);
            return;
        }
        listOpen = true;
        listSel = current;
        if (query) { query = ''; $('search').value = ''; }
        listCat = CATS.indexOf(CHANNELS[current].cat);   // open on the playing channel's group
        root.classList.add('list-open');
        hideControls();
        renderList(true);
    }
    function closeList() {
        listOpen = false;
        root.classList.remove('list-open');
        if (document.activeElement === $('search')) $('search').blur();
    }
    function moveSel(delta) {
        var idx = visible();
        if (!idx.length) return;
        var pos = idx.indexOf(listSel);
        if (pos < 0) pos = 0;
        if (Math.abs(delta) === 1) pos = (pos + delta + idx.length) % idx.length;
        else pos = Math.max(0, Math.min(idx.length - 1, pos + delta));
        listSel = idx[pos];
        renderList(true);
    }
    function setCat(k) {
        listCat = (k + CATS.length) % CATS.length;
        save(STORE_CAT, CATS[listCat]);
        if (query) { query = ''; $('search').value = ''; }
        var idx = visible();
        if (idx.length && idx.indexOf(listSel) < 0) listSel = idx.indexOf(current) >= 0 ? current : idx[0];
        $('list-body').scrollTop = 0;
        renderList(true);
        var on = document.querySelector('#chips .chip.on');
        if (on) {
            var chips = $('chips');
            if (on.offsetLeft < chips.scrollLeft || on.offsetLeft + on.offsetWidth > chips.scrollLeft + chips.clientWidth) {
                chips.scrollLeft = on.offsetLeft - 16;
            }
        }
    }
    function switchCat(dir) { setCat(listCat + dir); }
    function setLangFilter(lf) {
        langFilter = lf;
        save(STORE_LF, lf);
        $('list-body').scrollTop = 0;
        renderList(true);
    }

    // ---------- language ----------
    function applyLang() {
        var t = T();
        root.lang = uiLang;
        var els = document.querySelectorAll('[data-t]');
        for (var i = 0; i < els.length; i++) els[i].textContent = t.btn[els[i].getAttribute('data-t')] || '';
        els = document.querySelectorAll('[data-tip]');
        for (i = 0; i < els.length; i++) els[i].title = t.btn[els[i].getAttribute('data-tip')] || '';
        els = document.querySelectorAll('.act[data-act]');
        for (i = 0; i < els.length; i++) {
            var s = els[i].querySelector('small');
            if (s) els[i].title = s.textContent;
        }
        $('lang-code').textContent = t.short[uiLang];
        $('search').placeholder = t.search;
        renderHelp();
        renderList();
        updateNow();
        if (!$('banner').classList.contains('hidden')) showBanner(bannerIdx, $('banner-status').textContent, false, false);
    }
    function nextLang() {
        uiLang = UI_LANGS[(UI_LANGS.indexOf(uiLang) + 1) % UI_LANGS.length];
        save(STORE_LANG, uiLang);
        applyLang();
        toast(T().langSet);
    }

    // ---------- help ----------
    function renderHelp() {
        var t = T();
        var h = '<div class="help-card"><div class="help-head"><b>' + t.helpTitle + '</b>' +
            '<button class="pill-btn" data-act="help"><span class="ic">' + svg('close') + '</span></button></div><table>';
        t.help.forEach(function (r) { h += '<tr><td><kbd>' + r[0] + '</kbd></td><td>' + r[1] + '</td></tr>'; });
        $('help').innerHTML = h + '</table></div>';
    }
    function helpOpen() { return !$('help').classList.contains('hidden'); }
    function toggleHelp(show) {
        if (show === undefined) show = !helpOpen();
        $('help').classList.toggle('hidden', !show);
    }

    // ---------- sleep timer ----------
    function cycleSleep() {
        sleepIdx = (sleepIdx + 1) % SLEEP_STEPS.length;
        clearTimeout(sleepTimer);
        var m = SLEEP_STEPS[sleepIdx];
        var text;
        if (m) {
            sleepEnd = Date.now() + m * 60000;
            sleepTimer = setTimeout(sleepNow, m * 60000);
            text = fmt(T().sleepOn, m);
        } else {
            sleepEnd = 0;
            text = T().sleepOff;
        }
        toast(text);
        if (isTV) showBanner(current, text, false, false);
        updateNow();
    }
    function sleepNow() {
        sleepIdx = 0; sleepEnd = 0; sleeping = true;
        clearTimeout(playDelay);
        Player.stop();
        spinner(false);
        closeList();
        if (document.pictureInPictureElement) document.exitPictureInPicture().catch(noop);
        $('msg').textContent = T().sleeping;
        $('msg').classList.remove('hidden');
        setStatus('stop');
    }
    function wake() {
        if (!sleeping) return false;
        tune(current, { now: true, isSkip: true });
        return true;
    }
    function updateSleepLabel() {
        var txt = T().btn.sleep;
        if (sleepEnd) txt = Math.max(1, Math.ceil((sleepEnd - Date.now()) / 60000)) + ' min';
        var els = document.querySelectorAll('[data-act="sleep"] small');
        for (var i = 0; i < els.length; i++) els[i].textContent = txt;
        setAct('sleep', null, !!sleepEnd);
    }

    // ---------- picture, mini player, wide mode, full screen ----------
    function toggleAspect() {
        aspect = aspect === 'fit' ? 'fill' : 'fit';
        save(STORE_ASPECT, aspect);
        Player.setAspect(aspect);
        toast(aspect === 'fit' ? T().aspectFit : T().aspectFill);
        if (isTV) showBanner(current, aspect === 'fit' ? T().aspectFit : T().aspectFill, false, false);
        updateNow();
    }
    function togglePip() {
        if (!pipOk || Player.isYouTube()) { toast(T().pipFail); return; }
        if (document.pictureInPictureElement) document.exitPictureInPicture().catch(noop);
        else video.requestPictureInPicture().catch(function () { toast(T().pipFail); });
    }
    video.addEventListener('enterpictureinpicture', updateNow);
    video.addEventListener('leavepictureinpicture', updateNow);

    function toggleTheater() {
        if (isTV || window.innerWidth < 900) return;
        root.classList.toggle('theater');
        updateNow();
    }
    function toggleFullscreen() {
        if (isTV) return;
        var d = document, el = root;
        if (d.fullscreenElement || d.webkitFullscreenElement) {
            (d.exitFullscreen || d.webkitExitFullscreen).call(d);
        } else if (el.requestFullscreen) {
            var p = el.requestFullscreen();
            if (p && p.catch) p.catch(noop);
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        } else if (video.webkitEnterFullscreen) {
            video.webkitEnterFullscreen();   // iPhone: only the video itself can go full screen
        }
    }
    function onFullscreenChange() {
        isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        root.classList.toggle('im', isFs || isTV);
        if (!isFs) closeList();
        if (isFs && screen.orientation && screen.orientation.lock) {
            try { screen.orientation.lock('landscape').catch(noop); } catch (e) {}
        }
        hideControls();
        renderList(true);
        updateNow();
        if (isFs) showBanner(current, '', false, false);
    }
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);

    // ---------- buttons over the picture ----------
    function showControls() {
        if (isTV || listOpen) return;
        $('controls').classList.remove('hidden');
        clearTimeout(controlsTimer);
        controlsTimer = setTimeout(hideControls, 4000);
    }
    function hideControls() {
        clearTimeout(controlsTimer);
        $('controls').classList.add('hidden');
    }

    function doAct(act) {
        switch (act) {
            case 'up': channelUp(); showControls(); break;
            case 'down': channelDown(); showControls(); break;
            case 'list': if (listOpen) closeList(); else openList(); break;
            case 'close': closeList(); break;
            case 'fav': toggleFav(current); break;
            case 'mute': Player.toggleMute(); updateNow(); showControls(); break;
            case 'sleep': cycleSleep(); break;
            case 'aspect': toggleAspect(); break;
            case 'pip': togglePip(); break;
            case 'theater': toggleTheater(); break;
            case 'full': toggleFullscreen(); break;
            case 'lang': nextLang(); break;
            case 'help': toggleHelp(); break;
            case 'unmute': Player.unmute(); updateNow(); break;
            case 'quality': cycleQuality(); break;
            case 'multi': openMulti(); break;
            case 'multi-close': closeMulti(); break;
            case 'install': doInstall(); break;
            case 'add': openAdd(); break;
            case 'add-close': $('addbox').classList.add('hidden'); break;
            case 'settings': openSettings(); break;
            case 'add-save': saveAdd(); break;
        }
    }

    // Browsers start a page muted until the first touch, click or key.
    // Turn the sound on at that first touch, wherever it lands, before any
    // other handler runs. If it lands on a sound button, that touch only
    // turns the sound on (and does not switch it straight back off).
    function unlockSound(e) {
        if (!Player.needsUnmute) return;
        var onSound = e.target && e.target.nodeType === 1 && closest(e.target, '[data-act="mute"],[data-act="unmute"]');
        if (e.type === 'touchend' && onSound) return;   // the click that follows does it
        Player.unmute();
        updateNow();
        if ((e.type === 'click' && onSound) || (e.type === 'keydown' && e.keyCode === 77)) {
            e.stopPropagation(); e.preventDefault();
        }
    }
    // TV browser: a remote key also hides the browser's own bars (full screen) when they show.
    if (window.APNU_TV && !window.ApnuAndroid) {   // the Android app is already full screen
        window.addEventListener('keydown', function () {
            if (document.fullscreenElement || document.webkitFullscreenElement) return;
            var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
            if (f) try { var p = f.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {}
        }, true);
    }
    if (!Player.isTizen) {
        window.addEventListener('touchend', unlockSound, true);
        window.addEventListener('click', unlockSound, true);
        window.addEventListener('keydown', unlockSound, true);
    }

    // One click handler for every button, row, chip and star.
    document.addEventListener('click', function (e) {
        var t = e.target;
        if (t === $('help')) { toggleHelp(false); return; }
        if (sleeping) { wake(); return; }
        var el;
        if (t === $('addbox')) { $('addbox').classList.add('hidden'); return; }
        if (closest(t, '#multi') && !closest(t, '[data-act]')) return;   // multi-view has its own handlers
        if ((el = closest(t, '[data-del]'))) { removeCustom(parseInt(el.getAttribute('data-del'), 10)); return; }
        if ((el = closest(t, '[data-fav]'))) { toggleFav(parseInt(el.getAttribute('data-fav'), 10)); return; }
        if ((el = closest(t, '[data-cat]'))) { setCat(parseInt(el.getAttribute('data-cat'), 10)); return; }
        if ((el = closest(t, '[data-lf]'))) { setLangFilter(el.getAttribute('data-lf')); return; }
        if ((el = closest(t, '[data-lang-toggle]'))) { toggleLang(el.getAttribute('data-lang-toggle')); return; }
        if ((el = closest(t, '.row'))) {
            if (immersive()) closeList();
            direction = 1;
            tune(parseInt(el.getAttribute('data-i'), 10), { now: true });
            return;
        }
        if ((el = closest(t, '[data-act]'))) { doAct(el.getAttribute('data-act')); return; }
        updateNow();
    });

    // Picture: tap shows the buttons, double-tap is full screen.
    // (No swipe to change channel: it changed the channel by accident while scrolling.)
    var tap = $('tap-layer');
    var lastTap = 0, tapTimer = null;
    tap.addEventListener('click', function () {
        if (sleeping) return;
        var now = Date.now();
        if (now - lastTap < 320) {
            clearTimeout(tapTimer);
            lastTap = 0;
            toggleFullscreen();
            return;
        }
        lastTap = now;
        tapTimer = setTimeout(function () {
            if (listOpen) { closeList(); return; }
            if ($('controls').classList.contains('hidden')) {
                if (immersive()) showBanner(current, '', false, false);
                showControls();
            } else {
                hideControls();
            }
        }, 260);
    });
    if (!isTV) {
        $('player').addEventListener('mousemove', function () { if (!isTouch) showControls(); });
    }

    // ---------- search box ----------
    var search = $('search');
    search.addEventListener('input', function () {
        query = search.value.trim();
        $('list-body').scrollTop = 0;
        renderList();
    });
    search.addEventListener('keydown', function (e) {
        if (e.keyCode === KEY.ENTER) {
            var v = visible();
            if (v.length) { direction = 1; tune(v[0], { now: true }); if (immersive()) closeList(); }
            search.blur();
            e.preventDefault();
        } else if (e.keyCode === KEY.ESC) {
            search.value = ''; query = '';
            renderList(true);
            search.blur();
            e.preventDefault();
        }
        e.stopPropagation();
    });

    // ---------- back / exit ----------
    function back() {
        if (listOpen) { closeList(); return; }
        if (!isTV) return;
        var now = Date.now();
        if (now - backPressedAt < 2000) {
            if (Player.isTizen) {
                Player.stop();
                try { tizen.application.getCurrentApplication().exit(); } catch (e) {}
                return;
            }
            if (window.ApnuAndroid) { Player.stop(); try { ApnuAndroid.exit(); } catch (e) {} return; }   // Android TV app
            // A TV's browser or the LG app: leave the way its own Back key would.
            // Keep playing if the page cannot be left (window.close is often ignored).
            try { if (window.webOS && webOS.platformBack) { webOS.platformBack(); return; } } catch (e) {}
            if (history.length > 1) { history.back(); return; }
            try { window.close(); } catch (e) {}
            return;
        }
        backPressedAt = now;
        toast(T().exitAgain);
    }

    // ---------- keys ----------
    document.addEventListener('keydown', function (e) {
        var k = e.keyCode;
        if (k === KEY.LG_BACK || k === KEY.ANDROID_BACK) k = KEY.BACK;   // LG and Android TV remotes
        var tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
        if (multi.open) { if (k === KEY.ESC || k === KEY.BACK) { closeMulti(); e.preventDefault(); } return; }
        if (!$('addbox').classList.contains('hidden')) { if (k === KEY.ESC) $('addbox').classList.add('hidden'); return; }
        if (tag === 'BUTTON' && (k === KEY.ENTER || k === KEY.SPACE)) return;   // let the button click
        if (sleeping) { wake(); e.preventDefault(); return; }

        if (helpOpen()) {
            if (k === KEY.ESC || k === KEY.BACK || k === KEY.BACKSPACE || e.key === '?') { toggleHelp(false); e.preventDefault(); }
            return;
        }

        var digit = -1;
        if (k >= 48 && k <= 57 && !e.shiftKey) digit = k - 48;
        else if (k >= 96 && k <= 105) digit = k - 96;
        if (digit >= 0) { typeDigit(String(digit)); e.preventDefault(); return; }

        var ch = isTV ? '' : (e.key || '').toLowerCase();
        var handled = true;
        if (ch === '?') toggleHelp(true);
        else if (ch === '/') { if (immersive() && !listOpen) openList(); search.focus(); }
        else if (k === KEY.RED || ch === 'l') nextLang();
        else if (k === KEY.YELLOW || ch === 'f') toggleFav(listOpen ? listSel : current);
        else if (k === KEY.GREEN || ch === 's') cycleSleep();
        else if (k === KEY.BLUE || ch === 'a') toggleAspect();
        else if (ch === 'm') { Player.toggleMute(); updateNow(); }
        else if (ch === 't') toggleTheater();
        else if (ch === 'p') lastChannel();
        else if (ch === 'q') cycleQuality();
        else if (ch === 'g') openMulti();
        else if (ch === '+' || ch === '=') changeVolume(0.1);
        else if (ch === '-') changeVolume(-0.1);
        else handled = false;
        if (handled) { e.preventDefault(); return; }

        if (listOpen) {
            switch (k) {
                case KEY.UP: moveSel(-1); break;
                case KEY.DOWN: moveSel(1); break;
                case KEY.CH_UP: case KEY.PAGE_UP: moveSel(-8); break;
                case KEY.CH_DOWN: case KEY.PAGE_DOWN: moveSel(8); break;
                case KEY.LEFT: switchCat(-1); break;
                case KEY.RIGHT: switchCat(1); break;
                case KEY.ENTER:
                    if (!visible().length) break;
                    closeList(); direction = 1; tune(listSel, { now: true }); break;
                case KEY.BACK: case KEY.ESC: case KEY.BACKSPACE: case KEY.CH_LIST: closeList(); break;
                default: return;
            }
            e.preventDefault();
            return;
        }

        switch (k) {
            case KEY.CH_UP: case KEY.UP: case KEY.PAGE_UP: channelUp(); break;
            case KEY.CH_DOWN: case KEY.DOWN: case KEY.PAGE_DOWN: channelDown(); break;
            case KEY.ENTER: case KEY.CH_LIST:
                if (immersive()) openList(); else toggleFullscreen();
                break;
            case KEY.LEFT: case KEY.RIGHT:
                if (immersive()) showBanner(current, '', false, false);
                else switchCat(k === KEY.LEFT ? -1 : 1);
                break;
            case KEY.INFO: showBanner(current, '', false, false); break;
            case KEY.PRE_CH: lastChannel(); break;
            case KEY.BACK: case KEY.ESC: case KEY.BACKSPACE: back(); break;
            default: return;
        }
        e.preventDefault();
    });

    // TV: stop when the app goes to the background, resume when it comes back.
    // (On the website it keeps playing, so sound continues in another tab or the mini player.)
    document.addEventListener('visibilitychange', function () {
        if (!isTV) return;
        if (document.hidden) { clearTimeout(playDelay); Player.stop(); }
        else if (!sleeping) tune(current, { now: true, isSkip: true });
    });

    // Internet back after a drop: forget the failures and retry the channel.
    window.addEventListener('online', function () {
        failed = {};
        probeOk = {};
        setTimeout(probeAll, 2000);
        if (status === 'off' && !sleeping) tune(current, { now: true, isSkip: true });
        else renderList();
    });

    // Channel IDs in the display order used by older #ch= links.
    var previousShareOrder = [
        47, 49, 52, 50, 731, 736, 48, 53, 57, 735, 46, 64, 51, 54, 55, 56,
        58, 59, 60, 61, 62, 63, 157, 728, 730, 733, 742, 752, 770, 785, 70, 725,
        724, 71, 76, 77, 75, 791, 792, 729, 78, 72, 73, 74, 79, 80, 134, 135,
        136, 137, 138, 141, 142, 727, 778, 786, 789, 81, 85, 726, 84, 82, 87, 771,
        86, 83, 143, 144, 145, 146, 147, 732, 65, 66, 790, 68, 67, 788, 139, 140,
        1, 13, 3, 14, 2, 15, 6, 17, 7, 16, 18, 19, 20, 5, 8, 21,
        23, 24, 4, 9, 10, 11, 12, 22, 25, 26, 27, 28, 29, 30, 31, 32,
        33, 34, 35, 36, 37, 153, 154, 155, 163, 164, 165, 166, 167, 168, 169, 170,
        171, 172, 173, 174, 175, 176, 177, 178, 179, 38, 39, 40, 41, 42, 43, 44,
        45, 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715,
        716, 717, 718, 719, 734, 737, 738, 744, 750, 757, 759, 760, 761, 764, 765, 766,
        767, 768, 769, 772, 773, 774, 775, 781, 782, 783, 784, 88, 89, 90, 91, 148,
        149, 150, 151, 152, 745, 746, 747, 748, 749, 776, 777, 779, 780, 92, 93, 94,
        95, 96, 97, 98, 99, 100, 101, 102, 158, 159, 160, 161, 162, 180, 181, 182,
        183, 184, 185, 720, 721, 722, 723, 739, 740, 741, 743, 751, 753, 754, 755, 756,
        758, 762, 763, 787, 103, 104, 105, 106, 107, 108, 109, 110, 111
    ];

    function linkedChannelIndex() {
        var match = /^#(ch=|num=)?([1-9]\d*)$/.exec(location.hash);
        if (!match) return -1;
        var format = match[1];
        var number = Number(match[2]);
        if (format === 'ch=' && number > previousShareOrder.length) {
            var customIndex = number - previousShareOrder.length - 1;
            for (var i = 0; i < CHANNELS.length; i++) {
                if (!CHANNELS[i].custom) continue;
                if (customIndex === 0) return i;
                customIndex--;
            }
            return -1;
        }
        var key = format === 'ch=' ? previousShareOrder[number - 1] : number;
        for (var j = 0; j < CHANNELS.length; j++) {
            var ch = CHANNELS[j];
            if ((format === 'num=' ? ch.num : legacyNumber(ch)) === key) return j;
        }
        return -1;
    }
    window.addEventListener('hashchange', function () {
        if (isTV) return;
        var idx = linkedChannelIndex();
        if (idx >= 0 && idx !== current) {
            direction = 1;
            tune(idx, { now: true });
        }
    });

    // ---------- refresh stream links from iptv-org in the background ----------
    function refreshLinks() {
        if (!window.fetch) return;
        PLAYLISTS.forEach(function (url) {
            fetch(url).then(function (r) { return r.ok ? r.text() : ''; }).then(function (text) {
                var lines = text.split(/\r?\n/), id = null, ua = null, byId = {};
                for (var i = 0; i < lines.length; i++) {
                    var l = lines[i].trim();
                    if (l.indexOf('#EXTINF') === 0) {
                        var m = l.match(/tvg-id="([^"]*)"/);
                        id = m ? m[1].split('@')[0] : null; ua = null;
                        var u = l.match(/http-user-agent="([^"]*)"/);
                        if (u) ua = u[1];
                    } else if (l.indexOf('#EXTVLCOPT:http-user-agent=') === 0) {
                        ua = l.split('=').slice(1).join('=');
                    } else if (l && l[0] !== '#' && id) {
                        if (!byId[id]) byId[id] = { url: l, ua: ua };
                        id = null;
                    }
                }
                var host = function (u) { var m = /^https?:\/\/([^\/:?#]+)/.exec(u || ''); return m ? m[1] : ''; };
                CHANNELS.forEach(function (ch) {
                    if (ch.refresh === false) return;
                    var f = ch.id && byId[ch.id];
                    // Only take a new link from the same server (e.g. a new token),
                    // never switch a channel to some other source.
                    if (f && f.url !== ch.url && host(f.url) === host(ch.url)) { ch.url = f.url; if (f.ua) ch.ua = f.ua; }
                });
            }).catch(noop);
        });
    }


    // ---------- language name (your own channels have none) ----------
    function langName(ch) { return T().langs[ch.lang] || T().cats.custom; }

    // ---------- programme guide (data/epg.json, built daily) ----------
    function epgFor(ch) {
        var list = epg[legacyNumber(ch)];
        if (!list) return null;
        var now = Date.now() / 1000;
        for (var i = 0; i < list.length; i++) {
            if (list[i][0] <= now && now < list[i][1]) return { now: list[i], next: list[i + 1] || null };
        }
        return null;
    }
    function hm(sec) { return clock(new Date(sec * 1000)); }
    function updateEpg() {
        if (isTV) return;
        var t = T(), info = epgFor(CHANNELS[current]), box = $('now-epg');
        if (!info) { box.innerHTML = ''; box.classList.add('hidden'); return; }
        var a = info.now[0], b = info.now[1];
        var pct = Math.max(0, Math.min(100, (Date.now() / 1000 - a) / (b - a) * 100));
        box.innerHTML = '<div class="epg-now"><b>' + t.epgNow + '</b><span class="epg-title">' + esc(info.now[2]) + '</span>' +
            '<span class="epg-time">' + hm(a) + ' – ' + hm(b) + '</span></div>' +
            '<div class="epg-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
            (info.next ? '<div class="epg-next"><b>' + t.epgNext + '</b> ' + hm(info.next[0]) + ' · ' + esc(info.next[2]) + '</div>' : '');
        box.classList.remove('hidden');
    }

    // ---------- daily status + guide, then a quick check from this device ----------
    var renderSoon = null;
    function renderLater() {
        if (renderSoon) return;
        renderSoon = setTimeout(function () { renderSoon = null; renderList(); }, 800);
    }
    function loadData() {
        if (!window.fetch) return;
        var stamp = Math.floor(Date.now() / 3600000);   // refresh at most once an hour
        // The TV app reads the daily files from the website so they stay fresh.
        var base = /^https?:/.test(location.protocol) && !Player.isTizen ? '' : 'https://anant8140.github.io/apnu-tv/ApnuTV/';
        fetch(base + 'data/status.json?h=' + stamp).then(function (r) { return r.json(); }).then(function (d) {
            var k;
            for (k in d.ok || {}) serverOk[k] = !!d.ok[k];
            CHANNELS.forEach(function (ch) {
                var key = legacyNumber(ch);
                if (ch.yt && d.yt && d.yt[key]) ch.ytVideo = d.yt[key];
            });
            renderLater();
        }).catch(noop);
        fetch(base + 'data/epg.json?h=' + stamp).then(function (r) { return r.json(); }).then(function (d) {
            epg = d || {};
            renderLater();
            updateEpg();
        }).catch(noop);
    }
    function probe(ch, done, retry) {
        var finish = function (ok) { probeOk[ch.num] = ok; renderLater(); done(); };
        var sources = Player.streamSources(ch), requiresTV = false, reachable = false;
        function check(index) {
            var source = sources[index];
            if (!source) {
                // Only AVPlay can check a source that needs its own user agent; and a server that
                // answers but does not let the page read the list may still play in the <video>.
                if (requiresTV || reachable) done();
                else if (sources.length && !retry) setTimeout(function () { probe(ch, done, true); }, 4000);
                else finish(false);
                return;
            }
            if (source.ua && Player.isTizen) { requiresTV = true; check(index + 1); return; }
            var ctl = window.AbortController ? new AbortController() : null;
            var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
            fetch(source.url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
                .then(function (r) { return r.ok ? r.text() : ''; })
                .then(function (text) {
                    clearTimeout(timer);
                    if (text.indexOf('#EXTM3U') >= 0) finish(true);
                    else check(index + 1);
                }, function (err) {
                    clearTimeout(timer);
                    if (err && err.name === 'AbortError') { check(index + 1); return; }   // no answer in 12 s
                    // Blocked by CORS or down? An opaque request still tells whether the server answers.
                    fetch(source.url, { mode: 'no-cors', cache: 'no-store' })
                        .then(function () { reachable = true; }, function () {})
                        .then(function () { check(index + 1); });
                });
        }
        check(0);
    }
    var probing = false;
    function probeAll() {
        if (!window.fetch || probing) return;
        probing = true;
        var queue = CHANNELS.filter(function (c) { return c.url && !c.yt; });
        var running = 0;
        var next = function () {
            while (running < 4 && queue.length) {
                running++;
                probe(queue.shift(), function () { running--; next(); });
            }
            if (!running && !queue.length) probing = false;
        };
        next();
    }

    // ---------- quality and volume ----------
    function cycleQuality() {
        quality = { auto: 'saver', saver: 'best', best: 'auto' }[quality];
        save(STORE_QUALITY, quality);
        Player.setQuality(quality);
        toast(fmt(T().qualitySet, T().q[quality]));
        updateNow();
    }
    Player.onLevel = function () { updateNow(); };
    function changeVolume(d) { setVolume(volume + d); toast('🔊 ' + Math.round(volume * 100) + '%'); }
    function setVolume(v) {
        volume = Math.max(0, Math.min(1, Math.round(v * 100) / 100));
        save(STORE_VOL, String(volume));
        Player.setVolume(volume);
        var r = $('volume');
        if (r) r.value = Math.round(volume * 100);
        if (volume > 0 && Player.isMuted()) Player.toggleMute();
        updateNow();
    }
    if ($('volume')) {
        $('volume').value = Math.round(volume * 100);
        $('volume').addEventListener('input', function () { setVolume(this.value / 100); });
    }

    // ---------- install as an app (PWA) ----------
    var installEvt = null;
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var standalone = navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    function showInstall(on) {
        var b = document.querySelector('[data-act="install"]');
        if (b) b.classList.toggle('hidden', !on);
    }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; showInstall(true); });
    window.addEventListener('appinstalled', function () { showInstall(false); toast(T().installed); });
    if (!isTV && isIOS && !standalone) showInstall(true);
    function doInstall() {
        if (installEvt) {
            installEvt.prompt();
            installEvt.userChoice.then(function (c) { if (c.outcome === 'accepted') showInstall(false); installEvt = null; });
        } else {
            toast(T().installHint, 7000);
        }
    }
    if (!isTV && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        navigator.serviceWorker.register('sw.js').catch(noop);
    }

    // ---------- multi-view: 2 or 4 channels at once (website) ----------
    var multi = { open: false, n: 4, tiles: [], audio: 0 };
    function channelOptions() {
        var t = T(), h = '', last = null;
        CHANNELS.forEach(function (c, i) {
            if (c.cat !== last) { h += (last ? '</optgroup>' : '') + '<optgroup label="' + t.cats[c.cat] + '">'; last = c.cat; }
            h += '<option value="' + i + '">' + c.num + '  ' + esc(c.name) + '</option>';
        });
        return h + '</optgroup>';
    }
    function openMulti() {
        if (isTV || multi.open) return;
        multi.open = true;
        clearTimeout(playDelay);
        Player.stop();
        spinner(false);
        var picks = [current], i = current, guard = 0;
        while (picks.length < 4 && guard++ < CHANNELS.length * 2) {
            i = (i + 1) % CHANNELS.length;
            var c = CHANNELS[i];
            if (picks.indexOf(i) < 0 && (guard > CHANNELS.length || c.cat === CHANNELS[current].cat) && health(c) !== 'bad') picks.push(i);
        }
        multi.tiles = picks.map(function (idx) { return { idx: idx }; });
        multi.audio = 0;
        renderMulti();
        $('multi').classList.remove('hidden');
        root.classList.add('multi-on');
    }
    function closeMulti() {
        if (!multi.open) return;
        var tile = multi.tiles[multi.audio];
        var idx = tile ? tile.idx : current;
        multi.tiles.forEach(stopTile);
        multi.open = false;
        $('multi').classList.add('hidden');
        $('multi').innerHTML = '';
        root.classList.remove('multi-on');
        direction = 1;
        tune(idx, { now: true });
    }
    function renderMulti() {
        var t = T(), opts = channelOptions();
        multi.tiles.forEach(stopTile);
        var h = '<div class="multi-head"><b>' + t.multiTitle + '</b><span class="multi-hint">' + t.multiHint + '</span>' +
            '<div class="seg multi-n"><button data-mn="2" class="' + (multi.n === 2 ? 'on' : '') + '">2</button>' +
            '<button data-mn="4" class="' + (multi.n === 4 ? 'on' : '') + '">4</button></div>' +
            '<button class="pill-btn" data-act="multi-close"><span class="ic">' + svg('close') + '</span></button></div>' +
            '<div class="multi-grid n' + multi.n + '">';
        for (var k = 0; k < multi.n; k++) {
            h += '<div class="tile' + (k === multi.audio ? ' audio' : '') + '" data-tile="' + k + '"><div class="tile-media"></div>' +
                '<div class="tile-msg hidden"></div>' +
                '<div class="tile-bar"><span class="tile-snd">' + svg(k === multi.audio ? 'vol' : 'mute') + '</span>' +
                '<select data-tsel="' + k + '">' + opts + '</select></div></div>';
        }
        $('multi').innerHTML = h + '</div>';
        for (k = 0; k < multi.n; k++) startTile(k);
    }
    function tileEl(k) { return document.querySelector('#multi [data-tile="' + k + '"]'); }
    function stopTile(tile) {
        if (!tile) return;
        clearTimeout(tile.startTimer);
        if (tile.hls) { try { tile.hls.destroy(); } catch (e) {} }
        if (tile.video) { try { tile.video.pause(); tile.video.removeAttribute('src'); tile.video.load(); } catch (e) {} }
        tile.hls = tile.video = null;
    }
    function startTile(k, sourceIndex) {
        if (!multi.tiles[k]) multi.tiles[k] = { idx: (multi.tiles[k - 1] ? multi.tiles[k - 1].idx + 1 : current) % CHANNELS.length };
        var tile = multi.tiles[k], el = tileEl(k);
        stopTile(tile);
        if (!el) return;
        var media = el.querySelector('.tile-media'), msg = el.querySelector('.tile-msg');
        var ch = CHANNELS[tile.idx], muted = k !== multi.audio;
        el.querySelector('select').value = tile.idx;
        msg.classList.add('hidden');
        if (ch.yt) {
            media.innerHTML = '<iframe allow="autoplay; encrypted-media" src="' + Player.youTubeSrc(ch, muted) + '"></iframe>';
            return;
        }
        sourceIndex = sourceIndex || 0;
        var sources = Player.streamSources(ch), source = sources[sourceIndex];
        if (!source) {
            media.innerHTML = '';
            msg.textContent = T().notPlayingShort;
            msg.classList.remove('hidden');
            return;
        }
        var v = document.createElement('video');
        v.playsInline = true; v.setAttribute('playsinline', ''); v.muted = muted; v.volume = volume;
        media.innerHTML = '';
        media.appendChild(v);
        tile.video = v;
        var fail = function () {
            if (tile.video !== v) return;
            if (sourceIndex + 1 < sources.length) { startTile(k, sourceIndex + 1); return; }
            clearTimeout(tile.startTimer);
            msg.textContent = T().notPlayingShort;
            msg.classList.remove('hidden');
        };
        if (sources.length > 1) tile.startTimer = setTimeout(fail, 15000);
        v.onplaying = function () { if (tile.video === v) clearTimeout(tile.startTimer); };
        var go = function () { v.play().catch(function () { v.muted = true; v.play().catch(noop); }); };
        if (!window.MediaSource && v.canPlayType('application/vnd.apple.mpegurl')) {
            v.onerror = fail; v.src = source.url; go();
            return;
        }
        Player.loadHls(function () {
            if (tile.video !== v) return;
            if (!window.Hls || !Hls.isSupported()) { fail(); return; }
            var hl = new Hls(Player.hlsConfig);
            tile.hls = hl;
            hl.on(Hls.Events.ERROR, function (e, d) { if (d && d.fatal) fail(); });
            hl.on(Hls.Events.MANIFEST_PARSED, function () {
                var cap = 0;   // several pictures at once: keep each to 480p to save data
                hl.levels.forEach(function (l, i) { if ((l.height || 0) <= 480) cap = i; });
                hl.autoLevelCapping = cap;
                go();
            });
            hl.loadSource(source.url);
            hl.attachMedia(v);
        });
    }
    function setAudioTile(k) {
        if (k === multi.audio) return;
        var old = multi.audio;
        multi.audio = k;
        [old, k].forEach(function (j) {
            var el = tileEl(j), tile = multi.tiles[j];
            if (!el || !tile) return;
            el.classList.toggle('audio', j === k);
            el.querySelector('.tile-snd').innerHTML = svg(j === k ? 'vol' : 'mute');
            if (tile.video) { tile.video.muted = j !== k; if (j === k) tile.video.play().catch(noop); }
            else if (CHANNELS[tile.idx].yt) startTile(j);   // YouTube: reload with or without sound
        });
    }
    $('multi').addEventListener('click', function (e) {
        var n = closest(e.target, '[data-mn]');
        if (n) { multi.n = parseInt(n.getAttribute('data-mn'), 10); renderMulti(); return; }
        if (closest(e.target, 'select')) return;
        var tile = closest(e.target, '[data-tile]');
        if (tile) setAudioTile(parseInt(tile.getAttribute('data-tile'), 10));
    });
    $('multi').addEventListener('change', function (e) {
        var sel = closest(e.target, '[data-tsel]');
        if (!sel) return;
        var k = parseInt(sel.getAttribute('data-tsel'), 10);
        multi.tiles[k].idx = parseInt(sel.value, 10);
        startTile(k);
    });

    // ---------- add your own channel or playlist (website) ----------
    // ---------- settings: which languages to show ----------
    function openSettings() {
        renderSettings();
        $('addbox').classList.remove('hidden');
    }
    function renderSettings() {
        var t = T(), names = { gu: 'ગુજરાતી', hi: 'हिन्दी', en: 'English' };
        var h = '<div class="help-card add-card"><div class="help-head"><b>' + t.settings + '</b>' +
            '<button class="pill-btn" data-act="add-close"><span class="ic">' + svg('close') + '</span></button></div>' +
            '<div class="add-list-title">' + t.showLangs + '</div><div class="lang-toggles">';
        ['gu', 'hi', 'en'].forEach(function (l) {
            var on = shownLangs.indexOf(l) >= 0;
            var n = CHANNELS.filter(function (c) { return c.lang === l; }).length;
            h += '<button class="lang-toggle' + (on ? ' on' : '') + '" data-lang-toggle="' + l + '">' +
                '<span class="tick">' + (on ? '✓' : '') + '</span><span class="name">' + names[l] + '</span><span class="n">' + n + '</span></button>';
        });
        $('addbox').innerHTML = h + '</div><p class="add-note">' + t.settingsNote + '</p></div>';
    }
    function toggleLang(l) {
        var i = shownLangs.indexOf(l);
        if (i >= 0) { if (shownLangs.length === 1) { toast(T().keepOneLang); return; } shownLangs.splice(i, 1); }
        else shownLangs.push(l);
        save(STORE_LANGS, shownLangs.join(','));
        if (langFilter !== 'all' && shownLangs.indexOf(langFilter) < 0) setLangFilter('all');
        renderSettings();
        renderList();
        // The channel on screen is in a language just hidden: move to the next shown one.
        if (!langShown(CHANNELS[current])) channelUp();
    }

    function openAdd() {
        if (isTV) return;
        renderAdd();
        $('addbox').classList.remove('hidden');
        setTimeout(function () { var u = $('add-url'); if (u) u.focus(); }, 50);
    }
    function renderAdd() {
        var t = T(), mine = CHANNELS.filter(function (c) { return c.custom; });
        var h = '<div class="help-card add-card"><div class="help-head"><b>' + t.addTitle + '</b>' +
            '<button class="pill-btn" data-act="add-close"><span class="ic">' + svg('close') + '</span></button></div>' +
            '<label class="field"><span>' + t.addUrl + '</span><input id="add-url" type="url" placeholder="https://…/stream.m3u8"></label>' +
            '<label class="field"><span>' + t.addName + '</span><input id="add-name" type="text" maxlength="60"></label>' +
            '<div class="add-row"><span id="add-msg"></span><button class="primary-btn" data-act="add-save">' + svg('plus') + t.addSave + '</button></div>' +
            '<p class="add-note">' + t.addNote + '</p>';
        if (mine.length) {
            h += '<div class="add-list-title">' + t.myList + ' (' + mine.length + ')</div><div class="add-list">';
            mine.forEach(function (c) {
                h += '<div class="add-item"><span class="num">' + c.num + '</span><span class="name">' + esc(c.name) + '</span>' +
                    '<button class="star" data-del="' + c.num + '" title="' + t.remove + '">' + svg('trash') + '</button></div>';
            });
            h += '</div>';
        }
        $('addbox').innerHTML = h + '</div>';
        $('add-url').addEventListener('keydown', function (e) { if (e.keyCode === KEY.ENTER) saveAdd(); e.stopPropagation(); });
    }
    function parsePlaylist(text) {
        var out = [], name = null, logo = '', lines = text.split(/\r?\n/);
        for (var i = 0; i < lines.length && out.length < 300; i++) {
            var l = lines[i].trim();
            if (l.indexOf('#EXTINF') === 0) {
                name = l.slice(l.lastIndexOf(',') + 1).trim();
                var m = l.match(/tvg-logo="([^"]*)"/);
                logo = m ? m[1] : '';
            } else if (l && l[0] !== '#' && /^https?:\/\//i.test(l)) {
                out.push({ name: name || ('Channel ' + (out.length + 1)), url: l, logo: logo });
                name = null; logo = '';
            }
        }
        return out;
    }
    function saveAdd() {
        var t = T(), url = $('add-url').value.trim(), name = $('add-name').value.trim(), msg = $('add-msg');
        if (!/^https?:\/\/\S+$/i.test(url)) { msg.textContent = t.addBad; return; }
        msg.textContent = t.loading;
        fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (text) {
            var items;
            if (text.indexOf('#EXTM3U') < 0) throw new Error('not m3u');
            if (/#EXT-X-/.test(text)) items = [{ name: name || url.replace(/^https?:\/\/([^\/]+).*/, '$1'), url: url, logo: '' }];
            else items = parsePlaylist(text);
            if (!items.length) throw new Error('empty');
            items.forEach(function (c) { custom.push(c); pushCustom(c); });
            save(STORE_CUSTOM, JSON.stringify(custom));
            if (CATS.indexOf('custom') < 0) CATS.push('custom');
            renderAdd();
            renderList();
            toast(fmt(t.addDone, items.length));
            setTimeout(probeAll, 500);
        }).catch(function () { msg.textContent = t.addFail; });
    }
    function removeCustom(num) {
        var idx = -1;
        CHANNELS.forEach(function (c, i) { if (c.custom && c.num === num) idx = i; });
        if (idx < 0) return;
        var ch = CHANNELS[idx], curNum = CHANNELS[current].num, wasCurrent = idx === current;
        custom = custom.filter(function (c) { return !(c.url === ch.url && c.name === ch.name); });
        save(STORE_CUSTOM, JSON.stringify(custom));
        CHANNELS.splice(idx, 1);
        previous = null;
        current = 0;
        CHANNELS.forEach(function (c, i) { if (c.num === curNum) current = i; });
        listSel = current;
        if (!$('addbox').classList.contains('hidden')) renderAdd();
        if (wasCurrent) tune(0, { now: true }); else renderList();
    }

    // ---------- start ----------
    var fromHash = isTV ? -1 : linkedChannelIndex();
    var startIdx = Math.max(0, fromHash);
    if (fromHash < 0) {
        var want = parseInt(load(STORE_CH, ''), 10);
        CHANNELS.forEach(function (c, i) { if (legacyNumber(c) === want) startIdx = i; });
    }
    current = listSel = startIdx;
    if (isTV) listCat = CATS.indexOf(CHANNELS[startIdx].cat);
    else if (CATS.indexOf(load(STORE_CAT, 'all')) >= 0) listCat = CATS.indexOf(load(STORE_CAT, 'all'));
    if (!pipOk) {
        var pipBtns = document.querySelectorAll('[data-act="pip"]');
        for (var pb = 0; pb < pipBtns.length; pb++) pipBtns[pb].parentNode.removeChild(pipBtns[pb]);
    }
    drawIcons();
    Player.setAspect(aspect);
    Player.setQuality(quality);
    Player.setVolume(volume);
    applyLang();
    tick();
    refreshLinks();
    loadData();
    tune(startIdx, { now: true, surf: fromHash < 0 });
    setTimeout(probeAll, 4000);
    setInterval(probeAll, 15 * 60000);
})();
