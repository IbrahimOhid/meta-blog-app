import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./page/Home/Home.jsx";
import Blog from "./page/Blog/Blog.jsx";
import AboutUs from "./page/AboutUs/AboutUs.jsx";
import Contact from "./page/Contact/Contact.jsx";
import AddBlog from "./page/AddBlog/AddBlog.jsx";
import ManageBlog from "./page/Blog/ManageBlog.jsx";
import EditBlog from "./page/Blog/EditBlog.jsx";
import BlogDetails from "./page/Blog/BlogDetails.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/blogs",
        element: <Blog />,
      },
      {
        path: "/add-blog",
        element: <AddBlog />,
      },
      {
        path: "/manage-blog",
        element: <ManageBlog />,
      },
      {
        path: "/blogs/edit/:id",
        element: <EditBlog />,
      },
      {
        path: "/blogs/:id",
        element: <BlogDetails />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
