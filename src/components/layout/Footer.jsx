


import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-xs sm:text-sm">
          © {new Date().getFullYear()}
        </p>

        <p className="text-blue-400 mt-2 text-sm sm:text-base font-medium">
          Developed by Vamshi Durgam
        </p>
      </div>
    </footer>
  );
}
