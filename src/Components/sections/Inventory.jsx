import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

const columns = [
  { key: "id", label: "ID", width: "64px", className: "muted" },
  { key: "name", label: "Name", className: "strong" },
  { key: "address", label: "Address" },
  { key: "phone", label: "Phone" },
  { key: "storeManager", label: "Manager" },
  { key: "otherDetails", label: "Details" },
];

function Inventory({
  storeForMainSearch,
  showPopup,
  togglePopup,
  insertStore,
  deleter,
}) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Inventory</h1>
          <p className="page-sub">
            {storeForMainSearch.length} stores the stock is kept in, and who
            runs each one.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("store")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button type="button" className="btn btn-primary" onClick={togglePopup}>
            <FontAwesomeIcon icon={faPlus} />
            Add store
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={storeForMainSearch}
          selectable
          checkboxClass="idStoreCheck"
          emptyLabel="No stores yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add store"
          subtitle="A place the pharmacy keeps stock, and the manager responsible for it."
          onClose={togglePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={togglePopup}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={insertStore}
              >
                Add store
              </button>
            </>
          }
        >
          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="storeName">Name</label>
              <input
                className="input"
                id="storeName"
                placeholder="Main Store"
              />
            </div>
            <div className="field field-full">
              <label htmlFor="storeAddress">Address</label>
              <input
                className="input"
                id="storeAddress"
                placeholder="El Geish Street, Tanta"
              />
            </div>
            <div className="field">
              <label htmlFor="storePhone">Phone</label>
              <input
                className="input"
                id="storePhone"
                placeholder="040 333 1234"
              />
            </div>
            <div className="field">
              <label htmlFor="storeStoreManager">Manager</label>
              <input
                className="input"
                id="storeStoreManager"
                placeholder="Hassan Adel"
              />
            </div>
            <div className="field field-full">
              <label htmlFor="storeOtherDetails">Details</label>
              <input
                className="input"
                id="storeOtherDetails"
                placeholder="Cold room for insulin and vaccines"
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Inventory;
