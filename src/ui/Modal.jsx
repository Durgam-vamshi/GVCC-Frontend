import React from "react";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative">
        <button
          className="absolute top-3 right-3 text-xl font-bold text-primary hover:text-accent"
          onClick={onClose}
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
