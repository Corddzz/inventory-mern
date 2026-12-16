import { index, layout, route } from "@react-router/dev/routes";

export default [
  // Authenticated area: MainLayout renders the navbar/sidebar shell and
  // exports `clientMiddleware` (auth guard) for every child route.
  layout("./layout/MainLayout.jsx", [
    index("./pages/Dashboard.jsx"),
    route("inventory", "./pages/Inventory.jsx"),
    route("computers", "./pages/Computer.jsx"),
    route("laboratories", "./pages/Laboratory.jsx"),
    route("reports", "./pages/Reports.jsx"),
    route("labtrack", "./pages/LaboratoryClaude.jsx"),
    route("labs", "./pages/Labs.jsx"),
  ]),

  // Public area
  layout("./layout/AuthLayout.jsx", [
    route("auth/login", "./pages/Login.jsx"),
    route("auth/register", "./pages/Register.jsx"),
  ]),

  // Catch-all
  route("*", "./pages/NotFound.jsx"),
];
