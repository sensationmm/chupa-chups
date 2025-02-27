
importScripts('https://storage.googleapis.com/workbox-cdn/releases/3.0.0/workbox-sw.js');

console.log('this is my custom service worker');

workbox.routing.registerRoute(
  new RegExp('https://raw.githubusercontent.com/clementreiffers/emotion-recognition-website/main/resnet50js_ferplus/model.json'),
  workbox.strategies.cacheFirst()
);

workbox.precaching.precacheAndRoute(self.__WB_MANIFEST);