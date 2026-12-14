import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";
import Computer from "./pages/Computer";
import Laboratory from "./pages/Laboratory";
import LaboratoryClaude from "./pages/LaboratoryClaude";
import NotFound from "./pages/NotFound";
import Labs from "./pages/Labs";
import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { authMiddleware } from "./middleware/authMiddleware";
import { userContext } from "./context/authContext";

export const dashboardLoader = async ({ context }) => {
  return {
    user: context.get(userContext),
  };
};

// REACT ROUTER (DATA MODE)
const router = createBrowserRouter([
  {
    path: "/",
    middleware: [authMiddleware],
    Component: App,
    children: [
      { index: true, Component: Dashboard, loader: dashboardLoader },
      { path: "inventory", Component: Inventory },
      { path: "computers", Component: Computer },
      { path: "laboratories", Component: Laboratory },
      { path: "reports", Component: Reports },
      { path: "labtrack", Component: LaboratoryClaude },
      { path: "labs", Component: Labs },
    ],
  },

  {
    path: "auth",
    Component: AuthLayout,
    children: [
      { path: "login", Component: Login },
      { path: "register", Component: Register },
    ],
  },

  {
    path: "*",
    Component: NotFound,
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
