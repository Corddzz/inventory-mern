import { useState } from "react";
import { Monitor, Plus } from "lucide-react";

const ROWS = 5;
const COLS = 6;

const computers = [
  { id: "PC-01", status: "has-specs", specs: 3, row: 0, col: 0, cpu: "Intel i5-10400", ram: "8GB DDR4", storage: "256GB SSD", os: "Windows 11", added: "Jan 2024" },
  { id: "PC-02", status: "has-specs", specs: 1, row: 0, col: 1, cpu: "Intel i3-9100", ram: "4GB DDR4", storage: "128GB SSD", os: "Windows 10", added: "Mar 2023" },
  { id: "PC-03", status: "defective", specs: 1, row: 0, col: 2, cpu: "AMD Ryzen 3", ram: "4GB DDR4", storage: "128GB HDD", os: "Windows 10", added: "Feb 2022", issue: "Display failure" },
  { id: "PC-04", status: "has-specs", specs: 2, row: 1, col: 3, cpu: "Intel i5-11400", ram: "16GB DDR4", storage: "512GB SSD", os: "Windows 11", added: "Jul 2024" },
  { id: "PC-05", status: "has-specs", specs: 4, row: 1, col: 4, cpu: "AMD Ryzen 5", ram: "16GB DDR4", storage: "1TB SSD", os: "Windows 11", added: "Sep 2024" },
];

const tabs = ["IT Office", "Computer Lab 1", "Computer Lab 2", "Computer Lab 3", "Computer Lab 4"];

function DetailRow({ label, value, valueClass = "" }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-base-300 last:border-0 gap-3">
      <span className="text-xs text-base-content/55">{label}</span>
      <span className={`text-xs font-medium text-right ${valueClass}`}>{value}</span>
    </div>
  );
}

export default function NewLab() {
  const [activeTab, setActiveTab] = useState("Computer Lab 2");
  const [selected, setSelected] = useState(null);

  const hasSpecs = computers.filter((p) => p.status === "has-specs").length;
  const defective = computers.filter((p) => p.status === "defective").length;
  const empty = ROWS * COLS - computers.length;

  return (
    <div className="space-y-4">
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-bold">Laboratories</h1>
            <p className="text-sm text-base-content/60">Blueprint view</p>
          </div>
          <button type="button" className="btn btn-primary btn-sm">
            <Plus size={16} aria-hidden="true" /> Add computer
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`btn btn-sm ${activeTab === tab ? "btn-primary" : "btn-ghost border-base-300"}`}
          >
            {tab}
          </button>
        ))}
        <button type="button" className="btn btn-sm btn-ghost border border-dashed border-base-300">
          + New lab
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Total slots</div>
          <div className="stat-value text-2xl">{ROWS * COLS}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">With specs</div>
          <div className="stat-value text-2xl text-success">{hasSpecs}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Defective</div>
          <div className="stat-value text-2xl text-error">{defective}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Empty</div>
          <div className="stat-value text-2xl text-base-content/45">{empty}</div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="card border border-base-300 bg-base-100">
          <div className="card-body p-4">
            <div className="divider my-0 text-xs text-base-content/45">Teacher&apos;s desk</div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {Array.from({ length: ROWS * COLS }, (_, i) => {
                const row = Math.floor(i / COLS);
                const col = i % COLS;
                const pc = computers.find((p) => p.row === row && p.col === col);
                if (!pc) {
                  return (
                    <div key={i} className="flex aspect-square min-h-24 flex-col items-center justify-center gap-2 rounded-box border border-dashed border-base-300 text-base-content/25">
                      <Monitor size={22} aria-hidden="true" />
                      <span className="text-[10px]">Empty</span>
                    </div>
                  );
                }
                const isDefective = pc.status === "defective";
                return (
                  <button
                    key={pc.id}
                    type="button"
                    onClick={() => setSelected(pc)}
                    className={`relative flex aspect-square min-h-24 flex-col items-center justify-center gap-1.5 rounded-box border transition ${
                      isDefective ? "border-error/40 bg-error/8 text-error hover:bg-error/12" : "border-success/40 bg-success/8 text-success hover:bg-success/12"
                    } ${selected?.id === pc.id ? "ring-2 ring-primary ring-offset-2 ring-offset-base-100" : ""}`}
                  >
                    <span className={`absolute right-2 top-2 size-2 rounded-full ${isDefective ? "bg-error" : "bg-success"}`} aria-hidden="true" />
                    <Monitor size={22} aria-hidden="true" />
                    <span className="text-xs font-bold">{pc.id}</span>
                    <span className="text-[10px] opacity-70">{pc.specs} spec{pc.specs > 1 ? "s" : ""}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="card h-fit border border-base-300 bg-base-100">
          {selected ? (
            <div className="card-body p-4 gap-4">
              <div>
                <h2 className="font-bold">{selected.id}</h2>
                <p className={`text-xs mt-0.5 ${selected.status === "defective" ? "text-error" : "text-base-content/55"}`}>
                  {selected.status === "defective" ? selected.issue : `${selected.specs} spec(s) recorded`}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-base-content/45 mb-2">Hardware</p>
                <DetailRow label="CPU" value={selected.cpu} />
                <DetailRow label="RAM" value={selected.ram} />
                <DetailRow label="Storage" value={selected.storage} />
                <DetailRow label="OS" value={selected.os} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-base-content/45 mb-2">Record</p>
                <DetailRow label="Date added" value={selected.added} />
                <DetailRow label="Status" value={selected.status === "defective" ? "Defective" : "Operational"} valueClass={selected.status === "defective" ? "text-error" : "text-success"} />
              </div>
            </div>
          ) : (
            <div className="card-body items-center py-10 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-base-200 text-base-content/30">
                <Monitor size={26} aria-hidden="true" />
              </div>
              <h2 className="mt-2 font-semibold">Select a computer</h2>
              <p className="text-sm text-base-content/55">Click a unit on the blueprint to view details.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
