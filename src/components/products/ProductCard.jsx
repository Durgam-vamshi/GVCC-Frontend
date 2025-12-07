

import React from "react";

export default function ProductCard({ product, onSelect }) {
  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-xl transition-all duration-200
                 w-full max-w-sm mx-auto"
      onClick={() => onSelect(product)}
    >
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-40 sm:h-48 object-cover rounded-md mb-3"
      />

      <h3 className="text-lg sm:text-xl font-semibold text-primary">
        {product.name}
      </h3>

      <p className="text-sm sm:text-base text-gray-600 mt-1 line-clamp-2">
        {product.short_desc}
      </p>

      <p className="text-accent font-bold mt-3 text-base sm:text-lg">
        ${product.price}
      </p>
    </div>
  );
}
