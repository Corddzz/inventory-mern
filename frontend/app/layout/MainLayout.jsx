import { Outlet, useNavigate, NavLink } from "react-router";
import {
  Package,
  MonitorPc,
  House,
  FileChartLine,
  Building2,
  MonitorActivity,
  BuildingComplex,
} from "lucide-react";
import { logout } from "../services/authService";
import { authMiddleware } from "../middleware/authMiddleware";
import { useState } from "react";

// Route-level auth guard for this layout and every nested route.
// Runs in the browser only (the app is built in SPA mode).
export const clientMiddleware = [authMiddleware];

const sidebarLinks = [
  {
    icon: House,
    label: "Homepage",
    path: "/",
    strokeWidth: 1.5,
  },
  {
    icon: Package,
    label: "Inventory",
    path: "/inventory",
    strokeWidth: 1.5,
  },
  {
    icon: MonitorPc,
    label: "Computers",
    path: "/computers",
    strokeWidth: 1.5,
  },
  {
    icon: Building2,
    label: "Laboratories",
    path: "/laboratories",
    strokeWidth: 1.5,
  },
  {
    icon: FileChartLine,
    label: "Reports",
    path: "/reports",
    strokeWidth: 1.5,
  },
  {
    icon: BuildingComplex,
    label: "Laboratories",
    path: "/labs",
    strokeWidth: 1.5,
  },
];

const MainLayout = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    setLoading(true);
    setError("");

    try {
      logout();
      setLoading(false);
      setIsAuthenticated(false);
      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer-4"
        type="checkbox"
        className="drawer-toggle inline"
      />
      <div className="drawer-content">
        {/* Navbar */}
        <nav className="navbar w-full bg-base-300">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost drawer-button"
          >
            {/* Sidebar toggle icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
              className="my-1.5 inline-block size-4"
            >
              <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
              <path d="M9 4v16"></path>
              <path d="M14 10l2 2l-2 2"></path>
            </svg>
          </label>
          <div className="px-4">ComLab Inventory Management System</div>

          {/* Theme toggle */}
          <div className="ml-auto mr-4 flex items-center gap-2">
            <label className="toggle text-base-content">
              <input
                type="checkbox"
                value="night"
                className="theme-controller"
                data-set-theme
              />
              <svg
                aria-label="sun"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </g>
              </svg>
              <svg
                aria-label="moon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </g>
              </svg>
            </label>
            <button
              className="btn text-error"
              disabled={loading}
              onClick={handleLogout}
            >
              {loading ? "Logging out..." : "Logout"}
            </button>
            <div>{isAuthenticated && <p>{error.message} </p>}</div>
          </div>
        </nav>

        {/* Page content here */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
          <div className="flex h-16 w-full items-center gap-3 border-b border-base-300 px-4 is-drawer-close:justify-center is-drawer-close:px-0">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-box bg-primary/10 text-primary">
              <MonitorActivity size={18} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="min-w-0 is-drawer-close:hidden">
              <p className="truncate text-sm font-bold leading-tight">CLIMS</p>
              <p className="truncate text-xs text-base-content/55">
                IT Department
              </p>
            </div>
          </div>

          {/* Sidebar content here */}
          <aside className="h-full w-full">
            <nav aria-label="Main navigation" className="w-full px-2 py-3">
              <ul className="menu menu-md w-full gap-1 p-0">
                {sidebarLinks.map(
                  ({ path, label, icon, className, strokeWidth }) => {
                    const Icon = icon;

                    return (
                      <li key={path}>
                        <NavLink
                          to={path}
                          end={path === "/"}
                          aria-label={label}
                          className={({ isActive }) =>
                            `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                              isActive ? "menu-active" : ""
                            }`
                          }
                          data-tip={label}
                        >
                          <Icon
                            className={className}
                            strokeWidth={strokeWidth}
                            aria-hidden="true"
                          />

                          <span className="is-drawer-close:hidden">
                            {label}
                          </span>
                        </NavLink>
                      </li>
                    );
                  },
                )}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
