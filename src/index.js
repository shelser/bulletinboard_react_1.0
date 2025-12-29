import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { Home } from './Pages/Home';
import { Product } from './Pages/Product' 

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Layout } from './Layout/Layout';
import { ErrorPage } from './Components/ErrorPage/ErrorPage';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product/:id",
        element: <Product />,
      },
    ]
  },
  {
    path: '*',
    element: < ErrorPage/>
  }
  
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

