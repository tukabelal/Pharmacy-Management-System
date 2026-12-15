import React, { useState } from "react";
import DataTable from "../DataTable";
import Modal from "../Modal";
import {
  useInvoiceLines,
  useInvoicesQuery,
  useReportLines,
} from "../../hooks/usePharmacy";
import { filterBy } from "../../lib/filter";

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

function Reports({ search }) {
  const { data, isPending, error, refetch } = useInvoicesQuery();
  const reports = data?.reports ?? [];
  const rows = filterBy(reports, search, ["date_created"]);

  const [openReportId, setOpenReportId] = useState(null);
  const [openInvoice, setOpenInvoice] = useState(null);

  const reportLines = useReportLines(openReportId);
  const invoiceLines = useInvoiceLines(
    openInvoice?.direction ?? "in",
    openInvoice?.id ?? null
  );

  const columns = [
    {
      key: "id",
      label: "Report",
      width: "96px",
      render: (row) => (
        <button
          type="button"
          className="link-cell"
          onClick={() => setOpenReportId(row.id)}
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
          onClick={() =>
            setOpenInvoice({
              direction: String(row.type).toLowerCase() === "in" ? "in" : "out",
              id: row.invId,
            })
          }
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

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-sub">
            {rows.length} saved invoices, newest first. Open one to see the
            invoice it came from.
          </p>
        </div>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          rows={rows}
          loading={isPending}
          error={error ? error.message : null}
          onRetry={refetch}
          emptyLabel="No reports yet."
        />
      </div>

      {openReportId !== null && (
        <Modal
          size="lg"
          title="Report"
          subtitle="Each line is one saved invoice. Open it for the items."
          onClose={() => setOpenReportId(null)}
        >
          <DataTable
            columns={reportColumns}
            rows={reportLines.data ?? []}
            rowKey={(row) => `${row.type}-${row.invId}`}
            loading={reportLines.isPending}
            error={reportLines.error ? reportLines.error.message : null}
            onRetry={reportLines.refetch}
            emptyLabel="No invoices in this report."
          />
        </Modal>
      )}

      {openInvoice !== null && (
        <Modal
          size="lg"
          title={
            openInvoice.direction === "in"
              ? "Purchase invoice lines"
              : "Sales invoice lines"
          }
          subtitle={
            openInvoice.direction === "in"
              ? "What was bought on this invoice."
              : "What was sold on this invoice."
          }
          onClose={() => setOpenInvoice(null)}
        >
          <DataTable
            columns={openInvoice.direction === "in" ? inColumns : outColumns}
            rows={invoiceLines.data ?? []}
            rowKey={(row) => row.itemId}
            loading={invoiceLines.isPending}
            error={invoiceLines.error ? invoiceLines.error.message : null}
            onRetry={invoiceLines.refetch}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}
    </div>
  );
}

export default Reports;
