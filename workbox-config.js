module.exports = {
	globDirectory: 'build/',
	globPatterns: [
    '**/*.{css,js,html,jpg,jpeg,png,mp4,mp3,mov,svg,woff2,json,ico}',
  ],
  maximumFileSizeToCacheInBytes: 40 * 1024 ** 2,
	swDest: 'public/sw.js',
  swSrc: "src-sw.js"
};