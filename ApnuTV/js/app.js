/*
 * Apnu TV: old-TV style live channels.
 *  CH+/CH- (or Up/Down)  next / previous channel
 *  0-9                   type a channel number
 *  OK                    open the channel list
 *  PRE-CH                previous channel watched
 *  INFO                  show the channel banner
 *  BACK                  close list / press twice to exit
 * A channel that does not play is skipped automatically.
 */
(function () {
    var KEY = {
        UP: 38, DOWN: 40, LEFT: 37, RIGHT: 39, ENTER: 13,
        PAGE_UP: 33, PAGE_DOWN: 34, ESC: 27, BACKSPACE: 8,
        CH_UP: 427, CH_DOWN: 428, BACK: 10009, INFO: 457,
        CH_LIST: 10073, PRE_CH: 10190
    };
    var STORAGE_KEY = 'apnutv.lastChannel';
    var PLAYLISTS = [
        'https://iptv-org.github.io/iptv/languages/guj.m3u',
        'https://iptv-org.github.io/iptv/languages/hin.m3u'
    ];

    var $ = function (id) { return document.getElementById(id); };
    var stage = $('stage');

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

    if (!Player.isTizen) document.body.className = 'browser';

    // ---------- layout: scale the 1920x1080 stage to the screen ----------
    function fit() {
        var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
        stage.style.transform = 'scale(' + s + ')';
    }
    window.addEventListener('resize', fit);
    fit();

    // ---------- remote keys on the TV ----------
    if (Player.isTizen && window.tizen && tizen.tvinputdevice) {
        ['ChannelUp', 'ChannelDown', 'Info', 'ChannelList', 'PreviousChannel',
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
    function showBanner(idx, status, isError, sticky) {
        var ch = CHANNELS[idx];
        $('banner-num').textContent = ch.num;
        $('banner-name').textContent = ch.name;
        $('banner-lang').textContent = ch.cat + '  ·  ' + ch.lang;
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
        try { localStorage.setItem(STORAGE_KEY, String(CHANNELS[idx].num)); } catch (e) {}

        showBanner(idx, 'લોડ થાય છે…', false, true);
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
            },
            onError: function (reason) {
                if (window.console) console.log('Channel ' + ch.num + ' failed: ' + reason);
                // A fresher link may have arrived from the playlist refresh: try it once.
                if (!isRetry && ch.url !== ch.triedUrl) { start(idx, true); return; }
                failed[ch.num] = true;
                if (listOpen) renderList();
                skipsInRow++;
                if (skipsInRow >= CHANNELS.length) {
                    showBanner(idx, 'કોઈ channel ચાલતી નથી. Internet તપાસો.', true, true);
                    return;
                }
                showBanner(idx, 'આ channel અત્યારે ચાલતી નથી, આગળ જાઉં છું…', true, true);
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
        toast('ચેનલ ' + n + ' નથી');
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

    // ---------- channel list with category filter ----------
    var ALL = 'બધી ચેનલ';
    var CATS = [ALL];
    CHANNELS.forEach(function (c) { if (CATS.indexOf(c.cat) < 0) CATS.push(c.cat); });
    var listCat = 0;          // index into CATS

    function visible() {      // CHANNELS indexes shown under the current filter
        var out = [];
        for (var i = 0; i < CHANNELS.length; i++) {
            if (listCat === 0 || CHANNELS[i].cat === CATS[listCat]) out.push(i);
        }
        return out;
    }

    var ROW_H = 76, GROUP_H = 62;
    function renderList() {
        var body = $('list-body');
        var idx = visible();
        $('list-head').innerHTML = '<span class="arrow">◀</span> ' + CATS[listCat] +
            ' <span class="count">(' + idx.length + ')</span> <span class="arrow">▶</span>';
        var html = '';
        var lastCat = null;
        var selTop = 0, y = 0;
        for (var n = 0; n < idx.length; n++) {
            var i = idx[n], ch = CHANNELS[i];
            if (listCat === 0 && ch.cat !== lastCat) {
                html += '<div class="group-title">' + ch.cat + '</div>';
                lastCat = ch.cat; y += GROUP_H;
            }
            if (i === listSel) selTop = y;
            var cls = 'row' + (i === listSel ? ' sel' : '') + (i === current ? ' playing' : '');
            html += '<div class="' + cls + '">' +
                '<span class="num">' + ch.num + '</span>' +
                (ch.logo ? '<img class="logo" src="' + ch.logo + '" onerror="this.style.visibility=\'hidden\'">' : '<span class="logo"></span>') +
                '<span class="name">' + ch.name + '</span>' +
                '<span class="lang">' + (ch.lang === 'ગુજરાતી' ? 'ગુ' : 'हि') + '</span>' +
                (failed[ch.num] ? '<span class="bad">✕</span>' : '') +
                '</div>';
            y += ROW_H;
        }
        body.innerHTML = '<div id="list-inner">' + html + '</div>';
        // keep the selected row in the middle of the panel
        var viewH = body.clientHeight || 800;
        var offset = Math.max(0, Math.min(selTop - viewH / 2 + ROW_H / 2, y - viewH));
        $('list-inner').style.transform = 'translateY(' + (-offset) + 'px)';
    }

    function openList() {
        listOpen = true;
        listSel = current;
        listCat = CATS.indexOf(CHANNELS[current].cat);   // open on the playing channel's group
        $('list').classList.remove('hidden');
        renderList();
    }
    function closeList() {
        listOpen = false;
        $('list').classList.add('hidden');
    }
    function moveSel(delta) {
        var idx = visible();
        var pos = idx.indexOf(listSel);
        if (pos < 0) pos = 0;
        if (Math.abs(delta) === 1) pos = (pos + delta + idx.length) % idx.length;
        else pos = Math.max(0, Math.min(idx.length - 1, pos + delta));
        listSel = idx[pos];
        renderList();
    }
    function switchCat(dir) {
        listCat = (listCat + dir + CATS.length) % CATS.length;
        var idx = visible();
        if (idx.indexOf(listSel) < 0) {
            listSel = idx.indexOf(current) >= 0 ? current : idx[0];
        }
        renderList();
    }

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
        toast('ફરી BACK દબાવો તો app બંધ થશે');
    }

    // ---------- key handling ----------
    document.addEventListener('keydown', function (e) {
        var k = e.keyCode;
        Player.unmute();

        var digit = -1;
        if (k >= 48 && k <= 57) digit = k - 48;
        else if (k >= 96 && k <= 105) digit = k - 96;
        if (digit >= 0) { typeDigit(String(digit)); e.preventDefault(); return; }

        if (listOpen) {
            switch (k) {
                case KEY.UP: moveSel(-1); break;
                case KEY.DOWN: moveSel(1); break;
                case KEY.CH_UP: case KEY.PAGE_UP: moveSel(-8); break;
                case KEY.CH_DOWN: case KEY.PAGE_DOWN: moveSel(8); break;
                case KEY.LEFT: switchCat(-1); break;
                case KEY.RIGHT: switchCat(1); break;
                case KEY.ENTER: closeList(); direction = 1; tune(listSel, { now: true }); break;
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
                    } else if (l.indexOf('#EXTVLCOPT:http-user-agent=') === 0) {
                        ua = l.split('=').slice(1).join('=');
                    } else if (l && l[0] !== '#' && id) {
                        if (!byId[id]) byId[id] = { url: l, ua: ua };
                        id = null;
                    }
                }
                CHANNELS.forEach(function (ch) {
                    var f = ch.id && byId[ch.id];
                    if (f && f.url !== ch.url) { ch.url = f.url; if (f.ua) ch.ua = f.ua; }
                });
            }).catch(function () {});
        });
    }

    // ---------- start ----------
    var startIdx = 0;
    try {
        var saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
        CHANNELS.forEach(function (c, i) { if (c.num === saved) startIdx = i; });
    } catch (e) {}
    refreshLinks();
    current = startIdx;
    tune(startIdx, { now: true });
})();
