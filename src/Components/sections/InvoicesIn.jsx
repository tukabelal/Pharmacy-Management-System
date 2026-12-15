import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";

const money = (value) =>
  Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const lineColumns = [
  { key: "itemId", label: "Item ID", width: "80px", className: "muted" },
  { key: "item_name", label: "Item", className: "strong" },
  { key: "itemCount", label: "Qty", align: "right" },
  { key: "buyPrice", label: "Buy price", align: "right" },
  { key: "total_price", label: "Line total", align: "right", className: "strong" },
];

function InvoicesIn({
  invoicesInForMainSearch,
  getInvoiceIn,
  invoicesDataIn,
  deleter,
  setActiveSection,
}) {
  const [openId, setOpenId] = useState(null);
  const open = invoicesInForMainSearch.find(
    (row) => String(row.id) === String(openId)
  );

  const columns = [
    {
      key: "id",
      label: "Invoice",
      width: "96px",
      render: (row) => (
        <button
          type="button"
          className="link-cell"
          onClick={() => {
            setOpenId(row.id);
            getInvoiceIn(row.id);
          }}
        >
          {row.id}
        </button>
      ),
    },
    { key: "emp_name", label: "Recorded by" },
    { key: "supp_name", label: "Supplier" },
    { key: "dateCreated", label: "Date", className: "muted" },
    { key: "total", label: "Total (EGP)", align: "right", className: "strong" },
  ];

  const lineTotal = invoicesDataIn.reduce(
    (sum, line) => sum + Number(line.total_price || 0),
    0
  );

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Invoices In</h1>
          <p className="page-sub">
            {invoicesInForMainSearch.length} purchase invoices from suppliers.
            Open one to see the lines.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("invoiceIn")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveSection("createInvoiceIn")}
          >
            <FontAwesomeIcon icon={faPlus} />
            New invoice in
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={invoicesInForMainSearch}
          selectable
          checkboxClass="idInvoiceInCheck"
          emptyLabel="No purchase invoices yet."
        />
      </div>

      {open && (
        <Modal
          size="lg"
          title={`Invoice ${open.id}`}
          subtitle={`${open.supp_name} · ${open.dateCreated} · recorded by ${open.emp_name}`}
          onClose={() => setOpenId(null)}
          footer={
            <>
              <span className="badge">Items bought</span>
              <span className="badge badge-accent">
                {money(lineTotal)} EGP
              </span>
            </>
          }
        >
          <DataTable
            columns={lineColumns}
            rows={invoicesDataIn}
            rowKey={(row) => row.itemId}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}
    </div>
  );
}

export default InvoicesIn;
