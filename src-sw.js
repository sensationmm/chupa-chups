importScripts('https://storage.googleapis.com/workbox-cdn/releases/3.0.0/workbox-sw.js');

console.log('this is my custom service worker');

workbox.routing.registerRoute(
  new RegExp('https://raw.githubusercontent.com/clementreiffers/emotion-recognition-website/main/resnet50js_ferplus/model.json'),
  workbox.strategies.cacheFirst()
);

workbox.routing.registerRoute(
  new RegExp('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3'),
  workbox.strategies.cacheFirst()
);

workbox.routing.registerRoute(
  new RegExp('https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation'),
  workbox.strategies.cacheFirst()
);

workbox.routing.registerRoute(
  new RegExp('https://cdn.jsdelivr.net/npm/@mediapipe/face_detection'),
  workbox.strategies.cacheFirst()
);

workbox.routing.registerRoute(
  new RegExp('https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'),
  workbox.strategies.cacheFirst()
);


// workbox.routing.registerRoute(
//   new workbox.routing.NavigationRoute(
//     workbox.precaching.createHandlerBoundToURL('/')
//   )
// );

workbox.precaching.precacheAndRoute(self.__WB_MANIFEST);