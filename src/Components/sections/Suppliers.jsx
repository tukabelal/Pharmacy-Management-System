import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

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

function Suppliers({
  supplierForMainSearch,
  showPopup,
  togglePopup,
  insertSupplier,
  deleter,
}) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Suppliers</h1>
          <p className="page-sub">
            {supplierForMainSearch.length} distributors, with the owner and the
            manager to call.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("supplier")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button type="button" className="btn btn-primary" onClick={togglePopup}>
            <FontAwesomeIcon icon={faPlus} />
            Add supplier
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={supplierForMainSearch}
          selectable
          checkboxClass="idSupplierCheck"
          emptyLabel="No suppliers yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add supplier"
          subtitle="The distributor the pharmacy orders stock from."
          onClose={togglePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={togglePopup}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={insertSupplier}
              >
                Add supplier
              </button>
            </>
          }
        >
          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="supplierName">Name</label>
              <input
                className="input"
                id="supplierName"
                placeholder="Ibn Sina Pharma"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierPhone">Phone</label>
              <input
                className="input"
                id="supplierPhone"
                placeholder="022 345 1111"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierAddress">Address</label>
              <input
                className="input"
                id="supplierAddress"
                placeholder="El Marg, Cairo"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierOwnerName">Owner name</label>
              <input
                className="input"
                id="supplierOwnerName"
                placeholder="Ahmed Selim"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierOwnerPhone">Owner phone</label>
              <input
                className="input"
                id="supplierOwnerPhone"
                placeholder="0100 123 4567"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierManagerName">Manager name</label>
              <input
                className="input"
                id="supplierManagerName"
                placeholder="Karim Fouad"
              />
            </div>
            <div className="field">
              <label htmlFor="supplierManagerPhone">Manager phone</label>
              <input
                className="input"
                id="supplierManagerPhone"
                placeholder="0100 765 4321"
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Suppliers;
