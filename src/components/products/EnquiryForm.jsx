


import React, { useState } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { validateEnquiry } from "../../utils/validators";
import api from "../../services/api";

export default function EnquiryForm({ open, onClose, product }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const validation = validateEnquiry(form);
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    setSuccess("");

    try {
      await api.post("/enquiries", {
        product_id: product?.id || null,
        ...form,
      });

      setSuccess("Enquiry submitted successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSuccess("Failed to submit enquiry.");
    }

    setLoading(false);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="w-full max-w-md mx-auto p-4 sm:p-6">

        <h2 className="text-xl sm:text-2xl font-semibold text-primary mb-3">
          Enquire About
        </h2>

        <p className="font-medium mb-4 text-base sm:text-lg">
          <span className="text-secondary">{product?.name}</span>
        </p>

        <div className="space-y-4">
          <Input
            name="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            name="email"
            label="Email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            name="phone"
            label="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <Input
            name="message"
            label="Message"
            value={form.message}
            onChange={handleChange}
            error={errors.message}
          />
        </div>

        {success && (
          <p className="text-green-600 mt-3 text-sm sm:text-base">{success}</p>
        )}

        <div className="mt-5 flex justify-end">
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Submitting..." : "Submit Enquiry"}
          </Button>
        </div>

      </div>
    </Modal>
  );
}
