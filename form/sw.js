/* 세모폰 전자서류 서비스워커 v5.17 — 캐시하지 않음(항상 최신 페이지). 앱 설치 + 새 서류 알림 클릭 처리만 */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){ /* 네트워크 그대로 (오프라인 저장 없음) */
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(function(){return new Response('<meta charset="utf-8"><p style="font:18px sans-serif;padding:24px">인터넷 연결을 확인해 주세요.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}});}));}
});
self.addEventListener('notificationclick',function(e){e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){
    for(var i=0;i<L.length;i++){var c=L[i];if(c.url.indexOf('/form/')>=0&&c.url.indexOf('#r=')<0&&c.url.indexOf('#tablet')<0&&'focus' in c)return c.focus();}
    return self.clients.openWindow('./?app=staff');}));});
