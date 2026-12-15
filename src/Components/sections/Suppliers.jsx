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
  { key: "name", label: "Name", className: "strong wrap" },
  { key: "phone", label: "Phone" },
  { key: "ownerName", label: "Owner" },
  { key: "ownerPhone", label: "Owner phone", className: "muted" },
  { key: "managerName", label: "Manager" },
  { key: "managerPhone", label: "Manager phone", className: "muted" },
  { key: "address", label: "Address", className: "wrap" },
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  address: "",
  ownerName: "",
  ownerPhone: "",
  managerName: "",
  managerPhone: "",
};

function Suppliers({ search }) {
  const { data, isPending, error, refetch } = usePharmacyQuery();
  const suppliers = data?.suppliers ?? [];
  const rows = filterBy(suppliers, search, ["name"]);

  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const insert = useInsertRecord("supplier");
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
        supplierName: form.name,
        supplierPhone: form.phone,
        supplierOwnerName: form.ownerName,
        supplierOwnerPhone: form.ownerPhone,
        supplierManagerName: form.managerName,
        supplierManagerPhone: form.managerPhone,
        supplierAddress: form.address,
      },
      { onSuccess: closePopup }
    );
  };

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "supplier", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Suppliers</h1>
          <p className="page-sub">
            {rows.length} distributors, with the owner and the manager to call.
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
            Add supplier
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
          emptyLabel="No suppliers yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add supplier"
          subtitle="The distributor the pharmacy orders stock from."
          onClose={closePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={closePopup}>
                Cancel
              </button>
              <button
                type="submit"
                form="add-supplier"
                className="btn btn-primary"
                disabled={insert.isPending}
              >
                {insert.isPending ? "Saving…" : "Add supplier"}
              </button>
            </>
          }
        >
          <form id="add-supplier" className="form-grid" onSubmit={handleSubmit}>
            <div className="field field-full">
              <label htmlFor="supplierName">Name</label>
              <input
                className="input"
                id="supplierName"
                placeholder="Ibn Sina Pharma"
                value={form.name}
                onChange={setField("name")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierPhone">Phone</label>
              <input
                className="input"
                id="supplierPhone"
                placeholder="022 345 1111"
                value={form.phone}
                onChange={setField("phone")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierAddress">Address</label>
              <input
                className="input"
                id="supplierAddress"
                placeholder="El Marg, Cairo"
                value={form.address}
                onChange={setField("address")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierOwnerName">Owner name</label>
              <input
                className="input"
                id="supplierOwnerName"
                placeholder="Ahmed Selim"
                value={form.ownerName}
                onChange={setField("ownerName")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierOwnerPhone">Owner phone</label>
              <input
                className="input"
                id="supplierOwnerPhone"
                placeholder="0100 123 4567"
                value={form.ownerPhone}
                onChange={setField("ownerPhone")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierManagerName">Manager name</label>
              <input
                className="input"
                id="supplierManagerName"
                placeholder="Karim Fouad"
                value={form.managerName}
                onChange={setField("managerName")}
              />
            </div>
            <div className="field">
              <label htmlFor="supplierManagerPhone">Manager phone</label>
              <input
                className="input"
                id="supplierManagerPhone"
                placeholder="0100 765 4321"
                value={form.managerPhone}
                onChange={setField("managerPhone")}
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

export default Suppliers;
