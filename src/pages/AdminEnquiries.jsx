

import React, { useEffect, useState } from "react";
import api from "../../src/services/api";

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);

  const fetchEnquiries = async () => {
    try {
      const res = await api.get("/enquiries");
      setEnquiries(res.data.enquiries);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Admin Enquiries
      </h1>

      <div className="overflow-x-auto rounded-md shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-3 py-2 border">ID</th>
              <th className="px-3 py-2 border">Product</th>
              <th className="px-3 py-2 border">Name</th>
              <th className="px-3 py-2 border">Email</th>
              <th className="px-3 py-2 border">Phone</th>
              <th className="px-3 py-2 border">Message</th>
              <th className="px-3 py-2 border">Date</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.map((e, index) => (
              <tr
                key={e.id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}
              >
                <td className="px-3 py-2 border text-sm">{e.id}</td>
                <td className="px-3 py-2 border text-sm">
                  {e.product_name || "N/A"}
                </td>
                <td className="px-3 py-2 border text-sm">{e.name}</td>
                <td className="px-3 py-2 border text-sm">{e.email}</td>
                <td className="px-3 py-2 border text-sm">{e.phone}</td>
                <td className="px-3 py-2 border text-sm max-w-xs break-words">
                  {e.message}
                </td>
                <td className="px-3 py-2 border text-sm">
                  {new Date(e.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminEnquiries;
