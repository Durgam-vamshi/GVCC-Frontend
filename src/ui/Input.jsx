import React from "react";

export default function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  name,
  error = "",
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block font-medium mb-1 text-primary">{label}</label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-md p-2 focus:outline-none 
        focus:border-primary"
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
