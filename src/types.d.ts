declare module '*.eot';
declare module '*.ttf';
declare module '*.woff';
declare module '*.woff2';

declare module '*.mp4' {
  const src: string;
  export default src;
}

declare module 'ramda';

declare module 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3';