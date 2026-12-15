import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

const columns = [
  { key: "id", label: "ID", width: "64px", className: "muted" },
  { key: "name", label: "Name", className: "strong wrap" },
  { key: "code", label: "Code", className: "muted" },
  { key: "category", label: "Category" },
  { key: "company_name", label: "Company", className: "wrap" },
  { key: "store_name", label: "Store" },
  { key: "buyPrice", label: "Buy", align: "right" },
  { key: "salePrice", label: "Sell", align: "right" },
  { key: "minimumQuantity", label: "Min qty", align: "right" },
];

function Items({
  itemForMainSearch,
  companies,
  store,
  showPopup,
  togglePopup,
  insertItem,
  deleter,
}) {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Items</h1>
          <p className="page-sub">
            {itemForMainSearch.length} medicines, with the company that makes
            each one and the store it sits in. Prices are in Egyptian pounds.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("item")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button type="button" className="btn btn-primary" onClick={togglePopup}>
            <FontAwesomeIcon icon={faPlus} />
            Add item
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={itemForMainSearch}
          selectable
          checkboxClass="idItemCheck"
          emptyLabel="No items yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add item"
          subtitle="A medicine the pharmacy stocks, its company and its store."
          onClose={togglePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={togglePopup}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={insertItem}
              >
                Add item
              </button>
            </>
          }
        >
          <div className="form-grid">
            <div className="field field-full">
              <label htmlFor="itemName">Item name</label>
              <input
                className="input"
                id="itemName"
                placeholder="Paracetamol 500mg Tablets 20's"
              />
            </div>
            <div className="field">
              <label htmlFor="itemCode">Code</label>
              <input className="input" id="itemCode" placeholder="PCM-500" />
            </div>
            <div className="field">
              <label htmlFor="itemCategory">Category</label>
              <input
                className="input"
                id="itemCategory"
                placeholder="Analgesic"
              />
            </div>
            <div className="field">
              <label htmlFor="itemBuyPrice">Buy price (EGP)</label>
              <input
                className="input"
                type="number"
                id="itemBuyPrice"
                placeholder="14.00"
              />
            </div>
            <div className="field">
              <label htmlFor="itemSellPrice">Sell price (EGP)</label>
              <input
                className="input"
                type="number"
                id="itemSellPrice"
                placeholder="20.00"
              />
            </div>
            <div className="field">
              <label htmlFor="itemMinQuantity">Minimum quantity</label>
              <input
                className="input"
                type="number"
                id="itemMinQuantity"
                placeholder="40"
              />
            </div>
            <div className="field">
              <label htmlFor="itemCompanySelect">Company</label>
              <select className="select" id="itemCompanySelect">
                <option hidden>Select company</option>
                {companies.length > 0 ? (
                  companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name}
                    </option>
                  ))
                ) : (
                  <option value="no-company">No company available</option>
                )}
              </select>
            </div>
            <div className="field">
              <label htmlFor="itemStoreSelect">Store</label>
              <select className="select" id="itemStoreSelect">
                <option hidden>Select store</option>
                {store.length > 0 ? (
                  store.map((row) => (
                    <option key={row.id} value={row.id}>
                      {row.name}
                    </option>
                  ))
                ) : (
                  <option value="no-store">No store available</option>
                )}
              </select>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Items;
