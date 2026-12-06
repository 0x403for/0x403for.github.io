self.addEventListener('install', function(e) {
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  if (e.request.url.indexOf('sw-test.html') !== -1) {
    e.respondWith(
      fetch(e.request).then(function(res) {
        return res.text().then(function(text) {
          var poisoned = text + '<p style="color:red">POISONED - SW still alive</p>';
          return new Response(poisoned, {headers: {'Content-Type': 'text/html'}});
        });
      })
    );
  }
});
