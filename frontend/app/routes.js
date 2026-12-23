import { index, layout, route } from "@react-router/dev/routes";

export default [
  // Authenticated area: MainLayout renders the navbar/sidebar shell and
  // exports `clientMiddleware` (auth guard) for every child route.
  layout("./layout/MainLayout.jsx", [
    index("./routes/Dashboard.jsx"),
    route("inventory", "./routes/Inventory.jsx"),
    route("computers", "./routes/Computer.jsx"),
    route("laboratories", "./routes/Laboratories.jsx"),
    route("reports", "./routes/Reports.jsx"),
    route("mocklab", "./routes/Laboratory.jsx"),
  ]),

  // Laboratory Details Layout
  layout("./layout/LaboratoryDetailsLayout.jsx", [
    route(
      "laboratories/details/:laboratoryId",
      "./routes/LaboratoryDetails.jsx",
    ),
  ]),

  // Public area
  layout("./layout/AuthLayout.jsx", [
    route("auth/login", "./routes/Login.jsx"),
    route("auth/register", "./routes/Register.jsx"),
  ]),

  // Catch-all
  route("*", "./routes/NotFound.jsx"),
];
