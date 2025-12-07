
import React from "react";

const Button = ({ text, onClick, disabled, children }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full py-2 mt-4 rounded-md transition font-semibold
        ${disabled ? "bg-gray-400 cursor-not-allowed" : "bg-[#360185] hover:bg-[#8F0177] text-white"}
      `}
    >
      {text || children}
    </button>
  );
};

export default Button;
