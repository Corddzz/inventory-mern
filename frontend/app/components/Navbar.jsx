import { Menu } from "lucide-react";

const Navbar = () => {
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
    </nav>
  );
};

export default Navbar;
