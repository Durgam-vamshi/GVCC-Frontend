import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

export default function AdminNavbar() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 text-white p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <Link
          to="/admin/enquiries"
          className="text-lg sm:text-xl font-bold hover:text-blue-400 transition"
        >
          Admin Dashboard
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-md hover:bg-red-600 transition text-sm sm:text-base"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}
