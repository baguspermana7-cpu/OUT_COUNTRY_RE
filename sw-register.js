// Registers the offline service worker. A new version takes over on the next page load.
if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('sw.js') })
