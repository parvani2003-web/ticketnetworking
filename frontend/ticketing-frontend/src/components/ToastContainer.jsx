import React from "react";
import { Toaster } from "react-hot-toast";

const ToastContainer = () => (
  <Toaster
    position="top-right"
    toastOptions={{
      style: {
        borderRadius: "12px",
        background: "#fff",
        color: "#333",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        fontSize: "0.95rem",
      },
      success: { iconTheme: { primary: "#22c55e", secondary: "#fff" } },
      error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
    }}
  />
);

export default ToastContainer;
