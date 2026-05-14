const CACHE_NAME = "gestor-financiero-v2";

const urlsToCache = [

"/gestor-financiero/",
"/gestor-financiero/index.html",
"/gestor-financiero/styles.css",
"/gestor-financiero/app.js",
"/gestor-financiero/manifest.json"

];

// ======================
// INSTALAR
// ======================

self.addEventListener("install",event=>{

event.waitUntil(

caches.open(CACHE_NAME)
.then(cache=>{

return cache.addAll(urlsToCache);

})

);

});

// ======================
// FETCH
// ======================

self.addEventListener("fetch",event=>{

event.respondWith(

caches.match(event.request)
.then(response=>{

return response || fetch(event.request);

})

);

});