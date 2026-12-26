import { Toaster } from "react-hot-toast";
import { createRoot } from "react-dom/client";

import "./styles/globals.css";
import "./styles/theme.css";
import "./styles/animations.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 2500,
        style: {
          background: "#111827",
          color: "#fff",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "14px",
        },
      }}
    />
  </>
);