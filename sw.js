// Modo sin conexión. La página se pide siempre a internet primero (así las actualizaciones se ven al momento);
// si no hay conexión, se usa la copia guardada. Iconos y manifiesto: copia guardada primero.
var V="cdc-v14";
var BASE=["./","index.html","manifest.webmanifest","img/icon-192.png","img/icon-512.png","img/maskable-512.png","img/apple-touch-icon.png","img/favicon-32.png"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(BASE); })); self.skipWaiting(); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);})); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch",function(e){
  var r=e.request; if(r.method!=="GET") return;
  var u=new URL(r.url); if(u.origin!==location.origin) return;
  var pagina=r.mode==="navigate"||/\/(index\.html)?$/.test(u.pathname)||/\.(webmanifest|js)$/.test(u.pathname);
  if(pagina){
    e.respondWith(fetch(r,{cache:"no-store"}).then(function(n){ if(n.ok){ var c=n.clone(); caches.open(V).then(function(ca){ ca.put(r,c); }); } return n; }).catch(function(){ return caches.match(r).then(function(x){ return x||caches.match("index.html"); }); }));
  } else {
    e.respondWith(caches.match(r).then(function(x){ return x||fetch(r).then(function(n){ if(n.ok){ var c=n.clone(); caches.open(V).then(function(ca){ ca.put(r,c); }); } return n; }); }));
  }
});
