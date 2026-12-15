import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import DataTable from "../DataTable";
import Modal from "../Modal";
import { useInvoiceLines, useInvoicesQuery } from "../../hooks/usePharmacy";
import { useDeleteRecords } from "../../hooks/usePharmacyMutations";
import { filterBy } from "../../lib/filter";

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

function InvoicesOut({ search, setActiveSection }) {
  const { data, isPending, error, refetch } = useInvoicesQuery();
  const invoices = data?.invoicesOut ?? [];
  const rows = filterBy(invoices, search, ["id"]);

  const [openId, setOpenId] = useState(null);
  const [selected, setSelected] = useState([]);
  const remove = useDeleteRecords();

  const lines = useInvoiceLines("out", openId);
  const open = invoices.find((row) => String(row.id) === String(openId));

  const columns = [
    {
      key: "id",
      label: "Invoice",
      width: "96px",
      render: (row) => (
        <button
          type="button"
          className="link-cell"
          onClick={() => setOpenId(row.id)}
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

  const toggleRow = (id) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );

  const handleDelete = () => {
    remove.reset();
    remove.mutate(
      { target: "invoiceOut", ids: selected },
      { onSuccess: () => setSelected([]) }
    );
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Invoices Out</h1>
          <p className="page-sub">
            {rows.length} sales invoices handed to customers. Open one to see
            the lines.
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
            onClick={() => setActiveSection("createInvoiceOut")}
          >
            <FontAwesomeIcon icon={faPlus} />
            New invoice out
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
            rows={lines.data ?? []}
            rowKey={(row) => row.itemId}
            loading={lines.isPending}
            error={lines.error ? lines.error.message : null}
            onRetry={lines.refetch}
            emptyLabel="No lines on this invoice."
          />
        </Modal>
      )}
    </div>
  );
}

export default InvoicesOut;
