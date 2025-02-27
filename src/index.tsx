import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App';
import reportWebVitals from './reportWebVitals';
import Attractor from './views/Attractor';
import Facts from './views/Facts';
import Games from './views/Games';
import Main from './views/Main';
import PhotoBooth from './views/PhotoBooth/PhotoBooth';

const router = createBrowserRouter([
  {
    children: [
      {
        Component: Attractor,
        path: '/',
      },
      {
        Component: Main,
        path: '/main',
      },
      {
        Component: PhotoBooth,
        path: '/photo-booth',
      },
      {
        Component: Games,
        path: '/games',
      },
      {
        Component: Facts,
        path: '/facts',
      },
    ],
    element: <App />,
    path: '/',
  },
]);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js') // Adjust path if needed
      .then((registration) => {
        console.log('Service worker registered:', registration);
      })
      .catch((error) => {
        console.error('Service worker registration failed:', error);
      });
  });
}

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<RouterProvider router={router} />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
