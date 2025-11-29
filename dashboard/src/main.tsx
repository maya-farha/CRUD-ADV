import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import Auth from "./pages/Auth/Auth";
import Item from "./pages/ItemList/ItemListPage";
import Edit from "./pages/Edit/Edit";
import ShowItem from "./pages/showItem/ShowItem";
import { itemDetailsLoader } from "./pages/loder";
import Add from "./pages/Add/Add";
const routes = createBrowserRouter([
  {
    path: "/",
    element: <Auth></Auth>,
    children: [
      {
        path: "",
        element: <Item></Item>,
        loader: async () => {
          const response = await fetch(
            "https://dashboard-i552.onrender.com/api/items",
            {
              headers: {
                authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
          if (response.ok) {
            return await response.json();
          }
          throw new Response("items not found", { status: 404 });
        },
      },
      {
        path: "edit/:id",
        element: <Edit></Edit>,
      },
      {
        path: "show/:id",
        element: <ShowItem></ShowItem>,
        loader: itemDetailsLoader,
      },
      {
        path: "add",
        element: <Add></Add>,
      },
    ],
  },
  {
    path: "/register",
    element: <Register></Register>,
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes}></RouterProvider>
  </StrictMode>
);
