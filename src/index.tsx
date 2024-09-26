import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Attractor from './views/Attractor';
import Main from './views/Main';
import Games from './views/Games';
import Facts from './views/Facts';
import PhotoBooth from './views/PhotoBooth/PhotoBooth';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        Component: Attractor,
      },
      {
        path: '/main',
        Component: Main,
      },
      {
        path: '/photo-booth',
        Component: PhotoBooth,
      },
      {
        path: '/games',
        Component: Games,
      },
      {
        path: '/facts',
        Component: Facts,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
