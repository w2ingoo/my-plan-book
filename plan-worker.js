// Always use the current page and browser HTTP cache.
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' && event.request.method === 'GET')
    event.respondWith(fetch(event.request));
});
