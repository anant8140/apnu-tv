/*
 * Player: Samsung AVPlay on a Tizen TV, HTML5 <video> (hls.js or native HLS)
 * in a browser, and the YouTube player for official YouTube live channels.
 *
 * Player.play(channel, handlers)
 *   handlers.onReady()          stream started
 *   handlers.onBuffering(bool)  show/hide spinner
 *   handlers.onError(reason)    stream failed
 * Callbacks from an older play() call are ignored once a newer one starts.
 */
var Player = (function () {
    var isTizen = typeof webapis !== 'undefined' && !!webapis.avplay;
    var token = 0;
    var timeoutId = null;
    var hls = null;
    var yt = null;            // YouTube player of the current channel
    var ytBox = null;
    var video = document.getElementById('video');
    var START_TIMEOUT_MS = 15000;
    var aspect = 'fit';       // 'fit' = whole picture, 'fill' = fill the screen
    var quality = 'auto';     // 'auto' | 'saver' (up to 480p) | 'best'
    var volume = 1;
    var HLS_CONFIG = {
        // Retry loads a few times so a short internet blip does not stop the channel.
        manifestLoadingTimeOut: 10000, manifestLoadingMaxRetry: 3, manifestLoadingRetryDelay: 1000,
        levelLoadingMaxRetry: 4, levelLoadingRetryDelay: 1000,
        fragLoadingMaxRetry: 6, fragLoadingRetryDelay: 1000
    };

    function clearTimer() {
        if (timeoutId) { clearTimeout(timeoutId); timeoutId = null; }
    }

    function stopYouTube() {
        if (yt) { try { yt.destroy(); } catch (e) {} yt = null; }
        if (ytBox) { ytBox.parentNode.removeChild(ytBox); ytBox = null; }
        document.documentElement.classList.remove('yt-on');
    }

    function stop() {
        token++;
        clearTimer();
        stopYouTube();
        if (isTizen) {
            try { webapis.avplay.stop(); } catch (e) {}
            try { webapis.avplay.close(); } catch (e) {}
        } else {
            if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
            video.onplaying = video.onwaiting = video.oncanplay = video.onerror = null;
            try { video.pause(); } catch (e) {}
            video.removeAttribute('src');
            try { video.load(); } catch (e) {}
        }
        Player.level = 0;
    }

    function guard(myToken, fn) {
        return function () {
            if (myToken !== token) return;
            fn.apply(null, arguments);
        };
    }

    function streamSources(ch) {
        var sources = [];
        [ch].concat(ch.fallbacks || []).forEach(function (source) {
            // A https page cannot load http:// streams, except in the TV apps (Samsung, Android).
            if (!source.url || (!isTizen && !window.ApnuAndroid && location.protocol === 'https:' && /^http:/i.test(source.url))) return;
            if (!sources.some(function (s) { return s.url === source.url; })) sources.push(source);
        });
        return sources;
    }

    function play(ch, h) {
        var sources = ch.yt ? [ch] : streamSources(ch);
        function trySource(index, lastError) {
            stop();
            if (index >= sources.length) {
                h.onBuffering(false);
                h.onError(lastError || 'no-compatible-source');
                return;
            }

            var source = sources[index], my = token, started = false;
            // Preserve the existing single-source behaviour. For channels with
            // alternatives, a fatal playback error can move to the next source.
            var recoverable = !ch.yt && sources.length > 1;
            var ready = guard(my, function () {
                if (started) return;
                started = true;
                clearTimer();
                h.onBuffering(false);
                h.onReady();
            });
            var fail = guard(my, function (reason) {
                if (!started || recoverable) trySource(index + 1, reason || 'error');
                else { h.onBuffering(false); h.onError(reason || 'error'); }   // a playing stream died: let the app retry
            });
            var buffering = guard(my, h.onBuffering);

            buffering(true);
            timeoutId = setTimeout(function () { fail('timeout'); }, ch.yt ? 20000 : START_TIMEOUT_MS);
            if (ch.yt) playYouTube(ch, ready, fail, buffering, my);
            else if (isTizen) playTizen(source, ready, fail, buffering, my);
            else playBrowser(source.url, ready, fail, buffering);
        }
        trySource(0);
    }

    // ---------- Samsung TV ----------
    function playTizen(ch, ready, fail, buffering, my) {
        try {
            webapis.avplay.open(ch.url);
            if (ch.ua) {
                try { webapis.avplay.setStreamingProperty('USER_AGENT', ch.ua); } catch (e) {}
            }
            webapis.avplay.setDisplayRect(0, 0, 1920, 1080);
            applyTizenAspect();
            webapis.avplay.setListener({
                onbufferingstart: function () { buffering(true); },
                onbufferingcomplete: function () { buffering(false); },
                oncurrentplaytime: function () { ready(); },
                onstreamcompleted: function () { fail('ended'); },
                onerror: function (e) { fail('avplay:' + e); },
                onevent: function () {}
            });
            webapis.avplay.prepareAsync(guard(my, function () {
                try { webapis.avplay.play(); ready(); } catch (e) { fail('play:' + e); }
            }), function (e) { fail('prepare:' + (e && e.name)); });
        } catch (e) {
            fail('open:' + (e && e.name));
        }
    }

    // ---------- browser: hls.js / native HLS ----------
    var hlsLoading = null;
    function loadHls(cb) {
        if (window.Hls) return cb();
        if (!hlsLoading) {
            hlsLoading = [];
            var s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
            s.onload = s.onerror = function () { var q = hlsLoading; hlsLoading = null; q.forEach(function (f) { f(); }); };
            document.head.appendChild(s);
        }
        hlsLoading.push(cb);
    }

    function startVideo(ready, fail) {
        video.onplaying = ready;
        var p = video.play();
        if (p && p.catch) {
            p.catch(function (err) {
                if (err && err.name === 'NotAllowedError') {
                    // Browser blocks sound until the first tap or key: play muted.
                    video.muted = true;
                    Player.needsUnmute = true;
                    video.play().catch(function () { fail('autoplay'); });
                } else if (err && err.name !== 'AbortError') {
                    fail('play:' + err.name);
                }
            });
        }
    }

    function applyQuality() {
        if (!hls || !hls.levels || !hls.levels.length) return;
        var lv = hls.levels, cap = -1;
        if (quality === 'saver') {
            cap = 0;
            for (var i = 0; i < lv.length; i++) if ((lv[i].height || 0) <= 480) cap = i;
        }
        hls.autoLevelCapping = cap;
        if (quality === 'best') hls.nextLevel = lv.length - 1;
        else hls.nextLevel = -1;
    }

    function playBrowser(url, ready, fail, buffering) {
        video.onwaiting = function () { buffering(true); };
        video.oncanplay = function () { buffering(false); };
        video.volume = volume;
        // Prefer hls.js wherever MediaSource exists (Chrome claims native
        // HLS but fails on some streams); native HLS only for e.g. iPhone Safari.
        var nativeHls = !window.MediaSource && !!video.canPlayType('application/vnd.apple.mpegurl');
        // Stopping the previous channel fires a late "error" event on the
        // <video>; only trust it for native HLS and only for this URL.
        video.onerror = function () {
            if (nativeHls && video.getAttribute('src') === url) fail('video-error');
        };

        if (nativeHls) {
            video.src = url;
            startVideo(ready, fail);
            return;
        }
        var myToken = token, hlsTries = 0;
        // Native <video> playback needs no CORS header, so it can still play a stream
        // that hls.js may not read (e.g. a server that sends "*, *" or no header at all).
        var canNative = !!video.canPlayType('application/vnd.apple.mpegurl');
        function playNative() {
            nativeHls = true;
            video.src = url;
            startVideo(ready, fail);
        }
        loadHls(function gotHls() {
            if (myToken !== token) return;
            if (!window.Hls && ++hlsTries < 2) { loadHls(gotHls); return; }   // the script failed to load: try once more
            if (!window.Hls || !Hls.isSupported()) { if (canNative) playNative(); else fail('no-hls'); return; }
            hls = new Hls(HLS_CONFIG);
            var started = false, recoveries = 0, myHls = hls;
            hls.on(Hls.Events.ERROR, function (ev, data) {
                if (!data || !data.fatal || myToken !== token) return;
                // Once playing, try to recover instead of giving up.
                if (started && recoveries < 5) {
                    recoveries++;
                    buffering(true);
                    if (data.type === Hls.ErrorTypes.MEDIA_ERROR) myHls.recoverMediaError();
                    else setTimeout(function () { if (myToken === token) myHls.startLoad(); }, 1500);
                    return;
                }
                if (!started && canNative && data.type === Hls.ErrorTypes.NETWORK_ERROR) {
                    myHls.destroy(); if (hls === myHls) hls = null;
                    playNative();
                    return;
                }
                fail('hls:' + data.details);
            });
            hls.on(Hls.Events.FRAG_BUFFERED, function () { started = true; recoveries = 0; });
            hls.on(Hls.Events.MANIFEST_PARSED, function () { applyQuality(); startVideo(ready, fail); });
            hls.on(Hls.Events.LEVEL_SWITCHED, function (ev, data) {
                var l = myHls.levels[data.level];
                Player.level = l && l.height ? l.height : 0;
                if (Player.onLevel) Player.onLevel(Player.level);
            });
            hls.loadSource(url);
            hls.attachMedia(video);
        });
    }

    // ---------- YouTube live ----------
    var ytApi = null;
    function loadYouTubeApi(cb) {
        if (window.YT && YT.Player) return cb();
        if (!ytApi) {
            ytApi = [];
            var prev = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = function () {
                if (prev) try { prev(); } catch (e) {}
                var q = ytApi; ytApi = null; q.forEach(function (f) { f(); });
            };
            var s = document.createElement('script');
            s.src = 'https://www.youtube.com/iframe_api';
            s.onerror = function () { var q = ytApi; ytApi = null; q.forEach(function (f) { f(); }); };
            document.head.appendChild(s);
        }
        ytApi.push(cb);
    }

    function youTubeSrc(ch, muted) {
        var base = ch.ytVideo ? 'https://www.youtube.com/embed/' + ch.ytVideo + '?'
                              : 'https://www.youtube.com/embed/live_stream?channel=' + ch.yt + '&';
        return base + 'autoplay=1&playsinline=1&rel=0&modestbranding=1&enablejsapi=1' +
            (muted ? '&mute=1' : '') + '&origin=' + encodeURIComponent(location.origin);
    }

    function playYouTube(ch, ready, fail, buffering, myToken) {
        if (!isTizen) video.removeAttribute('src');
        document.documentElement.classList.add('yt-on');
        ytBox = document.createElement('div');
        ytBox.id = 'yt-box';
        var muted = !isTizen && navigator.userActivation && !navigator.userActivation.hasBeenActive;
        if (muted) Player.needsUnmute = true;
        ytBox.innerHTML = '<iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen ' +
            'src="' + youTubeSrc(ch, muted) + '"></iframe>';
        var tap = document.getElementById('tap-layer');
        tap.parentNode.insertBefore(ytBox, tap);
        var frame = ytBox.firstChild;
        loadYouTubeApi(function () {
            if (myToken !== token) return;
            if (!window.YT || !YT.Player) { frame.onload = function () { ready(); }; return; }
            yt = new YT.Player(frame, {
                events: {
                    onReady: function (e) {
                        try { e.target.setVolume(Math.round(volume * 100)); } catch (x) {}
                    },
                    onStateChange: function (e) {
                        if (e.data === 1) { buffering(false); ready(); }
                        else if (e.data === 3) buffering(true);
                        else if (e.data === 0) fail('yt-ended');
                    },
                    onError: function (e) { fail('yt:' + e.data); }
                }
            });
        });
    }

    // ---------- settings ----------
    function applyTizenAspect() {
        try {
            webapis.avplay.setDisplayMethod(aspect === 'fill' ? 'PLAYER_DISPLAY_MODE_FULL_SCREEN' : 'PLAYER_DISPLAY_MODE_LETTER_BOX');
        } catch (e) {}
    }
    function setAspect(a) {
        aspect = a === 'fill' ? 'fill' : 'fit';
        if (isTizen) applyTizenAspect();
        else video.classList.toggle('fill', aspect === 'fill');
    }
    function setQuality(q) { quality = q; applyQuality(); }
    function setVolume(v) {
        volume = Math.max(0, Math.min(1, v));
        if (!isTizen) video.volume = volume;
        if (yt && yt.setVolume) try { yt.setVolume(Math.round(volume * 100)); } catch (e) {}
    }
    function isYouTube() { return !!ytBox; }

    function unmute() {
        if (!Player.needsUnmute) return;
        Player.needsUnmute = false;
        video.muted = false;
        if (yt && yt.unMute) try { yt.unMute(); } catch (e) {}
    }
    function isMuted() {
        if (yt && yt.isMuted) try { return yt.isMuted(); } catch (e) {}
        return !isTizen && video.muted;
    }
    function toggleMute() {
        Player.needsUnmute = false;
        if (yt && yt.isMuted) {
            try { if (yt.isMuted()) yt.unMute(); else yt.mute(); } catch (e) {}
            return;
        }
        if (isTizen) return;
        video.muted = !video.muted;
    }

    return {
        isTizen: isTizen, play: play, stop: stop, unmute: unmute, isMuted: isMuted, toggleMute: toggleMute,
        setAspect: setAspect, setQuality: setQuality, setVolume: setVolume, isYouTube: isYouTube,
        loadHls: loadHls, hlsConfig: HLS_CONFIG, youTubeSrc: youTubeSrc, streamSources: streamSources,
        video: video, needsUnmute: false, level: 0, onLevel: null
    };
})();
