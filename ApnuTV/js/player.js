/*
 * Player: uses Samsung AVPlay on a Tizen TV, and an HTML5 <video>
 * (native HLS or hls.js) in an ordinary browser for testing.
 *
 * Player.play(channel, url, handlers)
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
    var video = document.getElementById('video');
    var START_TIMEOUT_MS = 15000;
    var aspect = 'fit';   // 'fit' = whole picture, 'fill' = fill the screen

    function clearTimer() {
        if (timeoutId) { clearTimeout(timeoutId); timeoutId = null; }
    }

    function stop() {
        token++;
        clearTimer();
        if (isTizen) {
            try { webapis.avplay.stop(); } catch (e) {}
            try { webapis.avplay.close(); } catch (e) {}
        } else {
            if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
            try { video.pause(); } catch (e) {}
            video.removeAttribute('src');
            try { video.load(); } catch (e) {}
        }
    }

    function guard(myToken, fn) {
        return function () {
            if (myToken !== token) return;
            fn.apply(null, arguments);
        };
    }

    function play(ch, url, h) {
        stop();
        var my = token;
        var done = false;
        var ready = guard(my, function () {
            if (done) return;
            done = true; clearTimer(); h.onBuffering(false); h.onReady();
        });
        var fail = guard(my, function (reason) {
            if (done) return;
            done = true; clearTimer(); h.onBuffering(false); h.onError(reason || 'error');
        });
        var buffering = guard(my, function (b) { h.onBuffering(b); });

        buffering(true);
        timeoutId = setTimeout(function () { fail('timeout'); }, START_TIMEOUT_MS);

        if (isTizen) playTizen(ch, url, ready, fail, buffering);
        else playBrowser(url, ready, fail, buffering);
    }

    function playTizen(ch, url, ready, fail, buffering) {
        try {
            webapis.avplay.open(url);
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
            webapis.avplay.prepareAsync(function () {
                try { webapis.avplay.play(); ready(); } catch (e) { fail('play:' + e); }
            }, function (e) { fail('prepare:' + (e && e.name)); });
        } catch (e) {
            fail('open:' + (e && e.name));
        }
    }

    var hlsLoading = null;
    function loadHlsJs(cb) {
        if (window.Hls) return cb();
        if (!hlsLoading) {
            hlsLoading = [];
            var s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
            s.onload = function () { var q = hlsLoading; hlsLoading = null; q.forEach(function (f) { f(); }); };
            s.onerror = function () { var q = hlsLoading; hlsLoading = null; q.forEach(function (f) { f(); }); };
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
                    // Browser blocks sound until the first key press: play muted.
                    video.muted = true;
                    Player.needsUnmute = true;
                    video.play().catch(function () { fail('autoplay'); });
                } else if (err && err.name !== 'AbortError') {
                    fail('play:' + err.name);
                }
            });
        }
    }

    function playBrowser(url, ready, fail, buffering) {
        video.onwaiting = function () { buffering(true); };
        video.oncanplay = function () { buffering(false); };
        // Prefer hls.js wherever MediaSource exists (newer Chrome claims native
        // HLS but fails on some streams); native HLS only for e.g. iPhone Safari.
        var nativeHls = !window.MediaSource && !!video.canPlayType('application/vnd.apple.mpegurl');
        // Stopping the previous channel fires a late "error" event on the
        // <video>; only trust it for native HLS and only for this URL.
        // With hls.js, fatal errors are reported by hls.js itself.
        video.onerror = function () {
            if (nativeHls && video.getAttribute('src') === url) fail('video-error');
        };

        if (nativeHls) {
            video.src = url;
            startVideo(ready, fail);
            return;
        }
        var myToken = token;
        loadHlsJs(function () {
            if (myToken !== token) return;
            if (!window.Hls || !Hls.isSupported()) { fail('no-hls'); return; }
            // Retry loads a few times so a short internet blip does not stop the channel.
            hls = new Hls({
                manifestLoadingTimeOut: 10000, manifestLoadingMaxRetry: 3, manifestLoadingRetryDelay: 1000,
                levelLoadingMaxRetry: 4, levelLoadingRetryDelay: 1000,
                fragLoadingMaxRetry: 6, fragLoadingRetryDelay: 1000
            });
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
                fail('hls:' + data.details);
            });
            hls.on(Hls.Events.FRAG_BUFFERED, function () { started = true; recoveries = 0; });
            hls.on(Hls.Events.MANIFEST_PARSED, function () { startVideo(ready, fail); });
            hls.loadSource(url);
            hls.attachMedia(video);
        });
    }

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

    function unmute() {
        if (Player.needsUnmute) { video.muted = false; Player.needsUnmute = false; }
    }
    function isMuted() { return !isTizen && video.muted; }
    function toggleMute() {
        if (isTizen) return;
        Player.needsUnmute = false;
        video.muted = !video.muted;
    }

    return { isTizen: isTizen, play: play, stop: stop, unmute: unmute, isMuted: isMuted, toggleMute: toggleMute, setAspect: setAspect, video: video, needsUnmute: false };
})();
