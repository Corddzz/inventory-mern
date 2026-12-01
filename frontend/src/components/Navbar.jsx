import { LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate("/login");
    }
  };

  return (
    <nav className="navbar sticky top-0 z-30 w-full border-b border-base-300 bg-base-100/95 px-4 backdrop-blur">
      <div className="flex-none">
        <label
          htmlFor="my-drawer-4"
          aria-label="Toggle sidebar"
          className="btn btn-square btn-ghost btn-sm"
        >
          <Menu size={20} aria-hidden="true" />
        </label>
      </div>
      <div className="flex-1 px-1">
        <span className="text-sm font-semibold tracking-tight text-base-content/80">
          ICT Inventory
        </span>
      </div>
      <div className="flex-none gap-2">
        {user ? (
          <div className="flex items-center gap-2">
            <span className="hidden max-w-48 truncate text-sm text-base-content/60 sm:block">
              {user.email ?? "Signed in"}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm gap-2"
              onClick={handleLogout}
            >
              <LogOut size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
