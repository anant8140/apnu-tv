/*
 * Apnu TV: old-TV style live channels.
 *  CH+/CH- (or Up/Down)  next / previous channel
 *  0-9                   type a channel number
 *  OK                    open the channel list (◀ ▶ switches group)
 *  PRE-CH                previous channel watched
 *  INFO                  show the channel banner
 *  YELLOW (or F)         add / remove favourite
 *  RED (or L)            change language: English / ગુજરાતી / हिन्दी
 *  BACK                  close list / press twice to exit
 * Phone: swipe up/down, tap for buttons. Laptop: click, mouse shows buttons.
 * A channel that does not play is skipped automatically.
 */
(function () {
    var KEY = {
        UP: 38, DOWN: 40, LEFT: 37, RIGHT: 39, ENTER: 13,
        PAGE_UP: 33, PAGE_DOWN: 34, ESC: 27, BACKSPACE: 8,
        CH_UP: 427, CH_DOWN: 428, BACK: 10009, INFO: 457,
        CH_LIST: 10073, PRE_CH: 10190, RED: 403, YELLOW: 405,
        KEY_F: 70, KEY_L: 76
    };
    var STORE_CH = 'apnutv.lastChannel';
    var STORE_LANG = 'apnutv.uiLang';
    var STORE_FAV = 'apnutv.favs';
    var PLAYLISTS = [
        'https://iptv-org.github.io/iptv/languages/guj.m3u',
        'https://iptv-org.github.io/iptv/languages/hin.m3u',
        'https://iptv-org.github.io/iptv/countries/in.m3u'
    ];

    var $ = function (id) { return document.getElementById(id); };
    var stage = $('stage');

    function load(key, fallback) {
        try { var v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
    }
    function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }

    var current = 0;          // index into CHANNELS
    var previous = null;      // for PRE-CH
    var direction = 1;        // which way to skip a dead channel
    var skipsInRow = 0;
    var playDelay = null;
    var bannerTimer = null;
    var toastTimer = null;
    var numBuffer = '';
    var numTimer = null;
    var listOpen = false;
    var listSel = 0;
    var backPressedAt = 0;
    var failed = {};          // channel num -> true (this session)

    // ---------- language ----------
    var uiLang = load(STORE_LANG, 'en');
    if (!I18N[uiLang]) uiLang = 'en';
    function T() { return I18N[uiLang]; }
    function fmt(s, n) { return s.replace('{n}', n); }

    // ---------- favourites (stored by channel name so renumbering keeps them) ----------
    var favs = {};
    try { JSON.parse(load(STORE_FAV, '[]')).forEach(function (n) { favs[n] = true; }); } catch (e) {}
    function isFav(ch) { return !!favs[ch.name]; }
    function toggleFav(idx) {
        var ch = CHANNELS[idx];
        if (favs[ch.name]) { delete favs[ch.name]; toast(T().favRemoved); }
        else { favs[ch.name] = true; toast(T().favAdded); }
        save(STORE_FAV, JSON.stringify(Object.keys(favs)));
        if (listOpen) renderList();
    }

    var isTouch = !Player.isTizen && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    if (!Player.isTizen) document.body.className = 'browser' + (isTouch ? ' touch' : '');

    // ---------- layout: scale the stage to the screen ----------
    // TV / laptop: a 1920x1080 stage. Phones: a ~900px wide stage so text stays readable.
    function fit() {
        var w = window.innerWidth, h = window.innerHeight;
        var s = Math.min(w / 1920, h / 1080);
        if (w < 1000) s = w / 900;
        else if (s < 0.5) s = 0.5;
        stage.style.width = (w / s) + 'px';
        stage.style.height = (h / s) + 'px';
        stage.style.transform = 'scale(' + s + ')';
    }
    window.addEventListener('resize', fit);
    fit();

    // ---------- remote keys on the TV ----------
    if (Player.isTizen && window.tizen && tizen.tvinputdevice) {
        ['ChannelUp', 'ChannelDown', 'Info', 'ChannelList', 'PreviousChannel', 'ColorF0Red', 'ColorF2Yellow',
         '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach(function (k) {
            try { tizen.tvinputdevice.registerKey(k); } catch (e) {}
        });
    }

    // ---------- clock (AM/PM) ----------
    function clock() {
        var d = new Date();
        var h = d.getHours(), m = d.getMinutes();
        var ap = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
    }

    // ---------- banner / toast / spinner ----------
    var bannerIdx = 0;
    function showBanner(idx, status, isError, sticky) {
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
        $('banner-lang').textContent = T().cats[ch.cat] + '  ·  ' + T().langs[ch.lang];
        $('banner-status').textContent = status || '';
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

    // ---------- playback ----------
    function tune(idx, opts) {
        opts = opts || {};
        idx = (idx + CHANNELS.length) % CHANNELS.length;
        if (idx !== current && !opts.isSkip) previous = current;
        current = idx;
        if (!opts.isSkip) skipsInRow = 0;
        save(STORE_CH, String(CHANNELS[idx].num));

        showBanner(idx, T().loading, false, true);
        if (listOpen) renderList();

        // Wait a moment so fast CH+ presses only load the channel you stop on.
        clearTimeout(playDelay);
        Player.stop();
        playDelay = setTimeout(function () { start(idx, false); }, opts.now ? 0 : 450);
    }

    function start(idx, isRetry) {
        var ch = CHANNELS[idx];
        var url = ch.url;
        ch.triedUrl = url;
        Player.play(ch, url, {
            onBuffering: spinner,
            onReady: function () {
                skipsInRow = 0;
                delete failed[ch.num];
                showBanner(idx, '', false, false);
                if (listOpen) renderList();
                updateMuteButton();
                if (Player.needsUnmute) toast(T().tapSound, 4000);
            },
            onError: function (reason) {
                if (window.console) console.log('Channel ' + ch.num + ' failed: ' + reason);
                // A fresher link may have arrived from the playlist refresh: try it once.
                if (!isRetry && ch.url !== ch.triedUrl) { start(idx, true); return; }
                failed[ch.num] = true;
                if (listOpen) renderList();
                skipsInRow++;
                if (skipsInRow >= CHANNELS.length) {
                    showBanner(idx, T().allDead, true, true);
                    return;
                }
                showBanner(idx, T().skip, true, true);
                playDelay = setTimeout(function () {
                    tune(current + direction, { isSkip: true, now: true });
                }, 1500);
            }
        });
    }

    function channelUp() { direction = 1; tune(current + 1); }
    function channelDown() { direction = -1; tune(current - 1); }

    function goToNumber(n) {
        for (var i = 0; i < CHANNELS.length; i++) {
            if (CHANNELS[i].num === n) { direction = 1; tune(i, { now: true }); return; }
        }
        toast(fmt(T().noChannel, n));
    }

    // ---------- number entry ----------
    var maxDigits = String(CHANNELS[CHANNELS.length - 1].num).length;
    function typeDigit(d) {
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

    // ---------- channel list with group filter ----------
    var CATS = ['all', 'fav'];
    CHANNELS.forEach(function (c) { if (CATS.indexOf(c.cat) < 0) CATS.push(c.cat); });
    var listCat = 0;          // index into CATS

    function visible() {      // CHANNELS indexes shown under the current filter
        var out = [], cat = CATS[listCat];
        for (var i = 0; i < CHANNELS.length; i++) {
            var c = CHANNELS[i];
            if (cat === 'all' || (cat === 'fav' ? isFav(c) : c.cat === cat)) out.push(i);
        }
        return out;
    }

    var ROW_H = 76, GROUP_H = 62;
    // follow: scroll so the selected row is in view (keyboard moves, opening, group change)
    function renderList(follow) {
        var body = $('list-body');
        var keepScroll = body.scrollTop;
        var idx = visible();
        var cat = CATS[listCat];
        $('list-head').innerHTML = '<span class="arrow" data-act="prev">◀</span> ' + T().cats[cat] +
            ' <span class="count">(' + idx.length + ')</span> <span class="arrow" data-act="next">▶</span>' +
            (!Player.isTizen ? '<span class="close" data-act="close">✕</span>' : '') +
            '<span class="lang-btn" data-act="lang">' + T().short[uiLang] + '</span>';
        var html = '';
        var lastCat = null;
        var selTop = 0, y = 0;
        if (!idx.length) html = '<div class="empty">' + T().favEmpty + '</div>';
        for (var n = 0; n < idx.length; n++) {
            var i = idx[n], ch = CHANNELS[i];
            if (cat === 'all' && ch.cat !== lastCat) {
                html += '<div class="group-title">' + T().cats[ch.cat] + '</div>';
                lastCat = ch.cat; y += GROUP_H;
            }
            if (i === listSel) selTop = y;
            var cls = 'row' + (i === listSel ? ' sel' : '') + (i === current ? ' playing' : '');
            var fav = isFav(ch);
            html += '<div class="' + cls + '" data-i="' + i + '">' +
                '<span class="num">' + ch.num + '</span>' +
                (ch.logo ? '<img class="logo" src="' + ch.logo + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="logo"></span>') +
                '<span class="name">' + ch.name + '</span>' +
                '<span class="lang">' + T().short[ch.lang] + '</span>' +
                (failed[ch.num] ? '<span class="bad">✕</span>' : '') +
                (Player.isTizen ? (fav ? '<span class="star on">★</span>' : '')
                                : '<span class="star' + (fav ? ' on' : '') + '" data-fav="' + i + '">' + (fav ? '★' : '☆') + '</span>') +
                '</div>';
            y += ROW_H;
        }
        body.innerHTML = '<div id="list-inner">' + html + '</div>';
        if (follow) {
            // keep the selected row in the middle of the panel
            var viewH = body.clientHeight || 800;
            body.scrollTop = Math.max(0, Math.min(selTop - viewH / 2 + ROW_H / 2, y - viewH));
        } else {
            body.scrollTop = keepScroll;
        }
        $('list-hint').textContent = Player.isTizen ? T().hintTv : (isTouch ? T().hintTap : T().hintClick);
    }

    function openList() {
        listOpen = true;
        listSel = current;
        listCat = CATS.indexOf(CHANNELS[current].cat);   // open on the playing channel's group
        $('list').classList.remove('hidden');
        hideControls();
        renderList(true);
    }
    function closeList() {
        listOpen = false;
        $('list').classList.add('hidden');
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
    function switchCat(dir) {
        listCat = (listCat + dir + CATS.length) % CATS.length;
        var idx = visible();
        if (idx.length && idx.indexOf(listSel) < 0) {
            listSel = idx.indexOf(current) >= 0 ? current : idx[0];
        }
        renderList(true);
    }

    // ---------- language switch ----------
    function applyLang() {
        document.documentElement.lang = uiLang;
        var b = document.querySelector('#controls [data-act=list]');
        if (b) b.textContent = T().list;
        if (listOpen) renderList();
        if (!$('banner').classList.contains('hidden')) showBanner(bannerIdx, $('banner-status').textContent, false, false);
    }
    function nextLang() {
        uiLang = UI_LANGS[(UI_LANGS.indexOf(uiLang) + 1) % UI_LANGS.length];
        save(STORE_LANG, uiLang);
        applyLang();
        toast(T().langSet);
    }

    // ---------- touch / mouse: on-screen buttons, swipe, tappable list ----------
    var controlsTimer = null;
    function showControls() {
        $('controls').classList.remove('hidden');
        clearTimeout(controlsTimer);
        controlsTimer = setTimeout(hideControls, 5000);
    }
    function hideControls() {
        clearTimeout(controlsTimer);
        $('controls').classList.add('hidden');
    }
    function updateMuteButton() {
        var b = document.querySelector('#controls [data-act=mute]');
        if (b) b.textContent = Player.isMuted() ? '🔇' : '🔊';
    }
    function toggleFullscreen() {
        var d = document, el = d.documentElement;
        if (d.fullscreenElement || d.webkitFullscreenElement) {
            (d.exitFullscreen || d.webkitExitFullscreen).call(d);
        } else if (el.requestFullscreen || el.webkitRequestFullscreen) {
            (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
        } else {
            var v = $('video');   // iPhone: only the video itself can go full screen
            if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
        }
    }
    if (Player.isTizen) {
        // The TV has its own volume and is always full screen.
        ['mute', 'full'].forEach(function (a) {
            var b = document.querySelector('#controls [data-act=' + a + ']');
            if (b) b.parentNode.removeChild(b);
        });
    }

    $('controls').addEventListener('click', function (e) {
        var act = e.target.getAttribute('data-act');
        if (act !== 'mute') Player.unmute();
        if (act === 'up') { channelUp(); showControls(); }
        else if (act === 'down') { channelDown(); showControls(); }
        else if (act === 'list') openList();
        else if (act === 'mute') { Player.toggleMute(); updateMuteButton(); showControls(); }
        else if (act === 'full') { toggleFullscreen(); showControls(); }
    });

    $('list-head').addEventListener('click', function (e) {
        var act = e.target.getAttribute('data-act');
        if (act === 'prev') switchCat(-1);
        else if (act === 'next') switchCat(1);
        else if (act === 'close') closeList();
        else if (act === 'lang') nextLang();
    });

    $('list-body').addEventListener('click', function (e) {
        var favIdx = e.target.getAttribute('data-fav');
        if (favIdx !== null) { toggleFav(parseInt(favIdx, 10)); return; }
        var row = e.target.closest ? e.target.closest('.row') : null;
        if (!row) return;
        var i = parseInt(row.getAttribute('data-i'), 10);
        Player.unmute();
        closeList();
        direction = 1;
        tune(i, { now: true });
    });

    // Tap the picture: show channel info and buttons. Swipe up/down: change channel.
    var tap = $('tap-layer');
    var touchY = null, touchX = null;
    tap.addEventListener('touchstart', function (e) {
        Player.unmute();
        updateMuteButton();
        touchY = e.touches[0].clientY; touchX = e.touches[0].clientX;
    }, { passive: true });
    tap.addEventListener('touchend', function (e) {
        if (touchY === null) return;
        var t = e.changedTouches[0];
        var dy = t.clientY - touchY, dx = t.clientX - touchX;
        touchY = null;
        if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx)) {
            if (dy < 0) channelUp(); else channelDown();
            e.preventDefault();   // no click after a swipe
        }
    });
    // Mouse (Chrome on a laptop): moving the mouse shows the buttons.
    if (!Player.isTizen && !isTouch) {
        document.addEventListener('mousemove', function () {
            if (!listOpen) showControls();
        });
    }
    tap.addEventListener('click', function () {
        Player.unmute();
        updateMuteButton();
        if (listOpen) { closeList(); return; }
        if ($('controls').classList.contains('hidden')) {
            showBanner(current, '', false, false);
            showControls();
        } else {
            hideControls();
        }
    });

    // ---------- back / exit ----------
    function back() {
        if (listOpen) { closeList(); return; }
        var now = Date.now();
        if (now - backPressedAt < 2000) {
            Player.stop();
            try { tizen.application.getCurrentApplication().exit(); } catch (e) {}
            return;
        }
        backPressedAt = now;
        toast(T().exitAgain);
    }

    // ---------- key handling ----------
    document.addEventListener('keydown', function (e) {
        var k = e.keyCode;
        Player.unmute();

        var digit = -1;
        if (k >= 48 && k <= 57) digit = k - 48;
        else if (k >= 96 && k <= 105) digit = k - 96;
        if (digit >= 0) { typeDigit(String(digit)); e.preventDefault(); return; }

        if (k === KEY.RED || k === KEY.KEY_L) { nextLang(); e.preventDefault(); return; }
        if (k === KEY.YELLOW || k === KEY.KEY_F) {
            toggleFav(listOpen ? listSel : current);
            if (!listOpen) showBanner(current, '', false, false);
            e.preventDefault();
            return;
        }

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
            case KEY.ENTER: case KEY.CH_LIST: openList(); break;
            case KEY.INFO: case KEY.RIGHT: case KEY.LEFT: showBanner(current, '', false, false); break;
            case KEY.PRE_CH:
                if (previous !== null) tune(previous, { now: true });
                break;
            case KEY.BACK: case KEY.ESC: case KEY.BACKSPACE: back(); break;
            default: return;
        }
        e.preventDefault();
    });

    // Pause when the app goes to the background, resume when it comes back.
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { clearTimeout(playDelay); Player.stop(); }
        else tune(current, { now: true, isSkip: true });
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
                    var f = ch.id && byId[ch.id];
                    // Only take a new link from the same server (e.g. a new token),
                    // never switch a channel to some other source.
                    if (f && f.url !== ch.url && host(f.url) === host(ch.url)) { ch.url = f.url; if (f.ua) ch.ua = f.ua; }
                });
            }).catch(function () {});
        });
    }

    // ---------- start ----------
    var startIdx = 0;
    var saved = parseInt(load(STORE_CH, ''), 10);
    CHANNELS.forEach(function (c, i) { if (c.num === saved) startIdx = i; });
    applyLang();
    refreshLinks();
    current = startIdx;
    tune(startIdx, { now: true });
    // In a browser (Chrome / phone) start with the channel list open, with logos.
    if (!Player.isTizen) openList();
})();
