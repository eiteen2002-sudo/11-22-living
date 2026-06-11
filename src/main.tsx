import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import DigitalServicesPage from "./pages/DigitalServicesPage";
import "./index.css";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error('Root element "#root" not found in index.html');

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const Page = path === "/servicios-digitales" ? DigitalServicesPage : App;

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);
