import React from "react";
import DataTable from "../DataTable";
import Modal from "../Modal";

const money = (value) =>
  Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function Reports({
  reportsForMainSearch,
  showPopup2,
  togglePopup2,
  getReportData,
  reportData,
  togglePopup3,
  showPopup3,
  setShowPopup3,
  invoicesDataIn,
  showPopup4,
  setShowPopup4,
  invoicesDataOut,
}) {
  const columns = [
    {
      key: "id",
      label: "Report",
      width: "96px",
      render: (row) => (
        <button
          type="button"
          className="link-cell"
          onClick={() => {
            togglePopup2();
            getReportData(row.id);
          }}
        >
          {row.id}
        </button>
      ),
    },
    { key: "total", label: "Invoice total (EGP)", align: "right", className: "strong" },
    { key: "date_created", label: "Date", className: "muted" },
  ];

  const reportColumns = [
    {
      key: "invId",
      label: "Invoice",
      width: "96px",
      render: (row) => (
        <button
          type="button"
          className="link-cell"
          onClick={() => togglePopup3(row.invId, row.type)}
        >
          {row.invId}
        </button>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (row) => (
        <span
          className={row.type === "in" ? "badge badge-warn" : "badge badge-ok"}
        >
          {row.type === "in" ? "In" : "Out"}
        </span>
      ),
    },
    { key: "emp_name_inv", label: "Recorded by" },
    { key: "supp_name_or_customer", label: "Supplier / customer" },
    { key: "date_created", label: "Date", className: "muted" },
    { key: "total_inv", label: "Total (EGP)", align: "right", className: "strong" },
  ];

  const inColumns = [
    { key: "itemId", label: "Item ID", width: "80px", className: "muted" },
    { key: "item_name", label: "Item", className: "strong" },
    { key: "itemCount", label: "Qty", align: "right" },
    { key: "buyPrice", label: "Buy price", align: "right" },
    { key: "total_price", label: "Line total", align: "right", className: "strong" },
  ];

  const outColumns = [
    { key: "itemId", label: "Item ID", width: "80px", className: "muted" },
    { key: "item_name", label: "Item", className: "strong" },
    { key: "itemCount", label: "Qty", align: "right" },
    { key: "salePrice", label: "Sale price", align: "right" },
    { key: "total_price", label: "Line total", align: "right", className: "strong" },
  ];

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-sub">
            {reportsForMainSearch.length} saved invoices, newest first. Open one
            to see the invoice it came from.
          </p>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={reportsForMainSearch}
          emptyLabel="No reports yet."
        />
      </div>

      {showPopup2 && (
        <Modal
          size="lg"
          title="Report"
          subtitle="Each line is one saved invoice. Open it for the items."
          onClose={togglePopup2}
        >
          <DataTable
            columns={reportColumns}
            rows={reportData}
            rowKey={(row) => `${row.type}-${row.invId}`}
            emptyLabel="No invoices in this report."
          />
        </Modal>
      )}

      {showPopup3 && (
        <Modal
          size="lg"
          title="Purchase invoice lines"
          subtitle="What was bought on this invoice."
          onClose={() => setShowPopup3(false)}
        >
          <DataTable
            columns={inColumns}
            rows={invoicesDataIn}
            rowKey={(row) => row.itemId}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}

      {showPopup4 && (
        <Modal
          size="lg"
          title="Sales invoice lines"
          subtitle="What was sold on this invoice."
          onClose={() => setShowPopup4(false)}
        >
          <DataTable
            columns={outColumns}
            rows={invoicesDataOut}
            rowKey={(row) => row.itemId}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}
    </div>
  );
}

export default Reports;
