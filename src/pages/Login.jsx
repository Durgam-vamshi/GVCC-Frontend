


import React, { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);

      setMsg("Login Successful");

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (err) {
      setMsg(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white p-6 sm:p-8 rounded-xl shadow-md">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-[#8F0177]">
          Login
        </h2>

        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="mt-6">
          <Button text="Login" onClick={handleLogin} />
        </div>

        <p
          onClick={() => navigate("/register")}
          className="text-center mt-4 text-[#360185] cursor-pointer hover:underline"
        >
          New user? Register
        </p>

        {msg && (
          <p className="text-center mt-4 font-medium text-[#DE1A58]">
            {msg}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
