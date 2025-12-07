
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useProduct } from "../context/ProductContext";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Select from "../ui/Select";
import { validateEnquiry } from "../../utils/validators";

const Home = () => {
  const { selectedProduct, setSelectedProduct } = useProduct();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    api
      .get("/products/categories")
      .then((res) => setCategories(res.data || []))
      .catch((err) => console.error("Category fetch error:", err));
  }, []);

  const fetchProducts = async () => {
    try {
      console.log("Fetching products with:", { search, category, page });

      const res = await api.get("/products", {
        params: { search, category, page, limit: 5 },
      });

      setProducts(res.data.products || []);
      setMeta(res.data.meta || { page, totalPages: 1 });
    } catch (err) {
      console.error("API error:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, category, page]);

  const handleSelectProduct = async (productId) => {
    try {
      const res = await api.get(`/products/${productId}`);
      setSelectedProduct(res.data);
      setEnquiryOpen(true);
    } catch (err) {
      console.error("Failed to fetch product:", err);
    }
  };

 
  const handleSubmitEnquiry = async () => {
    const errs = validateEnquiry(form);
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    try {
      await api.post("/enquiries", {
        ...form,
        product_id: selectedProduct?.id,
      });

      setStatusMsg("Enquiry submitted successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatusMsg("Failed to submit enquiry.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-primary mb-4">Products</h1>

      {/* Search + Category Filter */}
      <div className="flex gap-4 mb-4 flex-wrap items-end">
        <div className="w-full sm:w-1/2">
          <Input
            placeholder="Search by name"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="w-full sm:w-1/3">
          <Select
            label="Filter by category"
            options={categories}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-md p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={p.image_url}
              alt={p.name}
              className="w-full h-48 object-cover mb-2 rounded"
            />
            <h2 className="text-xl font-semibold mb-1">{p.name}</h2>
            <p className="text-gray-600 mb-2">{p.short_desc}</p>
            <p className="font-bold mb-2">${p.price}</p>

            <Button onClick={() => handleSelectProduct(p.id)}>Enquire</Button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <Button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </Button>

        <p className="text-center font-medium">
          Page {meta.page} of {meta.totalPages}
        </p>

        <Button
          disabled={page >= meta.totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>

      {/* Enquiry Modal */}
      <Modal open={enquiryOpen} onClose={() => setEnquiryOpen(false)}>
        {selectedProduct && (
          <div>
            <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>

            <img
              src={selectedProduct.image_url}
              alt={selectedProduct.name}
              className="w-full h-64 object-cover mb-4 rounded"
            />

            <p className="mb-4">{selectedProduct.long_desc}</p>

            {statusMsg && <p className="text-green-600 mb-2">{statusMsg}</p>}

            <Input
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
            />

            <Input
              label="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />

            <Input
              label="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <Input
              label="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              error={errors.message}
            />

            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={handleSubmitEnquiry}>Submit</Button>
              <Button onClick={() => setEnquiryOpen(false)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Home;
