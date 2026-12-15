import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";
import { usePharmacyQuery } from "../../hooks/usePharmacy";
import {
  useDeleteRecords,
  useInsertRecord,
} from "../../hooks/usePharmacyMutations";
import { filterBy } from "../../lib/filter";

const columns = [
  { key: "id", label: "ID", width: "64px", className: "muted" },
  { key: "name", label: "Name", className: "strong" },
  { key: "address", label: "Address" },
  { key: "phone", label: "Phone" },
  { key: "storeManager", label: "Manager" },
  { key: "otherDetails", label: "Details" },
];

const EMPTY_FORM = {
  name: "",
  address: "",
  phone: "",
  storeManager: "",
  otherDetails: "",
};

function Inventory({ search }) {
  const { data, isPending, error, refetch } = usePharmacyQuery();
  const stores = data?.stores ?? [];
  const rows = filterBy(stores, search, ["name"]);

  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const insert = useInsertRecord("store");
  const remove = useDeleteRecords();

  const setField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const toggleRow = (id) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );

  const closePopup = () => {
    setShowPopup(false);
    setForm(EMPTY_FORM);
    insert.reset();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    insert.mutate(
      {
        storeName: form.name,
        storeAddress: form.address,
        storePhone: form.phone,
        storeOtherDetails: form.otherDetails,
        storeStoreManager: form.storeManager,
      },
      { onSuccess: closePopup }
    );
  };

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "store", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Inventory</h1>
          <p className="page-sub">
            {rows.length} stores the stock is kept in, and who runs each one.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={selected.length === 0 || remove.isPending}
          >
            <FontAwesomeIcon icon={faTrash} />
            {remove.isPending
              ? "Deleting…"
              : `Delete selected${selected.length ? ` (${selected.length})` : ""}`}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowPopup(true)}
          >
            <FontAwesomeIcon icon={faPlus} />
            Add store
          </button>
        </div>
      </div>

      {remove.isError && <p className="form-error">{remove.error.message}</p>}

      <div className="card">
        <DataTable
          columns={columns}
          rows={rows}
          selectable
          selectedIds={selected}
          onToggleRow={toggleRow}
          loading={isPending}
          error={error ? error.message : null}
          onRetry={refetch}
          emptyLabel="No stores yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add store"
          subtitle="A place the pharmacy keeps stock, and the manager responsible for it."
          onClose={closePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={closePopup}>
                Cancel
              </button>
              <button
                type="submit"
                form="add-store"
                className="btn btn-primary"
                disabled={insert.isPending}
              >
                {insert.isPending ? "Saving…" : "Add store"}
              </button>
            </>
          }
        >
          <form id="add-store" className="form-grid" onSubmit={handleSubmit}>
            <div className="field field-full">
              <label htmlFor="storeName">Name</label>
              <input
                className="input"
                id="storeName"
                placeholder="Main Store"
                value={form.name}
                onChange={setField("name")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="storeAddress">Address</label>
              <input
                className="input"
                id="storeAddress"
                placeholder="El Geish Street, Tanta"
                value={form.address}
                onChange={setField("address")}
              />
            </div>
            <div className="field">
              <label htmlFor="storePhone">Phone</label>
              <input
                className="input"
                id="storePhone"
                placeholder="040 333 1234"
                value={form.phone}
                onChange={setField("phone")}
              />
            </div>
            <div className="field">
              <label htmlFor="storeStoreManager">Manager</label>
              <input
                className="input"
                id="storeStoreManager"
                placeholder="Hassan Adel"
                value={form.storeManager}
                onChange={setField("storeManager")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="storeOtherDetails">Details</label>
              <input
                className="input"
                id="storeOtherDetails"
                placeholder="Cold room for insulin and vaccines"
                value={form.otherDetails}
                onChange={setField("otherDetails")}
              />
            </div>
            {insert.isError && (
              <p className="form-error field-full">{insert.error.message}</p>
            )}
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Inventory;
