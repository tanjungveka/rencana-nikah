/* Rencana Nikah - service worker. Naikkan nomor VERSI setiap kali Anda mengganti berkas aplikasi. */
const VERSI='1.1.0',CACHE='rencana-nikah-'+VERSI;
const INTI=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','fonts/raleway-latin.woff2','fonts/nunitosans-latin.woff2','xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(INTI)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rencana-nikah-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* buka dari cache dulu (cepat dan offline), perbarui diam-diam di latar belakang */
    e.respondWith(caches.match('index.html').then(h=>{
      const n=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp))}return res}).catch(()=>null);
      return h||n.then(res=>res||new Response('Tidak ada koneksi dan aplikasi belum tersimpan di perangkat ini.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}}));
    }));
    return;
  }
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
});
