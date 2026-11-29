
self.addEventListener('push', function(event) {
  let data = {
    title: 'TENSICARE',
    body: 'Anda memiliki pengingat kesehatan.'
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title || 'TENSICARE', {
      body: data.body || 'Pengingat kesehatan Anda.',
      data: { url: './' }
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow('./'));
});
