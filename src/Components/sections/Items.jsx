import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";

function Items({ itemForMainSearch, companies, store, showPopup, togglePopup, insertItem, deleter }) {
  return (
    <div className="company-page">
      <h2>Items</h2>
      <div className="company-table">
        <div className="table-item header">
          <p></p>
          <p>ID</p>
          <p>Name</p>
          <p>Code</p>
          <p>Category</p>
          <p>Company Name</p>
          <p>Store Name</p>
          <p>Buy Price</p>
          <p>Sell Price</p>
          <p>Minimum quantity</p>
        </div>
        {itemForMainSearch.length > 0 ? (
          itemForMainSearch.map((item) => (
            <div key={item.id} className="table-item">
              <input
                type="checkbox"
                id={item.id}
                className="idItemCheck"
              />
              <p>{item.id}</p>
              <p>{item.name}</p>
              <p>{item.code}</p>
              <p>{item.category}</p>
              <p>{item.company_name}</p>
              <p>{item.store_name}</p>
              <p>{item.buyPrice}</p>
              <p>{item.salePrice}</p>
              <p>{item.minimumQuantity}</p>
            </div>
          ))
        ) : (
          <p>No item data available.</p>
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
        <button className="delete" onClick={() => deleter("item")}>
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
            <h2>Add Item</h2>
            <input
              type="input"
              id="itemName"
              placeholder="add item name"
            />
            <br />
            <input
              type="input"
              id="itemCode"
              placeholder="add item code"
            />
            <br />
            <input
              type="input"
              id="itemCategory"
              placeholder="add item category"
            />
            <br />
            <input
              type="number"
              id="itemBuyPrice"
              placeholder="add item buy price"
            />
            <br />
            <input
              type="number"
              id="itemSellPrice"
              placeholder="add item sell price"
            />
            <br />
            <input
              type="number"
              id="itemMinQuantity"
              placeholder="add item minimum quantity"
            />
            <br />
            <select
              className="company-select"
              id="itemCompanySelect"
              name="company-select"
            >
              <option hidden>Select Company</option>
              {companies.length > 0 ? (
                companies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))
              ) : (
                <option value="no-company">No company available</option>
              )}
            </select>
            <br />
            <select
              className="store-select"
              id="itemStoreSelect"
              name="store-select"
            >
              <option hidden>Select Inventory</option>
              {store.length > 0 ? (
                store.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))
              ) : (
                <option value="no-store">No store available</option>
              )}
            </select>
            <br />
            <button className="xIte" onClick={togglePopup}>
              X
            </button>
            <button className="add3" onClick={insertItem}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Items;
