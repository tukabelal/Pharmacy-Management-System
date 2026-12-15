import { mockResponse } from "./mockApi";

// Every request in the app goes through here.
//
// The screens talk to a PHP API under /api/ct/. That API is not in this
// repository, so on the GitHub Pages demo there is nothing at the other end of
// the request. When the request fails, this falls back to the sample data in
// mockApi.js so the screens still render. With the real API running, the
// fallback never fires and every request goes to PHP as before.
const API_PATH = "/api/ct/";

export function apiPost(endpoint, body) {
  return fetch(API_PATH + endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then((text) => JSON.parse(text))
    .catch((error) => {
      console.info(
        `[demo] ${endpoint} is not answering (${error.message}), using sample data`
      );
      return mockResponse(endpoint, body);
    });
}
