import { useState } from "react";
import { Printer, Search } from "lucide-react";

const mockLogs = [
  {
    id: 100,
    timestamp: "2026-03-09 07:17:52",
    action: "added",
    item: "DDR4 8GB RAM",
    itemId: 1,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 30,
    by: "System",
  },
  {
    id: 101,
    timestamp: "2026-03-09 07:18:52",
    action: "added",
    item: "Intel Core i5-12400",
    itemId: 2,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 15,
    by: "System",
  },
  {
    id: 102,
    timestamp: "2026-03-09 07:19:52",
    action: "added",
    item: "500GB SSD",
    itemId: 3,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 20,
    by: "System",
  },
  {
    id: 103,
    timestamp: "2026-03-09 07:20:52",
    action: "added",
    item: "Windows 11 Pro License",
    itemId: 4,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 30,
    by: "System",
  },
  {
    id: 104,
    timestamp: "2026-03-09 07:21:52",
    action: "added",
    item: "Network Switch 24-port",
    itemId: 5,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 2,
    by: "System",
  },
  {
    id: 105,
    timestamp: "2026-03-09 07:22:52",
    action: "added",
    item: "Cleaning Kit",
    itemId: 6,
    field: null,
    oldValue: null,
    newValue: null,
    qtyDelta: 5,
    by: "System",
  },
  {
    id: 106,
    timestamp: "2026-03-12 05:37:52",
    action: "qty_decreased",
    item: "DDR4 8GB RAM",
    itemId: 1,
    field: "qty",
    oldValue: "30",
    newValue: "29",
    qtyDelta: -1,
    by: "System",
  },
  {
    id: 107,
    timestamp: "2026-03-12 05:38:52",
    action: "qty_decreased",
    item: "Intel Core i5-12400",
    itemId: 2,
    field: "qty",
    oldValue: "15",
    newValue: "14",
    qtyDelta: -1,
    by: "System",
  },
  {
    id: 108,
    timestamp: "2026-03-12 05:39:52",
    action: "qty_decreased",
    item: "500GB SSD",
    itemId: 3,
    field: "qty",
    oldValue: "20",
    newValue: "19",
    qtyDelta: -1,
    by: "System",
  },
];

const FILTERS = ["All", "Added", "Edited", "Deleted", "Assigned", "Restored"];

const actionStyles = {
  added: { label: "Added", cls: "badge-success badge-soft" },
  edited: { label: "Edited", cls: "badge-info badge-soft" },
  deleted: { label: "Deleted", cls: "badge-error badge-soft" },
  assigned: { label: "Assigned", cls: "badge-secondary badge-soft" },
  restored: { label: "Restored", cls: "badge-accent badge-soft" },
  qty_decreased: { label: "Qty decreased", cls: "badge-warning badge-soft" },
  qty_increased: { label: "Qty increased", cls: "badge-success badge-soft" },
};

const ActionBadge = ({ action }) => {
  const config = actionStyles[action] ?? { label: action, cls: "badge-ghost" };
  return <span className={`badge badge-sm ${config.cls}`}>{config.label}</span>;
};

const ValuePill = ({ value, variant }) => {
  if (!value) return <span className="text-base-content/35">—</span>;
  const cls =
    variant === "old" ? "badge-error badge-soft" : "badge-success badge-soft";
  return <span className={`badge badge-sm font-mono ${cls}`}>{value}</span>;
};

const StatCard = ({ label, value, valueColor = "text-base-content", sub }) => (
  <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
    <div className="stat-title">{label}</div>
    <div className={`stat-value text-2xl ${valueColor}`}>{value}</div>
    <div className="stat-desc">{sub}</div>
  </div>
);

const Reports = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const totalEntries = mockLogs.length;
  const itemsAdded = mockLogs.filter((l) => l.action === "added").length;
  const itemsEdited = mockLogs.filter((l) => l.action === "edited").length;
  const itemsDeleted = mockLogs.filter((l) => l.action === "deleted").length;
  const qtyChanges = mockLogs.filter(
    (l) => l.action === "qty_decreased" || l.action === "qty_increased",
  ).length;

  const filtered = mockLogs.filter((log) => {
    const matchesFilter =
      activeFilter === "All" || log.action === activeFilter.toLowerCase();
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      log.item.toLowerCase().includes(q) ||
      log.action.toLowerCase().includes(q) ||
      String(log.id).includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-4">
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-bold">Inventory logs</h1>
            <p className="text-sm text-base-content/60">
              Audit trail of inventory changes
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm mt-3 sm:mt-0"
            onClick={() => window.print()}
          >
            <Printer size={16} aria-hidden="true" />
            Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
        <StatCard label="Total entries" value={totalEntries} valueColor="text-primary" sub="All time" />
        <StatCard label="Items added" value={itemsAdded} valueColor="text-success" sub="Add actions" />
        <StatCard label="Items edited" value={itemsEdited} valueColor="text-info" sub="Edit actions" />
        <StatCard label="Items deleted" value={itemsDeleted} valueColor="text-error" sub="Delete actions" />
        <StatCard label="Qty changes" value={qtyChanges} valueColor="text-warning" sub="Stock movement" />
      </div>

      <section className="card border border-base-300 bg-base-100">
        <div className="card-body p-4">
          <div className="flex flex-col gap-3 border-b border-base-300 pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold">Audit trail</h2>
                <span className="badge badge-ghost badge-sm">{filtered.length} entries</span>
              </div>
              <label className="input input-sm flex items-center gap-2 w-full sm:w-64">
                <Search size={14} className="text-base-content/45" aria-hidden="true" />
                <span className="sr-only">Search logs</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="grow"
                  placeholder="Search logs"
                  aria-label="Search logs"
                />
              </label>
            </div>
            <div role="tablist" aria-label="Log filters" className="tabs tabs-box w-fit max-w-full flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f}
                  className={`tab tab-sm ${activeFilter === f ? "tab-active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Item</th>
                  <th>Field</th>
                  <th>Old value</th>
                  <th>New value</th>
                  <th>Qty Δ</th>
                  <th>By</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-base-content/55">
                      No log entries found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((log) => (
                    <tr key={log.id} className="hover:bg-base-200/60">
                      <td className="font-mono text-xs text-base-content/55">{log.id}</td>
                      <td className="font-mono text-xs text-base-content/70 whitespace-nowrap">{log.timestamp}</td>
                      <td><ActionBadge action={log.action} /></td>
                      <td>
                        <div className="font-medium">{log.item}</div>
                        <div className="text-xs text-base-content/50">ID #{log.itemId}</div>
                      </td>
                      <td>
                        {log.field ? (
                          <span className="badge badge-ghost badge-sm font-mono">{log.field}</span>
                        ) : (
                          <span className="text-base-content/35">—</span>
                        )}
                      </td>
                      <td><ValuePill value={log.oldValue} variant="old" /></td>
                      <td><ValuePill value={log.newValue} variant="new" /></td>
                      <td>
                        <span className={`font-mono font-semibold ${log.qtyDelta > 0 ? "text-success" : "text-error"}`}>
                          {log.qtyDelta > 0 ? `+${log.qtyDelta}` : log.qtyDelta}
                        </span>
                      </td>
                      <td className="text-base-content/60">{log.by}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reports;
