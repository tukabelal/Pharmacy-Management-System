// The search box in the top bar narrows the list you are looking at.
//
// Each screen passes the fields it wants searched, so a company is matched on
// its name while an invoice is matched on its number.

export function filterBy(rows, search, keys) {
  const needle = search.trim().toLowerCase();
  if (!needle) return rows;
  return rows.filter((row) =>
    keys.some((key) => String(row[key] ?? "").toLowerCase().includes(needle))
  );
}
