import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "../page/main/Main";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />
  }
]);

export const Routers = () => {
  return <RouterProvider router={router} />;
};
