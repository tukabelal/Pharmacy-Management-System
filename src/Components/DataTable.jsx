import React from "react";

// One table for every list screen.
//
// The screen that owns the list also owns the selection: it passes the ids that
// are checked and the function that toggles one row, so a delete knows exactly
// which rows were chosen without reading the DOM. Loading and error states are
// rows in the same table, so a slow or failing request never looks like an
// empty table.
function DataTable({
  columns,
  rows,
  rowKey = "id",
  selectable = false,
  selectedIds,
  onToggleRow,
  emptyLabel = "No data available.",
  loading = false,
  error = null,
  onRetry,
  onRowClick,
}) {
  const keyOf =
    typeof rowKey === "function" ? rowKey : (row) => String(row[rowKey]);
  const cellClass = (column) =>
    [column.align === "right" ? "num" : "", column.className || ""]
      .join(" ")
      .trim();
  const spanAll = columns.length + (selectable ? 1 : 0);
  const isSelected = (row) =>
    Boolean(selectedIds) && selectedIds.includes(String(row.id));

  const stateRow = (content) => (
    <tr>
      <td className="empty" colSpan={spanAll}>
        {content}
      </td>
    </tr>
  );

  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            {selectable && <th className="check" aria-label="Select row" />}
            {columns.map((column) => (
              <th
                key={column.key}
                className={cellClass(column)}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {error ? (
            stateRow(
              <span className="table-state">
                <span>{error}</span>
                {onRetry && (
                  <button type="button" className="btn btn-sm" onClick={onRetry}>
                    Try again
                  </button>
                )}
              </span>
            )
          ) : loading ? (
            stateRow(
              <span className="table-state">
                <span className="spinner" aria-hidden="true" />
                <span>Loading…</span>
              </span>
            )
          ) : rows.length === 0 ? (
            stateRow(emptyLabel)
          ) : (
            rows.map((row) => (
              <tr
                key={keyOf(row)}
                className={onRowClick ? "is-clickable" : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {selectable && (
                  <td className="check">
                    <input
                      type="checkbox"
                      id={row.id}
                      aria-label={`Select ${row.id}`}
                      checked={isSelected(row)}
                      onChange={() => onToggleRow?.(String(row.id))}
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} className={cellClass(column)}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
