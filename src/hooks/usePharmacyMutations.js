import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiData, apiPost } from "../api/client";
import { queryKeys } from "../api/queryKeys";

// The action name inserter.php expects for each kind of record.
const INSERT_ACTIONS = {
  company: "insertCompany",
  customer: "insertCustomer",
  store: "insertStore",
  supplier: "insertSupplier",
  item: "insertItem",
};

// Add a company, customer, store, supplier or item.
//
// The list that shows the new row refetches because the pharmacy key is
// invalidated. Nothing has to call a reload function afterwards.
export function useInsertRecord(recordType) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fields) =>
      apiData("inserter.php", {
        action: INSERT_ACTIONS[recordType],
        ...fields,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.pharmacy }),
  });
}

// deleter.php takes one id per request, so a selection becomes one request per
// checked row. A row PHP refuses (because another table still points at it)
// comes back as something other than "True", and that is reported as an error.
export function useDeleteRecords() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ target, ids }) => {
      const results = await Promise.all(
        ids.map((id) => apiData("deleter.php", { target, id }))
      );
      const refused = results.filter((result) => result !== "True").length;
      if (refused > 0) {
        throw new Error(
          `${refused} of ${ids.length} could not be deleted. Another record still uses ${
            refused === 1 ? "it" : "them"
          }, so delete that first.`
        );
      }
      return ids;
    },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.pharmacy }),
        queryClient.invalidateQueries({ queryKey: queryKeys.invoices }),
      ]),
  });
}

// Save a new invoice in or out, then refetch the invoice lists.
export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => apiData("insertInvoice.php", payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.invoices }),
  });
}

// Signing out drops the session and the cached records with it.
export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => apiPost("out.php"),
    onSuccess: () => queryClient.clear(),
  });
}
