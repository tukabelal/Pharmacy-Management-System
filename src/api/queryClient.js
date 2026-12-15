import { QueryClient } from "@tanstack/react-query";

// One cache for the whole app.
//
// Screens read through useQuery, so a write only has to invalidate a key and
// every list built from that key refetches. Nothing reloads the page.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // The demo data does not change on the server behind our back, and the
      // tables are refetched whenever a write invalidates them.
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
    mutations: {
      // A failed write should tell the person straight away, not retry quietly.
      retry: 0,
    },
  },
});
