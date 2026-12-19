import {
  Check,
  Cpu,
  MonitorActivity,
  Plus,
  SquareArrowUpRightExit,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import StatusBadge from "../components/ui/StatusBadge";
import { Link } from "react-router";
import { fetchLaboratories } from "../services/laboratoryService";

const Laboratories = () => {
  const [laboratories, setLaboratories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;
  const totalPages = Math.ceil(laboratories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = laboratories.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  useEffect(() => {
    const loadLaboratory = async () => {
      try {
        const data = await fetchLaboratories();
        setLaboratories(data);
      } catch (err) {
        console.error("Error fetching laboratory:", err);
        setError(err.message);
        setLoading(false);
      } finally {
        setLoading(false);
        setCurrentPage(1);
      }
    };

    loadLaboratory();
  }, []);

  if (error) return <div>Error fetching laboratory data: {error}</div>;
  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-[calc(100vh-7rem)] space-y-2">
      <div className="card border border-base-300 bg-base-100 mb-4">
        <div className="card-body p-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-box bg-primary text-primary-content">
              <MonitorActivity strokeWidth={1.5} size={20} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Laboratories</h1>
              <p className="text-sm text-base-content/60">
                Manage your laboratories and their computers.
              </p>
            </div>
          </div>

          <button
            className="btn btn-primary btn-sm mt-3 sm:mt-0"
            onClick={() =>
              document.getElementById("new_laboratory_modal").showModal()
            }
          >
            <Plus size={16} aria-hidden="true" />
            New Laboratory
          </button>

          <dialog id="new_laboratory_modal" className="modal">
            <div className="modal-box">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex size-11 items-center justify-center rounded-box bg-primary/10 text-primary">
                  <Cpu strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-lg">Add Laboratory</h3>
              </div>

              <form method="dialog" className="validator">
                <fieldset className="fieldset mx-auto flex w-full max-w-sm flex-col gap-2">
                  <label
                    className="label self-start font-semibold"
                    htmlFor="lab_name"
                  >
                    Laboratory Name
                  </label>
                  <input
                    type="text"
                    id="lab_name"
                    className="input w-full border-2 rounded-lg font-semibold"
                    placeholder="e. g. COMPUTER LAB 1"
                    minLength={3}
                    maxLength={50}
                    required
                  />

                  <label
                    className="label self-start font-semibold"
                    htmlFor="capacity"
                  >
                    Student Capacity
                  </label>
                  <input
                    type="number"
                    id="capacity"
                    className="input w-24 border-2 rounded-lg font-semibold"
                    placeholder="e. g. 50"
                    required
                  />
                  <label
                    className="label self-start font-semibold"
                    htmlFor="capacity"
                  >
                    Location
                  </label>
                  <select
                    defaultValue="Pick a color"
                    className="select font-semibold label"
                  >
                    <option disabled={true}>Select Location</option>
                    <option>HS BUILDING</option>
                    <option>SHS BUILDING</option>
                    <option>COLLEGE BUILDING</option>
                  </select>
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

      <div className="space-y-4">
        {/* LABORATORY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-2">
          {currentItems.map((lab) => (
            <Link
              to={`/laboratories/details/${lab.laboratory_id}`}
              key={lab.laboratory_id}
            >
              <article className="card bg-primary-content border border-base-300 shadow-sm transition hover:border-primary hover:shadow-md hover:cursor-pointer hover:scale-103 hover:border duration-300">
                <div className="card-body">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="card-title text-lg font-bold">
                      {lab.laboratory_name}
                    </h3>

                    <StatusBadge status={lab.status} />
                  </div>

                  <span className="badge badge-outline badge-primary font-mono self-start">
                    {lab.location}
                  </span>
                  <div className="card-actions mt-2 flex items-end justify-between">
                    <div>
                      <span className="mr-1 font-mono text-2xl font-bold">
                        {lab.capacity}
                      </span>
                      <span className="text-base-content/70">seats</span>
                    </div>

                    <div className="text-base-content/60 font-semibold flex items-center justify-end gap-2">
                      <p>View Details</p>
                      <SquareArrowUpRightExit strokeWidth={1.5} size={18} />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="px-3">
          <p>
            Page {currentPage} of {totalPages}
          </p>
        </div>

        <div className="flex justify-center items-end">
          <div className="join">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={`join-item btn ${
                    currentPage === page ? "btn-primary" : ""
                  }`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Laboratories;
