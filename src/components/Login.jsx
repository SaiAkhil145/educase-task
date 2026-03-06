import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100">

      {/* Mobile container */}
      <div className="w-90 h-160 bg-white shadow-lg rounded-lg flex flex-col p-6">

        {/* Heading */}
        <div className="space-y-2">
          <h2 className="font-bold text-2xl text-gray-800">
            Signin to your <br /> PopX account
          </h2>

          <p className="text-gray-400 text-sm w-60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-5 mt-6">

          {/* Email */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Login Button */}
          <button
            className="bg-linear-to-r from-blue-600 to-blue-500 text-white py-2 rounded-md font-medium cursor-pointer hover:scale-105 transition-all duration-300"
            onClick={()=>navigate("/profile")}
          >
            Login
          </button>

        </div>

      </div>
    </div>
  );
};

export default Login;