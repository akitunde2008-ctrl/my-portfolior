self.addEventListener('fetch', (event) => {
    // Permet de charger les pages rapidement
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});