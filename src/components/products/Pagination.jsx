


import React from "react";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [...Array(totalPages).keys()].map((n) => n + 1);

  return (
    <div className="flex flex-wrap justify-center mt-6 gap-2 px-4">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`px-4 py-2 rounded-md text-sm sm:text-base border transition ${
            p === page
              ? "bg-primary text-white border-primary"
              : "bg-white text-primary border-primary hover:bg-secondary hover:text-white"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
