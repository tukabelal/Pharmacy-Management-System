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

function CreateInvoiceIn({
  newInvInId,
  supplierForSearch,
  selectSupplier,
  handleSupplierSelect,
  itemForSearch,
  selectItemInvIn,
  handleItemSelect,
  setItemPriceForInvIn,
  addToInvIn,
  itemForCreateInvIn,
  delItemFromInIn,
  totalAmount,
  createInvIn,
}) {
  const [pickedSupplier, setPickedSupplier] = useState(null);
  const [pickedItem, setPickedItem] = useState(null);

  const rows = itemForCreateInvIn.map((line) => ({
    ...line,
    remove: () => delItemFromInIn(line.id),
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
          <h1 className="page-title">Create Invoice In</h1>
          <p className="page-sub">
            Invoice <strong>#{newInvInId}</strong> · pick the supplier, add the
            items, then save.
          </p>
        </div>
      </div>

      <div className="invoice-layout">
        <section className="card">
          <div className="card-head">
            <div>
              <h2 className="card-title">Supplier</h2>
              <p className="card-sub">Search by name, then pick a row</p>
            </div>
          </div>
          <div className="card-body">
            <div className="field" style={{ marginBottom: 14 }}>
              <label htmlFor="searchSupplier">Search supplier</label>
              <input
                className="input"
                id="searchSupplier"
                placeholder="Search supplier by name"
                onChange={handleSupplierSelect}
              />
            </div>
            <div className="pick-list">
              {supplierForSearch.length > 0 ? (
                supplierForSearch.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={
                      String(pickedSupplier) === String(row.id)
                        ? "pick-row is-selected"
                        : "pick-row"
                    }
                    onClick={() => {
                      setPickedSupplier(row.id);
                      selectSupplier(row.id, row.name);
                    }}
                  >
                    <span className="pick-id">{row.id}</span>
                    <span className="pick-name">{row.name}</span>
                    <span className="pick-meta">{row.phone}</span>
                  </button>
                ))
              ) : (
                <p className="pick-empty">No supplier matches that name.</p>
              )}
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="selectedSupplierId">Supplier ID</label>
                <input
                  className="input"
                  id="selectedSupplierId"
                  readOnly
                  placeholder="—"
                />
              </div>
              <div className="field">
                <label htmlFor="selectedSupplierName">Supplier name</label>
                <input
                  className="input"
                  id="selectedSupplierName"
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
                      selectItemInvIn(row.id, row.name);
                    }}
                  >
                    <span className="pick-id">{row.id}</span>
                    <span className="pick-name">{row.name}</span>
                    <span className="pick-meta">{row.buyPrice} EGP</span>
                  </button>
                ))
              ) : (
                <p className="pick-empty">No item matches that name.</p>
              )}
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="selectedItemIdInv">Item ID</label>
                <input className="input" id="selectedItemIdInv" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemName">Item name</label>
                <input className="input" id="selectedItemName" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemPrice">Buy price (EGP)</label>
                <input className="input" id="selectedItemPrice" readOnly placeholder="—" />
              </div>
              <div className="field">
                <label htmlFor="selectedItemCount">Quantity</label>
                <input
                  className="input"
                  type="number"
                  id="selectedItemCount"
                  min="1"
                  onChange={setItemPriceForInvIn}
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
                  onClick={addToInvIn}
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
          <button type="button" className="btn btn-primary" onClick={createInvIn}>
            Create invoice
          </button>
        </div>
      </section>
    </div>
  );
}

export default CreateInvoiceIn;
