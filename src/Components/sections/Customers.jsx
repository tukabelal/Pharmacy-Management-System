import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function Customers({ customerForMainSearch, showPopup, togglePopup, insertCustomer, deleter }) {
  return (
    <div className="company-page">
      <h2>Customers</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Name</p>
          <p>Gender</p>
          <p>Phone</p>
          <p>Address</p>
          <p>Start Date</p>
          <p>Birth Date</p>
          <p>Other Details</p>
        </div>
        {customerForMainSearch.length > 0 ? (
          customerForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idCustomerCheck"
              />
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.gender}</p>
              <p>{item.phone}</p>
              <p>{item.address}</p>
              <p>{item.startDate}</p>
              <p>{item.birthDate}</p>
              <p>{item.otherDetails}</p>
            </div>
          ))
        ) : (
          <p>No customer data available.</p>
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
        <button className="delete" onClick={() => deleter("customer")}>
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
            <h2>Add Customer</h2>
            <input
              type="input"
              placeholder="add customer name"
              id="customerName"
            />
            <br />
            <input
              type="input"
              placeholder="add customer gender"
              id="customerGender"
            />
            <br />

            <input
              type="input"
              placeholder="add customer phone"
              id="customerPhone"
            />
            <br />

            <input
              type="input"
              placeholder="add customer address"
              id="customerAddress"
            />
            <br />
            <input
              type="date"
              placeholder="add customer start date"
              id="customerStartDate"
            />
            <br />
            <input
              type="date"
              placeholder="add customer birth date"
              id="customerBirthDate"
            />
            <br />
            <input
              type="input"
              placeholder="add customer other details"
              id="customerOtherDetails"
            />
            <button className="x" onClick={togglePopup}>
              X
            </button>
            <button className="add3" onClick={insertCustomer}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
