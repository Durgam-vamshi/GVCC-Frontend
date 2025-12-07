

import React from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

export default function ProductDetailsModal({ open, product, onClose, onEnquire }) {
  if (!product) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <div className="w-full max-w-lg mx-auto p-4 sm:p-6">

        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-56 sm:h-72 object-cover rounded-md"
        />

        <h2 className="text-2xl sm:text-3xl font-semibold text-primary mt-4">
          {product.name}
        </h2>

        <p className="text-gray-700 mt-3 text-sm sm:text-base leading-relaxed">
          {product.long_desc}
        </p>

        <p className="text-accent font-bold text-xl sm:text-2xl mt-4">
          ${product.price}
        </p>

        <div className="mt-6 flex justify-end">
          <Button onClick={() => onEnquire(product)}>
            Enquire
          </Button>
        </div>

      </div>
    </Modal>
  );
}
