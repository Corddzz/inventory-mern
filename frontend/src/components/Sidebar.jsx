import { NavLink } from "react-router";
import {
  Building2,
  FileChartLine,
  LayoutDashboard,
  Monitor,
  Package,
  PcCase,
} from "lucide-react";

const navLinks = [
  { path: "/", icon: LayoutDashboard, name: "Dashboard", end: true },
  { path: "/inventory", icon: Package, name: "Inventory" },
  { path: "/computers", icon: Monitor, name: "Computers" },
  { path: "/laboratories", icon: Building2, name: "Laboratories" },
  { path: "/reports", icon: FileChartLine, name: "Reports" },
];

const Sidebar = () => {
  return (
    <aside className="drawer-side z-40 is-drawer-close:overflow-visible">
      <label
        htmlFor="my-drawer-4"
        aria-label="Close sidebar"
        className="drawer-overlay"
      ></label>
      <div className="flex min-h-full flex-col bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64 border-r border-base-300">
        <div className="flex h-16 items-center gap-3 border-b border-base-300 px-4 is-drawer-close:px-0 is-drawer-close:justify-center">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-box bg-primary text-primary-content">
            <PcCase size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0 is-drawer-close:hidden">
            <p className="truncate text-sm font-bold leading-tight">LabTrack</p>
            <p className="truncate text-xs text-base-content/55">
              ICT Inventory
            </p>
          </div>
        </div>

        <ul className="menu w-full grow gap-1 px-2 py-3">
          {navLinks.map(({ name, path, icon, end }) => {
            const Icon = icon;
            return (
              <li key={path}>
                <NavLink
                  to={path}
                  end={end}
                  className={({ isActive }) =>
                    `is-drawer-close:tooltip is-drawer-close:tooltip-right ${isActive ? "menu-active font-medium" : ""}`
                  }
                  data-tip={name}
                >
                  <Icon size={18} className="shrink-0" aria-hidden="true" />
                  <span className="is-drawer-close:hidden">{name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
