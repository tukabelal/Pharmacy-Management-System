import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";
import { usePharmacyQuery } from "../../hooks/usePharmacy";
import {
  useDeleteRecords,
  useInsertRecord,
} from "../../hooks/usePharmacyMutations";
import { filterBy } from "../../lib/filter";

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

const EMPTY_FORM = {
  name: "",
  code: "",
  category: "",
  buyPrice: "",
  salePrice: "",
  minimumQuantity: "",
  companyId: "",
  storeId: "",
};

function Items({ search }) {
  const { data, isPending, error, refetch } = usePharmacyQuery();
  const items = data?.items ?? [];
  const companies = data?.companies ?? [];
  const stores = data?.stores ?? [];
  const rows = filterBy(items, search, ["name"]);

  const [showPopup, setShowPopup] = useState(false);
  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);

  const insert = useInsertRecord("item");
  const remove = useDeleteRecords();

  const setField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const toggleRow = (id) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );

  const closePopup = () => {
    setShowPopup(false);
    setForm(EMPTY_FORM);
    insert.reset();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    insert.mutate(
      {
        itemName: form.name,
        itemCode: form.code,
        itemCategory: form.category,
        itemBuyPrice: form.buyPrice,
        itemSalePrice: form.salePrice,
        itemMiniQuantity: form.minimumQuantity,
        companyId: form.companyId,
        storeId: form.storeId,
      },
      { onSuccess: closePopup }
    );
  };

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "item", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Items</h1>
          <p className="page-sub">
            {rows.length} medicines, with the company that makes each one and
            the store it sits in. Prices are in Egyptian pounds.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={selected.length === 0 || remove.isPending}
          >
            <FontAwesomeIcon icon={faTrash} />
            {remove.isPending
              ? "Deleting…"
              : `Delete selected${selected.length ? ` (${selected.length})` : ""}`}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowPopup(true)}
          >
            <FontAwesomeIcon icon={faPlus} />
            Add item
          </button>
        </div>
      </div>

      {remove.isError && <p className="form-error">{remove.error.message}</p>}

      <div className="card">
        <DataTable
          columns={columns}
          rows={rows}
          selectable
          selectedIds={selected}
          onToggleRow={toggleRow}
          loading={isPending}
          error={error ? error.message : null}
          onRetry={refetch}
          emptyLabel="No items yet."
        />
      </div>

      {showPopup && (
        <Modal
          title="Add item"
          subtitle="A medicine the pharmacy stocks, its company and its store."
          onClose={closePopup}
          footer={
            <>
              <button type="button" className="btn" onClick={closePopup}>
                Cancel
              </button>
              <button
                type="submit"
                form="add-item"
                className="btn btn-primary"
                disabled={insert.isPending}
              >
                {insert.isPending ? "Saving…" : "Add item"}
              </button>
            </>
          }
        >
          <form id="add-item" className="form-grid" onSubmit={handleSubmit}>
            <div className="field field-full">
              <label htmlFor="itemName">Item name</label>
              <input
                className="input"
                id="itemName"
                placeholder="Paracetamol 500mg Tablets 20's"
                value={form.name}
                onChange={setField("name")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemCode">Code</label>
              <input
                className="input"
                id="itemCode"
                placeholder="PCM-500"
                value={form.code}
                onChange={setField("code")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemCategory">Category</label>
              <input
                className="input"
                id="itemCategory"
                placeholder="Analgesic"
                value={form.category}
                onChange={setField("category")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemBuyPrice">Buy price (EGP)</label>
              <input
                className="input"
                type="number"
                id="itemBuyPrice"
                placeholder="14.00"
                value={form.buyPrice}
                onChange={setField("buyPrice")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemSellPrice">Sell price (EGP)</label>
              <input
                className="input"
                type="number"
                id="itemSellPrice"
                placeholder="20.00"
                value={form.salePrice}
                onChange={setField("salePrice")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemMinQuantity">Minimum quantity</label>
              <input
                className="input"
                type="number"
                id="itemMinQuantity"
                placeholder="40"
                value={form.minimumQuantity}
                onChange={setField("minimumQuantity")}
              />
            </div>
            <div className="field">
              <label htmlFor="itemCompanySelect">Company</label>
              <select
                className="select"
                id="itemCompanySelect"
                value={form.companyId}
                onChange={setField("companyId")}
              >
                <option hidden value="">
                  Select company
                </option>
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
              <select
                className="select"
                id="itemStoreSelect"
                value={form.storeId}
                onChange={setField("storeId")}
              >
                <option hidden value="">
                  Select store
                </option>
                {stores.length > 0 ? (
                  stores.map((row) => (
                    <option key={row.id} value={row.id}>
                      {row.name}
                    </option>
                  ))
                ) : (
                  <option value="no-store">No store available</option>
                )}
              </select>
            </div>
            {insert.isError && (
              <p className="form-error field-full">{insert.error.message}</p>
            )}
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Items;
