// Apnu TV service worker: lets the website install as an app and open without internet hiccups.
// App files: network first (so updates show at once), cached copy when offline.
// Streams, logos and anything from other sites are never cached.
var CACHE = 'apnutv-v1';
var SHELL = ['./', 'index.html', 'css/style.css', 'js/i18n.js', 'js/channels.js', 'js/player.js', 'js/app.js',
    'icon.png', 'icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', function (e) {
    e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
    e.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
    var url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
    e.respondWith(fetch(e.request).then(function (res) {
        if (res.ok && !/\/data\//.test(url.pathname)) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
    }).catch(function () {
        return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    }));
});
