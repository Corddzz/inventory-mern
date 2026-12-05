import { useEffect, useState } from "react";
import { Plus, Monitor, SquareArrowUpRightEnter, Cpu } from "lucide-react";
import { fetchComputers } from "../api/axios";

const Computer = () => {
  const tableHeaders = [
    "ID",
    "COMPUTER NAME",
    "STATUS",
    "LOCATION",
    "CREATED AT",
  ];
  const [computers, setComputers] = useState([]);
  const [selectedComputer, setSelectedComputer] = useState(null);

  const handleSelectedComputer = (computer) => {
    setSelectedComputer((current) =>
      current?.computer_id === computer.computer_id ? null : computer,
    );
  };

  useEffect(() => {
    const fetchComputersData = async () => {
      try {
        const data = await fetchComputers();
        setComputers(data);
      } catch (error) {
        console.error("Error fetching computers:", error);
      }
    };

    fetchComputersData();
  }, []);

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-4 rounded-lg text-primary">
            <Monitor strokeWidth={1.5} size={24} />
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-2xl">Computer</h1>
            <p> Manage and track computer units across rooms.</p>
          </div>
        </div>

        {/* Open the modal using document.getElementById('ID').showModal() method */}
        <button
          className="btn btn-primary"
          onClick={() =>
            document.getElementById("new_computer_modal").showModal()
          }
        >
          <Plus strokeWidth={1.5} />
          New Computer
        </button>
        <dialog id="new_computer_modal" className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Add Computer</h3>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Computer Name</legend>
              <input
                type="text"
                className="input"
                placeholder="e. g. COMLAB1-PC01"
              />

              <legend className="fieldset-legend">Status</legend>
              <select defaultValue="Select Status" className="select">
                <option disabled={true}>Select Status</option>
                <option>Unassigned</option>
                <option>Working</option>
                <option>Not Working</option>
                <option>Maintenance</option>
              </select>
              <span className="label">default (Unassigned)</span>

              <legend className="fieldset-legend">Location</legend>
              <input
                type="text"
                className="input"
                placeholder="Computer Lab 1"
              />
            </fieldset>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <div className="flex items-center justify-end gap-2">
                  <button className="btn">Close</button>
                  <button className="btn btn-primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        </dialog>
      </div>

      <div className="card w-96 bg-base-100 card-md shadow-md border border-primary/20 mb-4 flex items-center justify-center">
        <div className="card-body flex-row items-center justify-between gap-4 w-full">
          <div>
            <p>Computers in Inventory</p>
            <h2 className="card-title font-bold text-2xl text-primary">
              {computers.length}
            </h2>
            <p>14 added this month</p>
          </div>
          <div className="bg-primary/20 p-4 rounded-lg flex items-center justify-center w-18 h-18 shrink-0">
            <Monitor className="text-primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0 overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {computers.map((computer) => (
                <tr
                  key={computer.computer_id}
                  className="hover:bg-base-300 cursor-pointer"
                  onClick={() => handleSelectedComputer(computer)}
                >
                  <td>{computer.computer_id}</td>
                  <td>{computer.computer_name}</td>
                  <td>{computer.status}</td>
                  <td>{computer.location}</td>
                  <td>{computer.created_at}</td>
                  <td className="flex items-center justify-end gap-2">
                    <SquareArrowUpRightEnter strokeWidth={1.5} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="card h-fit rounded-lg border border-primary/20 bg-base-200 p-4">
          <h4 className="card-title w-full justify-center text-center font-bold text-lg text-primary">
            Computer Specifications
          </h4>
          <div className="card-body">
            <div className="grid grid-cols-2 gap-4 items-center justify-center">
              {selectedComputer ? (
                <>
                  <div className="col-span-2 flex justify-center items-center gap-2">
                    <p>Computer Name: </p>
                    <h1 className="col-span-2 text-center font-bold text-xl text-primary">
                      {selectedComputer.computer_name}
                    </h1>
                  </div>

                  <div className="col-span-2 flex justify-evenly items-center gap-2">
                    <div className="flex items-center justify-center bg-primary/20 p-2 rounded-lg text-primary">
                      <Cpu size={24} aria-hidden="true" />
                    </div>
                    <p>{selectedComputer.computer_name}</p>
                  </div>

                  <div className="col-span-2 flex justify-evenly items-center gap-2">
                    <div className="flex items-center justify-center bg-primary/20 p-2 rounded-lg text-primary">
                      <Monitor size={24} aria-hidden="true" />
                    </div>
                    <p>{selectedComputer.computer_name}</p>
                  </div>

                  <div></div>
                </>
              ) : (
                <>
                  <Monitor size={24} aria-hidden="true" />
                  <p>Select a computer to view its specifications.</p>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Computer;
