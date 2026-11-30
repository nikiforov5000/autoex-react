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

ReactDOM.createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
