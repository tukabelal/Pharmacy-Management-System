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
  { key: "code", label: "Code", className: "muted" },
  { key: "name", label: "Name", className: "strong wrap" },
  { key: "address", label: "Address", className: "wrap" },
  { key: "phone", label: "Phone" },
  { key: "dateCreated", label: "Date created", className: "muted" },
  { key: "otherDetails", label: "Payment terms" },
];

const EMPTY_FORM = {
  code: "",
  name: "",
  address: "",
  phone: "",
  dateCreated: "",
  otherDetails: "",
};

function Companies({ search }) {
  // The list comes from the shared pharmacy query; the search box only narrows
  // what is already in the cache.
  const { data, isPending, error, refetch } = usePharmacyQuery();
  const companies = data?.companies ?? [];
  const rows = filterBy(companies, search, ["name"]);

  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const insert = useInsertRecord("company");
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
        companyCode: form.code,
        companyName: form.name,
        companyAddress: form.address,
        companyPhone: form.phone,
        companyDateCreated: form.dateCreated,
        companyOtherDetails: form.otherDetails,
      },
      { onSuccess: closePopup }
    );
  };

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "company", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Companies</h1>
          <p className="page-sub">
            {rows.length} manufacturers whose medicines the pharmacy stocks.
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
            Add company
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
          emptyLabel="No companies yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add company"
          subtitle="The manufacturer the pharmacy buys a medicine from."
          onClose={closePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={closePopup}>
                Cancel
              </button>
              <button
                type="submit"
                form="add-company"
                className="btn btn-primary"
                disabled={insert.isPending}
              >
                {insert.isPending ? "Saving…" : "Add company"}
              </button>
            </>
          }
        >
          <form id="add-company" className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="companyCode">Code</label>
              <input
                className="input"
                id="companyCode"
                placeholder="EVA"
                value={form.code}
                onChange={setField("code")}
              />
            </div>
            <div className="field">
              <label htmlFor="companyName">Name</label>
              <input
                className="input"
                id="companyName"
                placeholder="EVA Pharma"
                value={form.name}
                onChange={setField("name")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="companyAddress">Address</label>
              <input
                className="input"
                id="companyAddress"
                placeholder="El Obour, Qalyubia"
                value={form.address}
                onChange={setField("address")}
              />
            </div>
            <div className="field">
              <label htmlFor="companyPhone">Phone</label>
              <input
                className="input"
                id="companyPhone"
                placeholder="022 345 6789"
                value={form.phone}
                onChange={setField("phone")}
              />
            </div>
            <div className="field">
              <label htmlFor="companyDateCreated">Date created</label>
              <input
                className="input"
                type="date"
                id="companyDateCreated"
                value={form.dateCreated}
                onChange={setField("dateCreated")}
              />
            </div>
            <div className="field field-full">
              <label htmlFor="companyOtherDetails">Payment terms</label>
              <input
                className="input"
                id="companyOtherDetails"
                placeholder="Net 30"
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

export default Companies;
