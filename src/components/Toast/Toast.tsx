// import React from "react";

interface ToastProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

export default function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-2 rounded-lg text-white shadow-lg transition-opacity duration-300 ${
        type === "error" ? "bg-red-600" : "bg-green-600"
      }`}
    >
      {message}
      <button onClick={onClose} className="ml-3 text-white font-bold">
        ×
      </button>
    </div>
  );
}
