// Every cache key the app uses, in one place.
//
// A list and the dialog that shows one record's lines sit under different
// roots, so invalidating one never refetches the other by accident.

export const queryKeys = {
  pharmacy: ["pharmacy"],
  invoices: ["invoices"],
  invoiceLines: (direction, invoiceId) => [
    "invoiceLines",
    direction,
    String(invoiceId),
  ],
  reportLines: (reportId) => ["reportLines", String(reportId)],
};
