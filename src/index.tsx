// Self-hosted fonts (latin + cyrillic subsets are picked by unicode-range).
import "@fontsource-variable/inter";
import "@fontsource-variable/montserrat";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error('Root element "#root" not found');
}

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production pages are pre-rendered (scripts/prerender.mjs) and only need
// hydrating; the dev server serves the empty template and renders from scratch.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
