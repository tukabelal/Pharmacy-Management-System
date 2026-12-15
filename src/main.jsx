import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./Components/error";
import { BrowserRouter } from "react-router-dom";

// On GitHub Pages the app is served from /Pharmacy-Management-System/, so the
// router has to be told about that prefix or no route matches.
const basename =
  import.meta.env.BASE_URL === "/"
    ? "/"
    : import.meta.env.BASE_URL.replace(/\/$/, "");

createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <StrictMode>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
    </StrictMode>
  </ErrorBoundary>
);
