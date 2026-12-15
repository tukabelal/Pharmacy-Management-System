import React from "react";

// One table for every list screen. The checkbox column keeps the row id on the
// input, because the delete handlers read the checked boxes by id.
function DataTable({
  columns,
  rows,
  rowKey = "id",
  selectable = false,
  checkboxClass,
  emptyLabel = "No data available.",
  onRowClick,
}) {
  const keyOf =
    typeof rowKey === "function" ? rowKey : (row) => String(row[rowKey]);
  const cellClass = (column) =>
    [column.align === "right" ? "num" : "", column.className || ""]
      .join(" ")
      .trim();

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
          {rows.length === 0 ? (
            <tr>
              <td
                className="empty"
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                {emptyLabel}
              </td>
            </tr>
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
                      className={checkboxClass}
                      aria-label={`Select ${row.id}`}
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
