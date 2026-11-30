import { useState, useEffect } from "react";
import {
  createInventory,
  fetchInventory,
  fetchInventoryById,
  updateInventory,
  deleteInventory,
} from "../api/axios.js";
import { PencilIcon, Plus, Search, Trash2Icon, TriangleAlert } from "lucide-react";
import Card from "../components/Card.jsx";
import Modal from "../components/Modal.jsx";
import Field from "../components/Field.jsx";
import Badge from "../components/Badge.jsx";
import Status from "../components/Status.jsx";

const Inventory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inventoryItems, setInventoryItems] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const emptyForm = {
    inventory_name: "",
    cat_name: "",
    brand: "",
    qty: 1,
    unit: "",
    name: "",
    status: "",
    notes: "",
  };
  const [formInputs, setFormInputs] = useState(emptyForm);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setIsDeleting(false);
    setFormInputs(emptyForm);
  };

  const LOW_STOCK_THRESHOLD = 5;

  const handleEditClick = async (inventory_id) => {
    try {
      const data = await fetchInventoryById(inventory_id);
      setFormInputs(data);
      setIsEditing(true);
      openModal();
    } catch (error) {
      console.error("Error fetching item:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleDeleteClick = (item) => {
    setFormInputs(item);
    setIsDeleting(true);
    openModal();
  };

  const handleDelete = async (inventory_id) => {
    try {
      await deleteInventory(inventory_id);
      const result = await fetchInventory();
      setInventoryItems(result);
      closeModal();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await updateInventory(formInputs);
      } else {
        await createInventory(formInputs);
      }
      const result = await fetchInventory();
      setInventoryItems(result);
      closeModal();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  useEffect(() => {
    const loadInventory = async () => {
      try {
        const data = await fetchInventory();
        setInventoryItems(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      }
    };
    loadInventory();
  }, []);

  const filteredItems = inventoryItems.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [
      item.inventory_id,
      item.inventory_name,
      item.cat_name,
      item.brand,
      item.name,
      item.status,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });

  return (
    <div className="min-h-[calc(100vh-7rem)] space-y-4">
      <div className="card border border-base-300 bg-base-100">
        <div className="card-body p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-bold">General Inventory</h1>
            <p className="text-sm text-base-content/60">All items</p>
          </div>
          <button type="button" className="btn btn-primary btn-sm mt-3 sm:mt-0" onClick={openModal}>
            <Plus size={16} aria-hidden="true" />
            Add item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card
          label="Total items"
          value={inventoryItems.length}
          valueColor="text-primary"
          sub="across all categories"
        />
        <Card
          label="Available"
          value={0}
          valueColor="text-success"
          sub="in stock"
        />
        <Card
          label="Good condition"
          value={inventoryItems.filter((i) => i.status === "Good").length}
          valueColor="text-warning"
          sub="marked good"
        />
        <Card
          label="Low stock"
          value={inventoryItems.filter((i) => i.qty <= LOW_STOCK_THRESHOLD).length}
          valueColor="text-error"
          sub={`qty ≤ ${LOW_STOCK_THRESHOLD}`}
        />
      </div>

      <section className="card border border-base-300 bg-base-100">
        <div className="card-body p-4">
          <div className="flex flex-col gap-3 border-b border-base-300 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <h2 className="font-semibold">Item list</h2>
              <span className="badge badge-ghost badge-sm">{filteredItems.length} items</span>
            </div>
            <label className="input input-bordered input-sm flex items-center gap-2 w-full sm:w-64">
              <Search size={14} className="text-base-content/45" aria-hidden="true" />
              <span className="sr-only">Search items</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="grow"
                placeholder="Search items"
                aria-label="Search items"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead>
                <tr>
                  {["ID", "Name", "Category", "Brand", "Qty", "Room", "Status", "Date added", "Actions"].map(
                    (header) => (
                      <th key={header}>{header}</th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-base-content/55">
                      No items found.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item, index) => (
                    <tr key={item.inventory_id ?? index} className="hover:bg-base-200/60">
                      <td className="font-mono text-xs text-base-content/60">{item.inventory_id}</td>
                      <td className="font-medium">{item.inventory_name}</td>
                      <td><Badge category={item.cat_name} /></td>
                      <td className="text-base-content/70">{item.brand}</td>
                      <td>
                        <div className="flex items-center gap-1.5">
                          <span className={item.qty <= LOW_STOCK_THRESHOLD ? "font-semibold text-warning" : ""}>
                            {item.qty}
                          </span>
                          {item.qty <= LOW_STOCK_THRESHOLD && (
                            <TriangleAlert size={13} className="text-warning" aria-hidden="true" />
                          )}
                        </div>
                      </td>
                      <td className="text-base-content/70">{item.name}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span
                            className={`size-1.5 rounded-full ${item.status === "Good" ? "bg-success" : "bg-error"}`}
                            aria-hidden="true"
                          />
                          <Status status={item.status} />
                        </div>
                      </td>
                      <td className="font-mono text-xs text-base-content/55">{item.formatted_date}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditClick(item.inventory_id)}
                            aria-label={`Edit ${item.inventory_name}`}
                            className="btn btn-ghost btn-xs btn-square"
                          >
                            <PencilIcon size={14} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteClick(item)}
                            aria-label={`Delete ${item.inventory_name}`}
                            className="btn btn-ghost btn-xs btn-square text-error"
                          >
                            <Trash2Icon size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {isModalOpen && !isDeleting && (
        <Modal>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h2 className="text-base font-bold text-base-content">
                  {isEditing ? "Edit item" : "Add new item"}
                </h2>
                <p className="text-xs text-base-content/55 mt-0.5">
                  Fill in the required fields below
                </p>
              </div>
              <button
                className="btn btn-ghost btn-sm btn-square"
                type="button"
                onClick={closeModal}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="border-l-2 border-primary pl-3">
              <p className="text-xs font-semibold text-primary mb-3">Item details</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Item name">
                    <input
                      autoComplete="off"
                      name="inventory_name"
                      type="text"
                      className="input input-bordered input-sm w-full"
                      required
                      value={formInputs.inventory_name}
                      onChange={handleChange}
                    />
                  </Field>
                </div>
                <Field label="Category">
                  <select
                    name="cat_name"
                    className="select select-bordered select-sm w-full"
                    required
                    value={formInputs.cat_name}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select category</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Tools">Tools</option>
                    <option value="Consumables">Consumables</option>
                  </select>
                </Field>
                <Field label="Brand">
                  <input
                    name="brand"
                    autoComplete="off"
                    type="text"
                    className="input input-bordered input-sm w-full"
                    required
                    value={formInputs.brand}
                    onChange={handleChange}
                  />
                </Field>
              </div>
            </div>

            <div className="border-l-2 border-info pl-3">
              <p className="text-xs font-semibold text-info mb-3">Stock and location</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Quantity">
                  <input
                    name="qty"
                    type="number"
                    min={1}
                    className="input input-bordered input-sm w-full"
                    required
                    value={formInputs.qty}
                    onChange={handleChange}
                  />
                </Field>
                <Field label="Unit">
                  <select
                    name="unit"
                    className="select select-bordered select-sm w-full"
                    required
                    value={formInputs.unit}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select unit</option>
                    <option value="pcs">pcs</option>
                    <option value="sets">sets</option>
                    <option value="boxes">boxes</option>
                    <option value="packs">packs</option>
                    <option value="reams">reams</option>
                    <option value="roll">roll</option>
                    <option value="meter">meter</option>
                  </select>
                </Field>
                <Field label="Room">
                  <select
                    name="name"
                    className="select select-bordered select-sm w-full"
                    required
                    value={formInputs.name}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select room</option>
                    <option value="IT Office">IT Office</option>
                    <option value="Computer Lab 1">Computer Lab 1</option>
                    <option value="Computer Lab 2">Computer Lab 2</option>
                    <option value="Computer Lab 3">Computer Lab 3</option>
                  </select>
                </Field>
                <Field label="Status">
                  <select
                    name="status"
                    className="select select-bordered select-sm w-full"
                    required
                    value={formInputs.status}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select status</option>
                    <option value="Good">Good</option>
                    <option value="Defective">Defective</option>
                  </select>
                </Field>
              </div>
            </div>

            <div className="border-l-2 border-base-300 pl-3">
              <p className="text-xs font-semibold text-base-content/55 mb-3">Additional notes</p>
              <Field label="Notes">
                <textarea
                  name="notes"
                  className="textarea textarea-bordered textarea-sm w-full"
                  rows={3}
                  placeholder="Enter any additional notes"
                  value={formInputs.notes ?? ""}
                  onChange={handleChange}
                />
              </Field>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
              <button type="button" onClick={closeModal} className="btn btn-ghost btn-sm">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                {isEditing ? "Update item" : "Save item"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {isModalOpen && isDeleting && (
        <Modal>
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between">
              <div className="flex size-10 items-center justify-center rounded-box bg-error/10 text-error">
                <Trash2Icon size={18} aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="btn btn-ghost btn-sm btn-square"
              >
                ✕
              </button>
            </div>
            <div>
              <h2 className="text-base font-bold text-base-content mb-1">Delete this item?</h2>
              <p className="text-sm text-base-content/60">
                You are about to delete <span className="font-semibold text-base-content">{formInputs.inventory_name}</span>. This action cannot be undone.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={closeModal} className="btn btn-ghost btn-sm">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(formInputs.inventory_id)}
                className="btn btn-error btn-sm"
              >
                <Trash2Icon size={14} aria-hidden="true" />
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Inventory;
