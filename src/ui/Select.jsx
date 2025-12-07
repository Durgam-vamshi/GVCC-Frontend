import React from "react";

export default function Select({ label, value, onChange, options, name }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block font-medium mb-1 text-primary">{label}</label>
      )}

      <select
        value={value}
        name={name}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-md p-2 focus:outline-none 
        focus:border-primary"
      >
        <option value="">All</option>
        {options.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
