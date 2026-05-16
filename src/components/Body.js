import { createBrowserRouter } from "react-router-dom";
import Browse from "./Browse";
import Login from "./Login";
import { RouterProvider } from "react-router-dom";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/browse",
    element: <Browse />,
  },
]);

const Body = () => {
  return (
    // Render the RouterProvider with the created router
    // what does RouterProvider do? It provides the routing context to the application, allowing the defined routes to be rendered based on the current URL.
    <div>
      <RouterProvider router={appRouter} />
    </div>
  );
};
export default Body;
