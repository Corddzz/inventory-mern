import {
  Check,
  Cpu,
  MonitorActivity,
  Plus,
  SquareArrowUpRightExit,
  X,
} from "lucide-react";
import { useState } from "react";

const Labs = () => {
  const [laboratories, setLaboratories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;
  const labCards = [
    {
      id: 1,
      lab_name: "Computer Lab 1",
      location: "SHS BLDG",
      capacity: 35,
      status: "Active",
    },
    {
      id: 2,
      lab_name: "Computer Lab 2",
      location: "SHS BLDG",
      capacity: 40,
      status: "Active",
    },
    {
      id: 3,
      lab_name: "Computer Lab 3",
      location: "MAIN BLDG",
      capacity: 30,
      status: "Active",
    },
    {
      id: 4,
      lab_name: "Computer Lab 4",
      location: "MAIN BLDG",
      capacity: 35,
      status: "Inactive",
    },
    {
      id: 5,
      lab_name: "Computer Lab 5",
      location: "ICT BLDG",
      capacity: 45,
      status: "Active",
    },
    {
      id: 6,
      lab_name: "Computer Lab 6",
      location: "ICT BLDG",
      capacity: 40,
      status: "Maintenance",
    },
    {
      id: 7,
      lab_name: "Computer Lab 7",
      location: "SHS BLDG",
      capacity: 30,
      status: "Active",
    },
    {
      id: 8,
      lab_name: "Computer Lab 8",
      location: "MAIN BLDG",
      capacity: 35,
      status: "Inactive",
    },
    {
      id: 9,
      lab_name: "Computer Lab 9",
      location: "SHS BLDG",
      capacity: 35,
      status: "Active",
    },
    {
      id: 10,
      lab_name: "Computer Lab 10",
      location: "MAIN BLDG",
      capacity: 40,
      status: "Active",
    },
    {
      id: 11,
      lab_name: "Computer Lab 11",
      location: "ICT BLDG",
      capacity: 30,
      status: "Inactive",
    },
    {
      id: 12,
      lab_name: "Computer Lab 12",
      location: "SHS BLDG",
      capacity: 45,
      status: "Active",
    },
    {
      id: 13,
      lab_name: "Computer Lab 13",
      location: "MAIN BLDG",
      capacity: 35,
      status: "Maintenance",
    },
    {
      id: 14,
      lab_name: "Computer Lab 14",
      location: "ICT BLDG",
      capacity: 40,
      status: "Active",
    },
    {
      id: 15,
      lab_name: "Computer Lab 15",
      location: "SHS BLDG",
      capacity: 30,
      status: "Active",
    },
    {
      id: 16,
      lab_name: "Computer Lab 16",
      location: "MAIN BLDG",
      capacity: 50,
      status: "Inactive",
    },
    {
      id: 17,
      lab_name: "Computer Lab 17",
      location: "ICT BLDG",
      capacity: 35,
      status: "Active",
    },
    {
      id: 18,
      lab_name: "Computer Lab 18",
      location: "SHS BLDG",
      capacity: 40,
      status: "Maintenance",
    },
    {
      id: 19,
      lab_name: "Computer Lab 19",
      location: "MAIN BLDG",
      capacity: 30,
      status: "Active",
    },
    {
      id: 20,
      lab_name: "Computer Lab 20",
      location: "ICT BLDG",
      capacity: 45,
      status: "Active",
    },
    {
      id: 21,
      lab_name: "Computer Lab 21",
      location: "SHS BLDG",
      capacity: 35,
      status: "Inactive",
    },
    {
      id: 22,
      lab_name: "Computer Lab 22",
      location: "MAIN BLDG",
      capacity: 40,
      status: "Active",
    },
    {
      id: 23,
      lab_name: "Computer Lab 23",
      location: "ICT BLDG",
      capacity: 30,
      status: "Active",
    },
    {
      id: 24,
      lab_name: "Computer Lab 24",
      location: "SHS BLDG",
      capacity: 50,
      status: "Maintenance",
    },
    {
      id: 25,
      lab_name: "Computer Lab 25",
      location: "MAIN BLDG",
      capacity: 35,
      status: "Active",
    },
    {
      id: 26,
      lab_name: "Computer Lab 26",
      location: "ICT BLDG",
      capacity: 40,
      status: "Inactive",
    },
    {
      id: 27,
      lab_name: "Computer Lab 27",
      location: "SHS BLDG",
      capacity: 45,
      status: "Active",
    },
    {
      id: 28,
      lab_name: "Computer Lab 28",
      location: "MAIN BLDG",
      capacity: 30,
      status: "Active",
    },
  ];
  console.log(labCards.length);
  const totalPages = Math.ceil(labCards.length / ITEMS_PER_PAGE);
  console.log(totalPages);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  console.log(startIndex);
  const currentItems = labCards.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  console.log(currentItems);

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
            <article
              key={lab.id}
              className="card bg-primary-content border border-base-300 shadow-sm transition hover:border-primary/10 hover:shadow-md hover:cursor-pointer hover:scale-105 duration-300"
            >
              <div className="card-body">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="card-title text-lg font-bold">
                    {lab.lab_name}
                  </h3>

                  {/* STATUS BADGE */}
                  <div className="badge badge-outline border-green-400 bg-green-50 gap-2">
                    <span className="relative flex size-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                      <span className="relative inline-flex size-2 rounded-full bg-green-600" />
                    </span>
                    <span className="font-medium text-green-700">
                      {lab.status}
                    </span>
                  </div>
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

export default Labs;
