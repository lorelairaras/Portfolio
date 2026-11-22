import React from "react";
import ReactDOM from "react-dom/client";
import "../index.css";
import "../styles/additions.css";

/** Mounts a standalone page component into #root (one per HTML entry). */
export default function mount(Page) {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <Page />
    </React.StrictMode>
  );
}
