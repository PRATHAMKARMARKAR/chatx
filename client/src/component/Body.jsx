import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Landingpage from "./Main/Landingpage";
import Login from "./Login-Register/Login";
import Register from "./Login-Register/Register";
const Body = () => {
  const approuter = createBrowserRouter([
     { path: "/", element: <Landingpage/> },
     { path: "/Login", element: <Login/>},
     { path: "/Register", element: <Register/>}
  ]);
  return (
    <div>
      <RouterProvider router={approuter} />
    </div>
  );
};

export default Body;