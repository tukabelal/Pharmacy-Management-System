import { useQuery } from "@tanstack/react-query";

import { apiData } from "../api/client";
import { queryKeys } from "../api/queryKeys";

const asList = (value) => (Array.isArray(value) ? value : []);

// pharmacy.php answers with five lists in one request. The dashboard and the
// five record screens all read them from this one cache entry, so switching
// between Companies, Customers, Inventory, Items and Suppliers costs nothing.
export function usePharmacyQuery() {
  return useQuery({
    queryKey: queryKeys.pharmacy,
    queryFn: () => apiData("pharmacy.php"),
    select: (data) => ({
      companies: asList(data?.comps),
      stores: asList(data?.store),
      items: asList(data?.item),
      suppliers: asList(data?.supplier),
      customers: asList(data?.customer),
    }),
  });
}

// invoices.php answers with both invoice lists, the next free id for each, and
// the saved reports.
export function useInvoicesQuery() {
  return useQuery({
    queryKey: queryKeys.invoices,
    queryFn: () => apiData("invoices.php"),
    select: (data) => ({
      invoicesIn: asList(data?.invoicesIn),
      invoicesOut: asList(data?.invoicesOut),
      reports: asList(data?.reports),
      nextInvoiceInId: Number(data?.invoiceInMaxId) || 1,
      nextInvoiceOutId: Number(data?.invoiceOutMaxId) || 1,
    }),
  });
}

// The lines behind one invoice. The dialog passes the id it opened, so the
// request only fires once there is an invoice to ask about.
export function useInvoiceLines(direction, invoiceId) {
  const hasInvoice = invoiceId !== null && invoiceId !== undefined;

  return useQuery({
    queryKey: queryKeys.invoiceLines(direction, invoiceId),
    queryFn: () =>
      apiData(
        "invoiceDataGetter.php",
        direction === "in"
          ? { action: "in", invoiceInId: invoiceId }
          : { action: "out", invoiceOutId: invoiceId }
      ),
    enabled: hasInvoice,
    select: asList,
  });
}

// The invoices one saved report points at.
export function useReportLines(reportId) {
  const hasReport = reportId !== null && reportId !== undefined;

  return useQuery({
    queryKey: queryKeys.reportLines(reportId),
    queryFn: () => apiData("reportDataGetter.php", { id: reportId }),
    enabled: hasReport,
    select: asList,
  });
}
