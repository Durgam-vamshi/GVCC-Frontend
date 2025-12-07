

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    setOpen(false);
  };

  return (
    <nav className="bg-[#360185] text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">

        <h1
          className="text-xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          GMCC
        </h1>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          {token && (
            <>
              <Link to="/" className="hover:text-[#F4B342]">Home</Link>
              <Link to="/products" className="hover:text-[#F4B342]">Products</Link>
            </>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="bg-[#DE1A58] px-4 py-2 rounded hover:bg-[#F4B342] hover:text-[#360185] transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border border-white px-4 py-2 rounded hover:bg-white hover:text-[#360185] transition"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-[#DE1A58] px-4 py-2 rounded hover:bg-[#F4B342] hover:text-[#360185] transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#4A039F] px-4 py-4 space-y-4 text-center animate-fade">
          {token && (
            <>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="block hover:text-[#F4B342]"
              >
                Home
              </Link>

              <Link
                to="/products"
                onClick={() => setOpen(false)}
                className="block hover:text-[#F4B342]"
              >
                Products
              </Link>
            </>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block bg-[#DE1A58] px-4 py-2 rounded hover:bg-[#F4B342] hover:text-[#360185]"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="block border border-white px-4 py-2 rounded hover:bg-white hover:text-[#360185]"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="block w-full bg-[#DE1A58] px-4 py-2 rounded hover:bg-[#F4B342] hover:text-[#360185]"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
