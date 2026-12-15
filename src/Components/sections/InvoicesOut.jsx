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
  { key: "salePrice", label: "Sale price", align: "right" },
  { key: "total_price", label: "Line total", align: "right", className: "strong" },
];

function InvoicesOut({
  InvoicesOutForMainSearch,
  getInvoiceOut,
  invoicesDataOut,
  deleter,
  setActiveSection,
}) {
  const [openId, setOpenId] = useState(null);
  const open = InvoicesOutForMainSearch.find(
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
            getInvoiceOut(row.id);
          }}
        >
          {row.id}
        </button>
      ),
    },
    { key: "customer_name", label: "Customer", className: "strong" },
    { key: "emp_name", label: "Sold by" },
    { key: "dateCreated", label: "Date", className: "muted" },
    { key: "price", label: "Price (EGP)", align: "right" },
    { key: "discount", label: "Discount", align: "right", className: "muted" },
    { key: "total", label: "Total (EGP)", align: "right", className: "strong" },
  ];

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Invoices Out</h1>
          <p className="page-sub">
            {InvoicesOutForMainSearch.length} sales invoices handed to
            customers. Open one to see the lines.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => deleter("invoiceOut")}
          >
            <FontAwesomeIcon icon={faTrash} />
            Delete selected
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setActiveSection("createInvoiceOut")}
          >
            <FontAwesomeIcon icon={faPlus} />
            New invoice out
          </button>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={InvoicesOutForMainSearch}
          selectable
          checkboxClass="idInvoiceOutCheck"
          emptyLabel="No sales invoices yet."
        />
      </div>

      {open && (
        <Modal
          size="lg"
          title={`Invoice ${open.id}`}
          subtitle={`${open.customer_name} · ${open.dateCreated} · sold by ${open.emp_name}`}
          onClose={() => setOpenId(null)}
          footer={
            <>
              <span className="badge">Price {money(open.price)} EGP</span>
              <span className="badge">Discount {money(open.discount)} EGP</span>
              <span className="badge badge-accent">
                Total {money(open.total)} EGP
              </span>
            </>
          }
        >
          <DataTable
            columns={lineColumns}
            rows={invoicesDataOut}
            rowKey={(row) => row.itemId}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}
    </div>
  );
}

export default InvoicesOut;
