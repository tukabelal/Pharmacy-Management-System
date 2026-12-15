import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import { useInvoicesQuery, usePharmacyQuery } from "../../hooks/usePharmacy";
import { useCreateInvoice } from "../../hooks/usePharmacyMutations";
import { filterBy } from "../../lib/filter";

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

function CreateInvoiceIn() {
  const pharmacy = usePharmacyQuery();
  const invoices = useInvoicesQuery();
  const create = useCreateInvoice();

  const suppliers = pharmacy.data?.suppliers ?? [];
  const items = pharmacy.data?.items ?? [];
  const nextInvoiceId = invoices.data?.nextInvoiceInId ?? 1;

  const [supplierSearch, setSupplierSearch] = useState("");
  const [itemSearch, setItemSearch] = useState("");
  const [pickedSupplier, setPickedSupplier] = useState(null);
  const [pickedItem, setPickedItem] = useState(null);
  const [quantity, setQuantity] = useState("1");
  const [lines, setLines] = useState([]);

  const supplierMatches = filterBy(suppliers, supplierSearch, ["name"]);
  const itemMatches = filterBy(items, itemSearch, ["name"]);

  // A purchase is priced at what the pharmacy pays, so the buy price is used here.
  const lineTotal = pickedItem
    ? (Number(quantity) || 0) * Number(pickedItem.buyPrice || 0)
    : 0;
  const totalAmount = lines.reduce((sum, line) => sum + Number(line.total || 0), 0);

  const pickItem = (row) => {
    setPickedItem(row);
    setQuantity("1");
  };

  const addLine = () => {
    if (!pickedItem) return;
    if (lines.some((line) => String(line.id) === String(pickedItem.id))) return;

    setLines((current) => [
      ...current,
      {
        id: pickedItem.id,
        name: pickedItem.name,
        price: pickedItem.buyPrice,
        count: quantity || "1",
        total: lineTotal,
      },
    ]);
  };

  const removeLine = (id) =>
    setLines((current) => current.filter((line) => String(line.id) !== String(id)));

  const save = () => {
    create.mutate(
      {
        action: "in",
        newInvInId: nextInvoiceId,
        selectedSupplierId: pickedSupplier ? pickedSupplier.id : null,
        total: totalAmount,
        itemForCreateInvIn: lines,
      },
      { onSuccess: () => setLines([]) }
    );
  };

  const rows = lines.map((line) => ({ ...line, remove: () => removeLine(line.id) }));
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

  const canSave = Boolean(pickedSupplier) && lines.length > 0 && !create.isPending;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Create Invoice In</h1>
          <p className="page-sub">
            Invoice <strong>#{nextInvoiceId}</strong> · pick the supplier, add
            the items, then save.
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
                value={supplierSearch}
                onChange={(event) => setSupplierSearch(event.target.value)}
              />
            </div>
            <div className="pick-list">
              {pharmacy.isPending ? (
                <p className="pick-empty">Loading suppliers…</p>
              ) : supplierMatches.length > 0 ? (
                supplierMatches.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={
                      String(pickedSupplier?.id) === String(row.id)
                        ? "pick-row is-selected"
                        : "pick-row"
                    }
                    onClick={() => setPickedSupplier(row)}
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
                  value={pickedSupplier?.id ?? ""}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedSupplierName">Supplier name</label>
                <input
                  className="input"
                  id="selectedSupplierName"
                  readOnly
                  placeholder="—"
                  value={pickedSupplier?.name ?? ""}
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
                value={itemSearch}
                onChange={(event) => setItemSearch(event.target.value)}
              />
            </div>
            <div className="pick-list">
              {pharmacy.isPending ? (
                <p className="pick-empty">Loading items…</p>
              ) : itemMatches.length > 0 ? (
                itemMatches.map((row) => (
                  <button
                    key={row.id}
                    type="button"
                    className={
                      String(pickedItem?.id) === String(row.id)
                        ? "pick-row is-selected"
                        : "pick-row"
                    }
                    onClick={() => pickItem(row)}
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
                <input
                  className="input"
                  id="selectedItemIdInv"
                  readOnly
                  placeholder="—"
                  value={pickedItem?.id ?? ""}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedItemName">Item name</label>
                <input
                  className="input"
                  id="selectedItemName"
                  readOnly
                  placeholder="—"
                  value={pickedItem?.name ?? ""}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedItemPrice">Price (EGP)</label>
                <input
                  className="input"
                  id="selectedItemPrice"
                  readOnly
                  placeholder="—"
                  value={pickedItem?.buyPrice ?? ""}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedItemCount">Quantity</label>
                <input
                  className="input"
                  type="number"
                  id="selectedItemCount"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="selectedItemTotal">Line total (EGP)</label>
                <input
                  className="input"
                  id="selectedItemTotal"
                  readOnly
                  placeholder="—"
                  value={pickedItem ? lineTotal.toFixed(2) : ""}
                />
              </div>
              <div className="field" style={{ justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={addLine}
                  disabled={!pickedItem}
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
          <div className="invoice-actions">
            {create.isError && (
              <p className="form-error">{create.error.message}</p>
            )}
            {create.isSuccess && (
              <span className="badge badge-ok">Invoice saved</span>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={save}
              disabled={!canSave}
            >
              {create.isPending ? "Saving…" : "Create invoice"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CreateInvoiceIn;
