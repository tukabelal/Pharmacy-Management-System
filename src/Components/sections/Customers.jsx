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
  { key: "gender", label: "Gender" },
  { key: "phone", label: "Phone" },
  { key: "address", label: "Address", className: "wrap" },
  { key: "startDate", label: "Customer since", className: "muted" },
  { key: "birthDate", label: "Date of birth", className: "muted" },
  { key: "otherDetails", label: "Notes", className: "wrap" },
];

const EMPTY_FORM = {
  name: "",
  gender: "",
  phone: "",
  address: "",
  startDate: "",
  birthDate: "",
  otherDetails: "",
};

function Customers({ search }) {
  const { data, isPending, error, refetch } = usePharmacyQuery();
  const customers = data?.customers ?? [];
  const rows = filterBy(customers, search, ["name"]);

  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const insert = useInsertRecord("customer");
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
        customerName: form.name,
        customerGender: form.gender,
        customerPhone: form.phone,
        customerAddress: form.address,
        customerStartDate: form.startDate,
        customerBirthDate: form.birthDate,
        customerOtherDetails: form.otherDetails,
      },
      { onSuccess: closePopup }
    );
  };

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "customer", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-sub">
            {rows.length} people on file, with the notes the pharmacist needs
            before dispensing.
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
            Add customer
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
          emptyLabel="No customers yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add customer"
          subtitle="Who they are, how to reach them, and anything to know before dispensing."
          onClose={closePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={closePopup}>
                Cancel
              </button>
              <button
                type="submit"
                form="add-customer"
                className="btn btn-primary"
                disabled={insert.isPending}
              >
                {insert.isPending ? "Saving…" : "Add customer"}
              </button>
            </>
          }
        >
          <form id="add-customer" className="form-grid" onSubmit={handleSubmit}>
            <div className="field field-full">
              <label htmlFor="customerName">Name</label>
              <input
                className="input"
                id="customerName"
                placeholder="Sara Mahmoud"
                value={form.name}
                onChange={setField("name")}
              />
            </div>
            <div className="field">
              <label htmlFor="customerGender">Gender</label>
              <select
                className="select"
                id="customerGender"
                value={form.gender}
                onChange={setField("gender")}
              >
                <option hidden value="">
                  Select gender
                </option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="customerPhone">Phone</label>
              <input
                className="input"
                id="customerPhone"
                placeholder="0100 111 2233"
                value={form.phone}
                onChange={setField("phone")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="customerAddress">Address</label>
              <input
                className="input"
                id="customerAddress"
                placeholder="El Bahr Street, Tanta"
                value={form.address}
                onChange={setField("address")}
              />
            </div>
            <div className="field">
              <label htmlFor="customerStartDate">Customer since</label>
              <input
                className="input"
                type="date"
                id="customerStartDate"
                value={form.startDate}
                onChange={setField("startDate")}
              />
            </div>
            <div className="field">
              <label htmlFor="customerBirthDate">Date of birth</label>
              <input
                className="input"
                type="date"
                id="customerBirthDate"
                value={form.birthDate}
                onChange={setField("birthDate")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="customerOtherDetails">Notes</label>
              <input
                className="input"
                id="customerOtherDetails"
                placeholder="Penicillin allergy"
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

export default Customers;
