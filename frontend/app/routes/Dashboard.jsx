import { Link, useLoaderData } from "react-router";
import { Building2, Monitor, Package, FileChartLine } from "lucide-react";
import { userContext } from "../context/authContext";

const quickLinks = [
  {
    to: "/inventory",
    title: "Inventory",
    description: "Track items, stock levels, and condition.",
    icon: Package,
    color: "text-primary bg-primary/10",
  },
  {
    to: "/computers",
    title: "Computers",
    description: "View computer units and hardware assignments.",
    icon: Monitor,
    color: "text-info bg-info/10",
  },
  {
    to: "/laboratories",
    title: "Laboratories",
    description: "Manage rooms and workstation layouts.",
    icon: Building2,
    color: "text-success bg-success/10",
  },
  {
    to: "/reports",
    title: "Reports",
    description: "Review audit logs and inventory activity.",
    icon: FileChartLine,
    color: "text-warning bg-warning/10",
  },
];

export const clientLoader = async ({ context }) => {
  return {
    user: context.get(userContext),
  };
};

const Dashboard = () => {
  const { user } = useLoaderData();

  return (
    <div className="space-y-6">
      <section className="card border border-base-300 bg-base-100">
        <div className="card-body p-6 sm:p-8">
          <p className="text-sm font-medium text-primary">Dashboard</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Welcome to LabTrack {user.name}
          </h1>
          <p className="mt-2 max-w-2xl text-base-content/65">
            Manage ICT inventory, computer units, and laboratory spaces from one
            place.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickLinks.map(({ to, title, description, icon, color }) => {
          const Icon = icon;
          return (
            <Link
              key={to}
              to={to}
              className="card border border-base-300 bg-base-100 transition hover:border-primary/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div className="card-body p-5">
                <div
                  className={`flex size-11 items-center justify-center rounded-box ${color}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h2 className="card-title mt-2 text-base">{title}</h2>
                <p className="text-sm text-base-content/60">{description}</p>
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
};

export default Dashboard;
