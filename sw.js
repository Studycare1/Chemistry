// Minimal Service Worker — network-first, no caching issues
const CACHE = 'studycare-chem-v1798046951';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  // Let browser handle requests normally — no aggressive caching
  // This avoids stale content issues
});
