import React from "react";
import Input from "../ui/Input";
import Select from "../ui/Select";

export default function ProductFilters({
  search,
  category,
  categories,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-md shadow-md mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
      <Input
        label="Search products"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by name"
      />

      <Select
        label="Filter by category"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        options={categories}
      />
    </div>
  );
}

