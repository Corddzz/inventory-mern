import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import App from "./App";
import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";
import Computer from "./pages/Computer";
import Laboratory from "./pages/Laboratory";
import LaboratoryClaude from "./pages/LaboratoryClaude";
import NotFound from "./pages/NotFound";
import Labs from "./pages/Labs";

// REACT ROUTER (DATA MODE)
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: "inventory", Component: Inventory },
      { path: "computers", Component: Computer },
      { path: "laboratories", Component: Laboratory },
      { path: "reports", Component: Reports },
      { path: "labtrack", Component: LaboratoryClaude },
      { path: "labs", Component: Labs },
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
