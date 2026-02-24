import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// ✅ Bootstrap FIRST
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Your CSS AFTER Bootstrap
import "./index.css";
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);