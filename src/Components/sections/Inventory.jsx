import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function Inventory({ storeForMainSearch, showPopup, togglePopup, insertStore, deleter }) {
  return (
    <div className="company-page">
      <h2>Inventory</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Name</p>
          <p>Address</p>
          <p>Phone</p>
          <p>Other Details</p>
          <p>Inventory Manager</p>
        </div>
        {storeForMainSearch.length > 0 ? (
          storeForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idStoreCheck"
              />
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.address}</p>
              <p>{item.phone}</p>
              <p>{item.otherDetails}</p>
              <p>{item.storeManager}</p>
            </div>
          ))
        ) : (
          <p>No inventory data available.</p>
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
        <button className="delete" onClick={() => deleter("store")}>
          <FontAwesomeIcon
            icon={faTrash}
            style={{ color: "#ffffff" }}
            size="xl"
          />
        </button>
      </div>
      {showPopup && (
        <div className="popupInv">
          <div className="popup-content">
            <h2>Add Inventory</h2>
            <input
              type="input"
              placeholder="add inventory name"
              id="storeName"
            />
            <br />
            <input
              type="input"
              placeholder="add inventory address"
              id="storeAddress"
            />
            <br />
            <input
              type="input"
              placeholder="add inventory phone"
              id="storePhone"
            />
            <br />
            <input
              type="input"
              placeholder="add inventory other details"
              id="storeOtherDetails"
            />
            <br />
            <input
              type="input"
              placeholder="add inventory manager"
              id="storeStoreManager"
            />
            <button className="xInv" onClick={togglePopup}>
              X
            </button>
            <button className="add3" onClick={insertStore}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
