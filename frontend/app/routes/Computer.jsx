import { useEffect, useMemo, useState } from "react";
import { Check, Cpu, MapPin, Monitor, Plus, Search, X } from "lucide-react";
import { fetchComputers } from "../api/axios.js";

const STATUS_BADGE = {
  Working: "badge-success badge-soft",
  "Not Working": "badge-error badge-soft",
  Maintenance: "badge-warning badge-soft",
  Unassigned: "badge-ghost",
};

const statusBadgeClass = (status) => STATUS_BADGE[status] ?? "badge-ghost";

const Computer = () => {
  const tableHeaders = ["ID", "Computer", "Location", "Status"];
  const [computers, setComputers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const loadComputers = async () => {
      try {
        const data = await fetchComputers();
        if (!Array.isArray(data)) {
          throw new Error("The computers API returned an invalid response.");
        }
        setComputers(data);
      } catch (err) {
        console.error("Error fetching computers:", err);
        setError("Could not load computers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadComputers();
  }, []);

  const filteredComputers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return computers;

    return computers.filter((computer) =>
      [
        computer.computer_id,
        computer.computer_name,
        computer.location,
        computer.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [computers, search]);

  // Handle selection of a computer from the list
  const handleSelectedComputer = (computer) => {
    setSelected((current) =>
      current?.computer_id === computer.computer_id ? null : computer,
    );
  };

  const operationalCount = computers.filter(
    (computer) => computer.status === "Working",
  ).length;
  const defectiveCount = computers.filter(
    (computer) => computer.status === "Not Working",
  ).length;
  const roomCount = new Set(
    computers.map((computer) => computer.location).filter(Boolean),
  ).size;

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

          <button
            className="btn btn-primary btn-sm mt-3 sm:mt-0"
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
          <div className="stat-value text-2xl text-primary">
            {computers.length}
          </div>
          <div className="stat-desc">registered units</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Operational</div>
          <div className="stat-value text-2xl text-success">
            {operationalCount}
          </div>
          <div className="stat-desc">marked working</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Defective</div>
          <div className="stat-value text-2xl text-error">
            {defectiveCount}
          </div>
          <div className="stat-desc">not working</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Rooms</div>
          <div className="stat-value text-2xl text-base-content/45">
            {roomCount}
          </div>
          <div className="stat-desc">with computers</div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="card border border-base-300 bg-base-100">
          <div className="card-body p-4">
            <div className="flex flex-col gap-3 border-b border-base-300 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-semibold">Computer registry</h2>
                <span className="badge badge-ghost badge-sm">
                  {filteredComputers.length} units
                </span>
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

            <div className="overflow-x-auto rounded-box border border-base-300">
              <table className="table table-zebra table-sm md:table-md w-full">
                <thead className="bg-base-200/60 text-base-content/70">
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
                        colSpan={tableHeaders.length}
                        className="py-10 text-center text-base-content/55"
                      >
                        Loading computers...
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td
                        colSpan={tableHeaders.length}
                        className="py-10 text-center text-error"
                      >
                        {error}
                      </td>
                    </tr>
                  ) : filteredComputers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={tableHeaders.length}
                        className="py-10 text-center text-base-content/55"
                      >
                        No computers found.
                      </td>
                    </tr>
                  ) : (
                    filteredComputers.map((computer) => (
                      <tr
                        key={computer.computer_id}
                        className={`cursor-pointer transition-colors duration-150 hover:bg-base-300/80 ${
                          selected?.computer_id === computer.computer_id
                            ? "bg-base-200"
                            : ""
                        }`}
                        onClick={() => handleSelectedComputer(computer)}
                      >
                        <td className="whitespace-nowrap font-mono text-xs text-base-content/60">
                          {computer.computer_id}
                        </td>
                        <td className="whitespace-nowrap font-medium">
                          {computer.computer_name}
                        </td>
                        <td className="whitespace-nowrap text-base-content/70">
                          {computer.location || "Unassigned"}
                        </td>
                        <td className="whitespace-nowrap">
                          <span
                            className={`badge badge-sm ${statusBadgeClass(computer.status)}`}
                          >
                            {computer.status || "Unassigned"}
                          </span>
                        </td>
                      </tr>
                    ))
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
                  <h2 className="font-bold">{selected.computer_name}</h2>
                  <div
                    className={`badge badge-sm ${statusBadgeClass(selected.status)}`}
                  >
                    {selected.status || "Unassigned"}
                  </div>
                </div>
                <p className="mt-1 font-mono text-xs text-base-content/55">
                  #{selected.computer_id}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-base-content/55">
                  <MapPin size={12} aria-hidden="true" />
                  {selected.location || "Unassigned"}
                </p>
              </div>

              <dl className="card-body gap-3 p-4 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-base-300 pb-3">
                  <dt className="text-xs text-base-content/55">Computer ID</dt>
                  <dd className="font-medium">{selected.computer_id}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-base-300 pb-3">
                  <dt className="text-xs text-base-content/55">Computer name</dt>
                  <dd className="text-right font-medium">
                    {selected.computer_name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-base-300 pb-3">
                  <dt className="text-xs text-base-content/55">Location</dt>
                  <dd className="font-medium">
                    {selected.location || "Unassigned"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-xs text-base-content/55">Registered</dt>
                  <dd className="text-right font-medium">
                    {selected.created_at
                      ? new Date(selected.created_at).toLocaleDateString()
                      : "—"}
                  </dd>
                </div>
              </dl>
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
