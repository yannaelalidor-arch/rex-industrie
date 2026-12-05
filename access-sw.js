"use strict";
// This worker never caches private product HTML, tokens, API responses, or the portal.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);
 if(event.request.mode!=="navigate"||url.origin!==self.location.origin||url.pathname!=="/rex-industrie/access.html")return;
 event.respondWith(fetch(event.request,{cache:"no-store"}).catch(()=>new Response("<!doctype html><html lang='fr'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Connexion requise</title><body style='font:18px system-ui;padding:24px'><h1>Connexion Internet requise</h1><p>Reconnectez-vous au réseau pour vérifier votre autorisation et accéder aux démonstrations.</p><button onclick='location.reload()'>Réessayer</button></body></html>",{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})));
});