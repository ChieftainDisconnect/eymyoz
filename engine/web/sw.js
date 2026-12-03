// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request)}))})