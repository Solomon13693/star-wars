import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { PageNotFound } from "./components";
import { AppLayout } from "./layout";
import { AppRoutes } from "./routes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: AppRoutes,
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

const App = () => {
  return (
    <>

      <RouterProvider router={router} />
      <Toaster position="top-center" reverseOrder={false} />

    </>
  );
};

export default App;