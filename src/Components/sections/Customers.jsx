import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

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

function Customers({
  customerForMainSearch,
  showPopup,
  togglePopup,
  insertCustomer,
  deleter,
}) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-sub">
            {customerForMainSearch.length} people on file, with the notes the
            pharmacist needs before dispensing.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("customer")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button type="button" className="btn btn-primary" onClick={togglePopup}>
            <FontAwesomeIcon icon={faPlus} />
            Add customer
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={customerForMainSearch}
          selectable
          checkboxClass="idCustomerCheck"
          emptyLabel="No customers yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add customer"
          subtitle="Who they are, how to reach them, and anything to know before dispensing."
          onClose={togglePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={togglePopup}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={insertCustomer}
              >
                Add customer
              </button>
            </>
          }
        >
          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="customerName">Name</label>
              <input
                className="input"
                id="customerName"
                placeholder="Sara Mahmoud"
              />
            </div>
            <div className="field">
              <label htmlFor="customerGender">Gender</label>
              <select className="select" id="customerGender">
                <option hidden>Select gender</option>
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
              />
            </div>
            <div className="field field-full">
              <label htmlFor="customerAddress">Address</label>
              <input
                className="input"
                id="customerAddress"
                placeholder="El Bahr Street, Tanta"
              />
            </div>
            <div className="field">
              <label htmlFor="customerStartDate">Customer since</label>
              <input className="input" type="date" id="customerStartDate" />
            </div>
            <div className="field">
              <label htmlFor="customerBirthDate">Date of birth</label>
              <input className="input" type="date" id="customerBirthDate" />
            </div>
            <div className="field field-full">
              <label htmlFor="customerOtherDetails">Notes</label>
              <input
                className="input"
                id="customerOtherDetails"
                placeholder="Penicillin allergy"
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Customers;
