// Copia local para que la app funcione sin conexión. Cambie la versión al publicar una actualización.
var V="cdc-v4";
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(["./","index.html","manifest.webmanifest","img/icon-192.png","img/icon-512.png","img/maskable-512.png","img/apple-touch-icon.png","img/favicon-32.png"]); })); self.skipWaiting(); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);})); })); self.clients.claim(); });
self.addEventListener("fetch",function(e){ if(e.request.method!=="GET") return; e.respondWith(caches.match(e.request).then(function(r){ return r||fetch(e.request).then(function(n){ if(n.ok&&new URL(e.request.url).origin===location.origin){ var c=n.clone(); caches.open(V).then(function(ca){ca.put(e.request,c);}); } return n; }); })); });
