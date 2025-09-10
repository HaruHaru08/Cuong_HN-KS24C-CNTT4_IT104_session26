// import React from 'react'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductDetail from "./page/ProductDetail";
import Product from "./page/Product";
import StudentDetail from "./page/StudentDetail";
import Student from "./page/Student";
import Login from "./page/Login";
import Account from "./page/Account";
import Home from "./page/Home";
import PrivateRoute from "./components/PrivateRoute";
import Teams from "./page/Teams";
import TeamsIndex from "./page/TeamsIndex";
import Team from "./page/Team";

export default function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Home></Home>,
    },
    {
      path: "/product",
      element: <Product></Product>,
    },
    {
      path: "/product/:ProductId",
      element: <ProductDetail></ProductDetail>,
    },
    {
      path: "student",
      element: <Student></Student>,
    },
    {
      path: "/student/:name",
      element: <StudentDetail></StudentDetail>,
    },
    {
      path: "login",
      element: <Login></Login>,
    },
    {
      path: "/account",
      element: <PrivateRoute element={<Account></Account>}></PrivateRoute>,
    },
    {
      path: "/teams",
      element: <Teams></Teams>,
      children: [
        {
          element: <TeamsIndex></TeamsIndex>,
          index: true,
        },
        {
          path: ":teamId",
          element: <Team></Team>,
        },
      ],
    },
  ]);
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  );
}
