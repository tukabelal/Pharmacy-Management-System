import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function Suppliers({ supplierForMainSearch, showPopup, togglePopup, insertSupplier, deleter }) {
  return (
    <div className="company-page">
      <h2>Suppliers</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Name</p>
          <p>Phone</p>
          <p>Owner Name</p>
          <p>Owner Phone</p>
          <p>Manager Name</p>
          <p>Manager Phone</p>
          <p>Address</p>
        </div>
        {supplierForMainSearch.length > 0 ? (
          supplierForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idSupplierCheck"
              />
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.phone}</p>
              <p>{item.ownerName}</p>
              <p>{item.ownerPhone}</p>
              <p>{item.managerName}</p>
              <p>{item.managerPhone}</p>
              <p>{item.address}</p>
            </div>
          ))
        ) : (
          <p>No supplier data available.</p>
        )}
      </div>
      <div>
        <button className="add2" onClick={togglePopup}>
          <FontAwesomeIcon
            icon={faPlus}
            style={{ color: "#ffffff" }}
            size="2xl"
          />
        </button>
        <br />
        <button className="delete" onClick={() => deleter("supplier")}>
          <FontAwesomeIcon
            icon={faTrash}
            style={{ color: "#ffffff" }}
            size="xl"
          />
        </button>
      </div>
      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <h2>Add Supplier</h2>
            <input
              type="input"
              placeholder="add supplier name"
              id="supplierName"
            />
            <br />
            <input
              type="input"
              placeholder="add supplier phone"
              id="supplierPhone"
            />
            <br />
            <input
              type="input"
              placeholder="add owner name"
              id="supplierOwnerName"
            />
            <br />

            <input
              type="input"
              placeholder="add owner phone"
              id="supplierOwnerPhone"
            />
            <br />

            <input
              type="input"
              placeholder="add manager name"
              id="supplierManagerName"
            />
            <br />

            <input
              type="input"
              placeholder="add manager phone"
              id="supplierManagerPhone"
            />
            <br />
            <input
              type="input"
              placeholder="add address"
              id="supplierAddress"
            />

            <button className="xSup" onClick={togglePopup}>
              X
            </button>
            <button className="add3" onClick={insertSupplier}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Suppliers;
