import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

const columns = [
  { key: "id", label: "ID", width: "64px", className: "muted" },
  { key: "code", label: "Code", className: "muted" },
  { key: "name", label: "Name", className: "strong wrap" },
  { key: "address", label: "Address", className: "wrap" },
  { key: "phone", label: "Phone" },
  { key: "dateCreated", label: "Date created", className: "muted" },
  { key: "otherDetails", label: "Payment terms" },
];

function Companies({
  companiesForMainSearch,
  showPopup,
  togglePopup,
  insertCompany,
  deleter,
}) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Companies</h1>
          <p className="page-sub">
            {companiesForMainSearch.length} manufacturers whose medicines the
            pharmacy stocks.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("company")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button type="button" className="btn btn-primary" onClick={togglePopup}>
            <FontAwesomeIcon icon={faPlus} />
            Add company
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={companiesForMainSearch}
          selectable
          checkboxClass="idCompanyCheck"
          emptyLabel="No companies yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add company"
          subtitle="The manufacturer the pharmacy buys a medicine from."
          onClose={togglePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={togglePopup}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={insertCompany}
              >
                Add company
              </button>
            </>
          }
        >
          <div className="form-grid">
            <div className="field">
              <label htmlFor="companyCode">Code</label>
              <input className="input" id="companyCode" placeholder="EVA" />
            </div>
            <div className="field">
              <label htmlFor="companyName">Name</label>
              <input
                className="input"
                id="companyName"
                placeholder="EVA Pharma"
              />
            </div>
            <div className="field field-full">
              <label htmlFor="companyAddress">Address</label>
              <input
                className="input"
                id="companyAddress"
                placeholder="El Obour, Qalyubia"
              />
            </div>
            <div className="field">
              <label htmlFor="companyPhone">Phone</label>
              <input
                className="input"
                id="companyPhone"
                placeholder="022 345 6789"
              />
            </div>
            <div className="field">
              <label htmlFor="companyDateCreated">Date created</label>
              <input className="input" type="date" id="companyDateCreated" />
            </div>
            <div className="field field-full">
              <label htmlFor="companyOtherDetails">Payment terms</label>
              <input
                className="input"
                id="companyOtherDetails"
                placeholder="Net 30"
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Companies;
