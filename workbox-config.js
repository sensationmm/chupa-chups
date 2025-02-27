// module.exports = {
//   globDirectory: 'build', // or 'build' if you've built your app
//   globPatterns: [
//     '**/*.{js,css,html,png,jpg,svg,woff2,json,ico}',
//     'static/js/main.*.js',
//     'static/media/*.{jpg,png,svg}'
//   ],
//   swDest: 'build/sw.js', // or 'build/sw.js'
//   clientsClaim: true,
//   skipWaiting: true,
// };

module.exports = {
	globDirectory: 'build/',
	globPatterns: [
    '**/*.{css,js,html,jpg,jpeg,png,mp4,mp3,mov,svg,woff2,json,ico}'
  ],
  maximumFileSizeToCacheInBytes: 40 * 1024 ** 2,
	swDest: 'build/sw.js',
  swSrc: "src-sw.js"
};


// https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3
// https://cdn.jsdelivr.net/npm/@mediapipe/face_detection
// https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation
// https://raw.githubusercontent.com/clementreiffers/emotion-recognition-website/main/resnet50js_ferplus/model.json
// https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task