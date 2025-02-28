const workboxBuild = require('workbox-build');
// NOTE: This should be run *AFTER* all your assets are built
const buildSW = () => {
  // This will return a Promise
  workboxBuild
    .injectManifest({
      globDirectory: 'build/',
      globPatterns: [
        '**/*.{css,js,html,jpg,jpeg,png,mp4,mp3,mov,svg,woff2,json,ico}',
      ],
      maximumFileSizeToCacheInBytes: 40 * 1024 ** 2,
      swDest: 'build/sw.js',
      swSrc: "src-sw.js"
    })
    .then(({ count, size, warnings }) => {
      // Optionally, log any warnings and details.
      warnings.forEach(console.warn);
      console.log(`${count} files will be precached, totaling ${size} bytes.`);
    })
    .catch(console.error);
};
buildSW();