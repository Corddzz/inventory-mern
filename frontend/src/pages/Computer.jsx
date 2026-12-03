import { useEffect, useState } from "react";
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
        if (!data) {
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

  // Handle selection of a computer from the list
  const handleSelectedComputer = (computer) => {
    setSelected((current) =>
      current?.computer_id === computer.computer_id ? null : computer,
    );
  };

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
          <div className="stat-value text-2xl">{computers.length}</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Operational</div>
          <div className="stat-value text-2xl text-success">3</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Defective</div>
          <div className="stat-value text-2xl text-error">1</div>
        </div>
        <div className="stat rounded-box border border-base-300 bg-base-100 px-4 py-3">
          <div className="stat-title">Rooms</div>
          <div className="stat-value text-2xl text-base-content/45">2</div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="card border border-base-300 bg-base-100">
          <div className="card-body p-4">
            <div className="flex flex-col gap-3 border-b border-base-300 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold">Computer registry</h2>
                <p className="text-xs text-base-content/55">
                  {computers.length} unit
                  {computers.length === 1 ? "" : "s"}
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

            <div className="overflow-x-auto rounded-box border border-base-300">
              <table className="table table-zebra table-sm md:table-md w-full [&>tbody>tr:nth-child(even)]:bg-base-200/70">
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
                  ) : computers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-10 text-center text-base-content/55"
                      >
                        No computers found.
                      </td>
                    </tr>
                  ) : (
                    computers.map((computer) => (
                      <tr
                        key={computer.computer_id}
                        className="cursor-pointer transition-colors duration-150 hover:bg-base-300/80"
                        onClick={() => handleSelectedComputer(computer)}
                      >
                        <td className="whitespace-nowrap">
                          {computer.computer_id}
                        </td>
                        <td className="whitespace-nowrap">
                          {computer.computer_name}
                        </td>
                        <td className="whitespace-nowrap">
                          {computer?.location}
                        </td>
                        <td className="whitespace-nowrap">{computer.status}</td>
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
                    className={`badge badge-sm ${
                      selected.status === "defective"
                        ? "badge-error badge-soft"
                        : selected.status === "operational"
                          ? "badge-success badge-soft"
                          : "badge-ghost"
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
