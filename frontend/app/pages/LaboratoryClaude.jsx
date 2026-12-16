import { useEffect, useState } from "react";
import { Monitor, Plus } from "lucide-react";

import { fetchRoom } from "../api/axios";

const labs = [
  {
    id: 1,
    name: "Laboratory Room A",
    emoji: "🏠",
    count: 5,
    grid: { rows: 5, cols: 6 },
    building: "Main Building, Floor 1",
  },
  {
    id: 2,
    name: "Computer Lab 2",
    emoji: "🏠",
    count: 2,
    grid: { rows: 4, cols: 5 },
    building: "Main Building, Floor 2",
  },
];

const computers = [
  { slot: 0, id: "PC-01", status: "has-specs", specs: 3 },
  { slot: 1, id: "PC-02", status: "has-specs", specs: 1 },
  { slot: 2, id: "PC-03", status: "defective", specs: 1 },
  { slot: 9, id: "PC-04", status: "has-specs", specs: 2 },
  { slot: 10, id: "PC-05", status: "has-specs", specs: 4 },
];

const LegendDot = ({ className, label }) => (
  <div className="flex items-center gap-1.5">
    <span className={`size-2.5 rounded-full ${className}`} aria-hidden="true" />
    <span className="text-sm text-base-content/60">{label}</span>
  </div>
);

const ComputerSlot = ({ computer, onClick, isSelected }) => {
  if (!computer) {
    return (
      <div className="flex aspect-square min-h-24 flex-col items-center justify-center gap-2 rounded-box border border-dashed border-base-300 text-base-content/30">
        <Monitor size={24} aria-hidden="true" />
        <span className="text-[10px] uppercase tracking-wider">Empty</span>
      </div>
    );
  }

  const defective = computer.status === "defective";
  return (
    <button
      type="button"
      onClick={() => onClick(computer)}
      className={`relative flex aspect-square min-h-24 flex-col items-center justify-center gap-1.5 rounded-box border transition ${
        defective
          ? "border-error/40 bg-error/8 text-error hover:bg-error/12"
          : "border-success/40 bg-success/8 text-success hover:bg-success/12"
      } ${isSelected ? "ring-2 ring-primary ring-offset-2 ring-offset-base-100" : ""}`}
      aria-label={`${computer.id}, ${defective ? "defective" : "has specs"}`}
    >
      <span
        className={`absolute right-2 top-2 size-2 rounded-full ${defective ? "bg-error" : "bg-success"}`}
        aria-hidden="true"
      />
      <Monitor size={24} aria-hidden="true" />
      <span className="text-xs font-bold">{computer.id}</span>
      <span className="text-[10px] opacity-70">{computer.specs} specs</span>
    </button>
  );
};

const DetailPanel = ({ computer }) => (
  <aside className="card h-fit border border-base-300 bg-base-100 xl:w-72">
    {computer ? (
      <div className="card-body p-4 gap-3">
        <div>
          <h3 className="font-bold">{computer.id}</h3>
          <p className="text-sm text-base-content/60 capitalize">
            {computer.status.replace("-", " ")}
          </p>
        </div>
        <div className={`badge badge-sm badge-soft ${computer.status === "defective" ? "badge-error" : "badge-success"}`}>
          {computer.specs} spec(s) recorded
        </div>
      </div>
    ) : (
      <div className="card-body items-center py-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-base-200 text-base-content/30">
          <Monitor size={26} aria-hidden="true" />
        </div>
        <h3 className="mt-2 font-semibold">Select a computer</h3>
        <p className="text-sm text-base-content/55">
          Click a unit on the blueprint to view its details.
        </p>
      </div>
    )}
  </aside>
);

const LaboratoryClaude = () => {
  const [rooms, setRooms] = useState([]);
  const [activeLab, setActiveLab] = useState(labs[0]);
  const [selectedComputer, setSelectedComputer] = useState(null);

  const totalSlots = activeLab.grid.rows * activeLab.grid.cols;
  const slotMap = computers.reduce((acc, c) => {
    acc[c.slot] = c;
    return acc;
  }, {});

  useEffect(() => {
    const loadRooms = async () => {
      try {
        const data = await fetchRoom();
        setRooms(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };
    loadRooms();
  }, []);

  const tabItems = rooms.length > 0 ? rooms : labs;

  return (
    <div className="space-y-4">
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-bold">Laboratories</h1>
            <p className="text-sm text-base-content/60">
              {activeLab.name} — blueprint view
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm gap-2">
            <Plus size={16} aria-hidden="true" />
            Add computer
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {tabItems.map((lab) => (
          <button
            key={lab.id ?? lab.name}
            type="button"
            onClick={() => {
              setActiveLab(lab.grid ? lab : activeLab);
              setSelectedComputer(null);
            }}
            className={`btn btn-sm ${activeLab.id === lab.id ? "btn-primary" : "btn-ghost border-base-300"}`}
          >
            {lab.name}
            {lab.count != null && <span className="badge badge-sm">{lab.count}</span>}
          </button>
        ))}
        <button type="button" className="btn btn-sm btn-ghost border border-dashed border-base-300">
          <Plus size={14} aria-hidden="true" />
          New lab
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm">
        <LegendDot className="bg-success" label="Has specs" />
        <LegendDot className="bg-error" label="Defective" />
        <LegendDot className="bg-base-300" label="Empty slot" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="card border border-base-300 bg-base-100">
          <div className="card-body p-4">
            <div className="flex items-center gap-3 border-b border-base-300 pb-4">
              <div className="flex size-10 items-center justify-center rounded-box bg-primary/10 text-primary">
                <Monitor size={19} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-semibold">{activeLab.name}</h2>
                <p className="text-xs text-base-content/55">
                  {activeLab.grid.rows}×{activeLab.grid.cols} grid · {activeLab.building}
                </p>
              </div>
            </div>

            <div className="divider my-2 text-xs text-base-content/45">Teacher&apos;s desk</div>

            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${activeLab.grid.cols}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: totalSlots }).map((_, i) => (
                <ComputerSlot
                  key={i}
                  computer={slotMap[i] || null}
                  isSelected={selectedComputer?.slot === i}
                  onClick={setSelectedComputer}
                />
              ))}
            </div>
          </div>
        </section>

        <DetailPanel computer={selectedComputer} />
      </div>
    </div>
  );
};

export default LaboratoryClaude;
