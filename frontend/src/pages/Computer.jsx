import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Cpu,
  HardDrive,
  MapPin,
  MemoryStick,
  Monitor,
  Plus,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { fetchComputer } from "../api/axios.js";

const normalizeComputer = (computer, index) => {
  const asText = (value, fallback = "Not specified") => {
    if (value === null || value === undefined || value === "") return fallback;
    if (typeof value === "object") return fallback;
    return String(value);
  };

  const idValue =
    computer.computer_id ??
    computer.id ??
    computer.pc_id ??
    computer.asset_tag ??
    `PC-${String(index + 1).padStart(2, "0")}`;

  const nameValue =
    computer.computer_name ??
    computer.name ??
    computer.hostname ??
    computer.label ??
    `Computer ${index + 1}`;

  const statusRaw = String(computer.status ?? computer.condition ?? "Unknown");
  const status = /defect|broken|repair/i.test(statusRaw)
    ? "defective"
    : /good|operational|active|working/i.test(statusRaw)
      ? "operational"
      : "unknown";

  return {
    id: asText(idValue, `PC-${String(index + 1).padStart(2, "0")}`),
    name: asText(nameValue, `Computer ${index + 1}`),
    room: asText(
      computer.room ?? computer.room_name ?? computer.location ?? computer.lab,
      "Unassigned",
    ),
    cpu: asText(computer.cpu ?? computer.processor),
    ram: asText(computer.ram ?? computer.memory),
    storage: asText(computer.storage ?? computer.hdd ?? computer.ssd),
    status,
    statusLabel:
      status === "defective"
        ? "Defective"
        : status === "operational"
          ? "Operational"
          : statusRaw,
  };
};

const Computer = () => {
  const [computers, setComputers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const tableHeaders = ["ID", "Computer", "Location", "Status"];

  useEffect(() => {
    const loadComputers = async () => {
      try {
        const data = await fetchComputer();
        console.table("Fetched computers:", data);
        if (!Array.isArray(data)) {
          throw new Error("The computers API returned an invalid response.");
        }
        setComputers(data.map(normalizeComputer));
      } catch (err) {
        console.error("Error fetching computers:", err);
        setError("Could not load computers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadComputers();
  }, []);

  // Handle selection of a computer from the list
  const handleSelectedComputer = (computer) => {
    setSelected((current) => (current?.id === computer.id ? null : computer));
  };

  const filteredComputers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return computers;
    return computers.filter((computer) =>
      [
        computer.id,
        computer.name,
        computer.room,
        computer.cpu,
        computer.ram,
        computer.storage,
        computer.statusLabel,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [computers, search]);

  const stats = useMemo(() => {
    const operational = computers.filter(
      (c) => c.status === "operational",
    ).length;
    const defective = computers.filter((c) => c.status === "defective").length;
    const rooms = new Set(computers.map((c) => c.room).filter(Boolean)).size;
    return { total: computers.length, operational, defective, rooms };
  }, [computers]);

  return (
    <div className="min-h-[calc(100vh-7rem)] space-y-4">
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-box bg-primary text-primary-content">
              <Monitor size={20} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Computers</h1>
              <p className="text-sm text-base-content/60">
                Computer units and hardware assignments
              </p>
            </div>
          </div>

          {/* Add Computer Button */}
          {/* Open the modal using document.getElementById('ID').showModal() method */}
          <button
            className="btn bg-primary text-primary-content rounded-lg"
            onClick={() =>
              document.getElementById("new_computer_modal").showModal()
            }
          >
            <Plus size={16} aria-hidden="true" />
            New Computer
          </button>
          <dialog id="new_computer_modal" className="modal">
            <div className="modal-box">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex size-11 items-center justify-center rounded-box bg-primary/10 text-primary">
                  <Cpu strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-lg">Add Computer</h3>
              </div>

              <form method="dialog" className="validator">
                <fieldset className="fieldset mx-auto flex w-full max-w-sm flex-col gap-2">
                  <label
                    className="label self-start font-semibold"
                    htmlFor="name"
                  >
                    Computer Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="input validator w-full border-2 rounded-lg"
                    placeholder="e. g. LAB01-PC01"
                    minLength={3}
                    maxLength={50}
                    required
                  />
                  <p className="validator-hint">
                    Enter a computer name between 3 and 50 characters.
                  </p>
                </fieldset>
                <div className="modal-action">
                  <button
                    className="btn btn-ghost mr-2 rounded-lg"
                    formNoValidate
                  >
                    <X strokeWidth={1.5} />
                    Close
                  </button>
                  <button
                    className="btn bg-primary text-primary-content rounded-lg"
                    type="submit"
                  >
                    <Check strokeWidth={1.5} />
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          </dialog>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Total computers</div>
          <div className="stat-value text-2xl">{stats.total}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Operational</div>
          <div className="stat-value text-2xl text-success">
            {stats.operational}
          </div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Defective</div>
          <div className="stat-value text-2xl text-error">
            {stats.defective}
          </div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Rooms</div>
          <div className="stat-value text-2xl text-base-content/45">
            {stats.rooms}
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="card border border-base-300 bg-base-100">
          <div className="card-body p-4">
            <div className="flex flex-col gap-3 border-b border-base-300 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold">Computer registry</h2>
                <p className="text-xs text-base-content/55">
                  {filteredComputers.length} unit
                  {filteredComputers.length === 1 ? "" : "s"}
                </p>
              </div>
              <label className="input input-sm flex items-center gap-2 w-full sm:w-64">
                <Search
                  size={14}
                  className="text-base-content/45"
                  aria-hidden="true"
                />
                <span className="sr-only">Search computers</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="grow"
                  placeholder="Search computers"
                  aria-label="Search computers"
                />
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    {tableHeaders.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-10 text-center text-base-content/55"
                      >
                        Loading computers…
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-error">
                        {error}
                      </td>
                    </tr>
                  ) : filteredComputers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-10 text-center text-base-content/55"
                      >
                        No computers found.
                      </td>
                    </tr>
                  ) : (
                    filteredComputers.map((computer) => {
                      const defective = computer.status === "defective";
                      const isSelected = selected?.id === computer.id;
                      return (
                        <tr
                          key={computer.id}
                          tabIndex={0}
                          className={`cursor-pointer transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                            isSelected ? "bg-primary/20" : ""
                          }`}
                          aria-selected={isSelected}
                          onClick={() => handleSelectedComputer(computer)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelectedComputer(computer);
                            }
                          }}
                        >
                          <th
                            scope="row"
                            className="font-mono text-xs font-normal text-base-content/60"
                          >
                            {computer.id}
                          </th>
                          <td>
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex size-9 items-center justify-center rounded-box ${
                                  defective
                                    ? "bg-error/10 text-error"
                                    : "bg-success/10 text-success"
                                }`}
                              >
                                {defective ? (
                                  <Wrench size={16} aria-hidden="true" />
                                ) : (
                                  <Monitor size={16} aria-hidden="true" />
                                )}
                              </div>
                              <div>
                                <div className="font-medium">
                                  {computer.name}
                                </div>
                                <div className="text-xs text-base-content/55">
                                  {computer.cpu}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="text-base-content/70">
                            {computer.room}
                          </td>
                          <td>
                            <div
                              className={`badge badge-sm ${
                                defective
                                  ? "badge-error badge-soft"
                                  : "badge-success badge-soft"
                              }`}
                            >
                              {computer.statusLabel}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside className="card h-fit border border-base-300 bg-base-100">
          {selected ? (
            <>
              <div className="border-b border-base-300 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-bold">{selected.name}</h2>
                  <div
                    className={`badge badge-sm ${
                      selected.status === "defective"
                        ? "badge-error badge-soft"
                        : "badge-success badge-soft"
                    }`}
                  >
                    {selected.statusLabel}
                  </div>
                </div>
                <p className="mt-1 text-xs text-base-content/55">
                  {selected.id}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-base-content/55">
                  <MapPin size={12} aria-hidden="true" />
                  {selected.room}
                </p>
              </div>

              <div className="card-body p-4">
                <div className="flex items-center gap-3 border-b border-base-300 pb-3">
                  <Cpu size={18} className="text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-base-content/55">Processor</p>
                    <p className="text-sm font-medium">{selected.cpu}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-b border-base-300 pb-3">
                  <MemoryStick
                    size={18}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-base-content/55">Memory</p>
                    <p className="text-sm font-medium">{selected.ram}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <HardDrive
                    size={18}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-base-content/55">Storage</p>
                    <p className="text-sm font-medium">{selected.storage}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="card-body items-center py-10 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-base-200 text-base-content/30">
                <Monitor size={26} aria-hidden="true" />
              </div>
              <h2 className="mt-2 font-semibold">Select a computer</h2>
              <p className="text-sm text-base-content/55">
                Choose a unit from the registry to view its details.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default Computer;
