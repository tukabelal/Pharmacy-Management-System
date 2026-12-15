import { mockResponse } from "./mockApi";

// Every request in the app goes through here.
//
// The screens talk to a PHP API under /api/ct/. That API is not in this
// repository, so on the GitHub Pages demo there is nothing at the other end of
// the request. When the request fails, this falls back to the sample data in
// mockApi.js so the screens still render. With the real API running, the
// fallback never fires and every request goes to PHP as before.
const API_PATH = "/api/ct/";

// Fired when the API answers "loggedOut", so the app can drop the session and
// send the user back to the login screen.
export const SESSION_EXPIRED_EVENT = "pharmacy:session-expired";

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

// Every screen's data call goes through this instead of apiPost, so the
// session check lives in one place: one answer from PHP means "signed out",
// and it is turned into an error the query layer can show.
export function apiData(endpoint, body) {
  return apiPost(endpoint, body).then((result) => {
    if (result === "loggedOut") {
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
      throw new Error("The session has ended. Sign in again.");
    }
    return result;
  });
}
