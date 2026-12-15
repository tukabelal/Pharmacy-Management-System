import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";

const money = (value) =>
  Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const summaryColumns = [
  { key: "id", label: "Item ID", width: "80px", className: "muted" },
  { key: "name", label: "Item", className: "strong" },
  { key: "price", label: "Price (EGP)", align: "right" },
  { key: "count", label: "Qty", align: "right" },
  { key: "total", label: "Line total (EGP)", align: "right", className: "strong" },
];

function CreateInvoiceOut({
  newInvOutId,
  customerForSearch,
  selectCustomer,
  handleCustomerSelect,
  itemForSearch,
  selectItem,
  handleItemSelect,
  setItemPriceForInvOut,
  addToInv,
  itemForCreateInvOut,
  delItemFromIn,
  totalAmount,
  createInvOut,
}) {
  const [pickedCustomer, setPickedCustomer] = useState(null);
  const [pickedItem, setPickedItem] = useState(null);

  const rows = itemForCreateInvOut.map((line) => ({
    ...line,
    remove: () => delItemFromIn(line.id),
  }));

  const columns = summaryColumns.map((column) =>
    column.key === "id"
      ? {
          ...column,
          render: (row) => (
            <button
              type="button"
              className="icon-btn"
              onClick={row.remove}
              title="Remove this line"
              aria-label={`Remove ${row.name}`}
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          ),
        }
      : column
  );

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Create Invoice Out</h1>
          <p className="page-sub">
            Invoice <strong>#{newInvOutId}</strong> · pick the customer, add the
            items, then save.
          </p>
        </div>
      </div>

      <div className="invoice-layout">
        <section className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Customer</h2>
              <p className="card-sub">Search by name, then pick a row</p>
            </div>
          </div>
          <div className="card-body">
            <div className="field" style={{ marginBottom: 14 }}>
              <label htmlFor="searchCustomer">Search customer</label>
              <input
                className="input"
                id="searchCustomer"
                placeholder="Search customer by name"
                onChange={handleCustomerSelect}
              />
            </div>
            <div className="pick-list">
              {customerForSearch.length > 0 ? (
                customerForSearch.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={
                      String(pickedCustomer) === String(row.id)
                        ? "pick-row is-selected"
                        : "pick-row"
                    }
                    onClick={() => {
                      setPickedCustomer(row.id);
                      selectCustomer(row.id, row.name);
                    }}
                  >
                    <span className="pick-id">{row.id}</span>
                    <span className="pick-name">{row.name}</span>
                    <span className="pick-meta">{row.phone}</span>
                  </button>
                ))
              ) : (
                <p className="pick-empty">No customer matches that name.</p>
              )}
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="selectedCustomerId">Customer ID</label>
                <input
                  className="input"
                  id="selectedCustomerId"
                  readOnly
                  placeholder="—"
                />
              </div>
              <div className="field">
                <label htmlFor="selectedCustomerName">Customer name</label>
                <input
                  className="input"
                  id="selectedCustomerName"
                  readOnly
                  placeholder="—"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Item</h2>
              <p className="card-sub">Pick the medicine, set the quantity</p>
            </div>
          </div>
          <div className="card-body">
            <div className="field" style={{ marginBottom: 14 }}>
              <label htmlFor="searchItem">Search item</label>
              <input
                className="input"
                id="searchItem"
                placeholder="Search item by name"
                onChange={handleItemSelect}
              />
            </div>
            <div className="pick-list">
              {itemForSearch.length > 0 ? (
                itemForSearch.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={
                      String(pickedItem) === String(row.id)
                        ? "pick-row is-selected"
                        : "pick-row"
                    }
                    onClick={() => {
                      setPickedItem(row.id);
                      selectItem(row.id, row.name);
                    }}
                  >
                    <span className="pick-id">{row.id}</span>
                    <span className="pick-name">{row.name}</span>
                    <span className="pick-meta">{row.salePrice} EGP</span>
                  </button>
                ))
              ) : (
                <p className="pick-empty">No item matches that name.</p>
              )}
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="selectedItemId">Item ID</label>
                <input className="input" id="selectedItemId" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemName">Item name</label>
                <input className="input" id="selectedItemName" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemPrice">Price (EGP)</label>
                <input className="input" id="selectedItemPrice" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemCount">Quantity</label>
                <input
                  className="input"
                  type="number"
                  id="selectedItemCount"
                  min="1"
                  onChange={setItemPriceForInvOut}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedItemTotal">Line total (EGP)</label>
                <input className="input" id="selectedItemTotal" readOnly placeholder="—" />
              </div>
              <div className="field" style={{ justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={addToInv}
                >
                  <FontAwesomeIcon icon={faPlus} />
                  Add item
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="card">
        <div className="card-head">
          <div>
            <h2 className="card-title">Invoice summary</h2>
            <p className="card-sub">The lines that will be saved on this invoice</p>
          </div>
        </div>
        <DataTable
          columns={columns}
          rows={rows}
          emptyLabel="No items added yet."
        />
        <div className="invoice-foot">
          <div className="invoice-total">
            <span>Total amount</span>
            <strong>{money(totalAmount)} EGP</strong>
          </div>
          <button type="button" className="btn btn-primary" onClick={createInvOut}>
            Create invoice
          </button>
        </div>
      </section>
    </div>
  );
}

export default CreateInvoiceOut;
