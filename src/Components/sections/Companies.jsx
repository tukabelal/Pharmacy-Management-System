import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function Companies({ companiesForMainSearch, showPopup, togglePopup, insertCompany, deleter }) {
  return (
    <div className="company-page">
      <h2>Companies</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Code</p>
          <p>Name</p>
          <p>Address</p>
          <p>Phone</p>
          <p>Date Created</p>
          <p>Other Details</p>
        </div>
        {companiesForMainSearch.length > 0 ? (
          companiesForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idCompanyCheck"
              />
              <p>{item.id}</p>
              <p>{item.code}</p>
              <p>{item.name}</p>
              <p>{item.address}</p>
              <p>{item.phone}</p>
              <p>{item.dateCreated}</p>
              <p>{item.otherDetails}</p>
            </div>
          ))
        ) : (
          <p>No company data available.</p>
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
        <button className="delete" onClick={() => deleter("company")}>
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
            <h2>Add Company</h2>
            <input
              type="input"
              placeholder="add company code"
              id="companyCode"
            />
            <br />
            <input
              type="input"
              placeholder="add company name"
              id="companyName"
            />
            <br />

            <input
              type="input"
              placeholder="add company address"
              id="companyAddress"
            />
            <br />

            <input
              type="input"
              placeholder="add company phone"
              id="companyPhone"
            />
            <br />

            <input
              type="date"
              placeholder="add company date"
              id="companyDateCreated"
            />
            <br />

            <input
              type="input"
              placeholder="add company other details"
              id="companyOtherDetails"
            />
            <button className="x" onClick={togglePopup}>
              X
            </button>
            <button className="add3" onClick={insertCompany}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Companies;
