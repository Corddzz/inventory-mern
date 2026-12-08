import {
  Check,
  Cpu,
  LaptopMinimal,
  MonitorActivity,
  Plus,
  SquareArrowUpRightExit,
  X,
} from "lucide-react";
import { useState } from "react";

const Labs = () => {
  const [laboratories, setLaboratories] = useState([]);
  const [loading, setLoading] = useState(true);

  const tableHeaders = ["ID", "Laboratory Name", "Capacity", "Created At"];

  return (
    <div className="min-h-[calc(100vh-7rem)] space-y-4">
      <div className="card border border-base-300 bg-base-100 mb-4">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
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
                    htmlFor="name"
                  >
                    Laboratory Name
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
                    Enter a laboratory name between 3 and 50 characters.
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

      <div className=" bg-accent p-2">
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 1</div>
            Capacity: 35
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 2</div>
            Capacity: 45
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 3</div>
            Capacity: 55
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 4</div>
            Capacity: 20
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 5</div>
            Capacity: 50
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="card bg-base-300 px-4 flex flex-row items-center shadow-lg mb-4">
          <div className="card-body">
            <div className="card-title text-xl font-bold">Computer Lab 6</div>
            Capacity: 22
          </div>
          <div className="card-actions">
            <button className="btn btn-primary">
              View
              <SquareArrowUpRightExit strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Labs;
