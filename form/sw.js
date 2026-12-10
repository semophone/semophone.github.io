/* 세모폰 전자서류 서비스워커 v5.32.0 (옛 주소) — 전자서류가 form.phonebuyphone.com 으로 이사. 이 워커는 스스로 해제돼요. */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.registration.unregister());});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.openWindow('https://form.phonebuyphone.com/?app=staff'));});
