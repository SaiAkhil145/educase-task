import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [form, setForm] = useState({
    
    name: "Marry Doe",
    phone: "9876543210",
    email: "marrydoe@gmail.com",
    password: "12345678",
    company: "PopX",
    agency: "yes",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100">
      <div className="w-90 h-[640px] bg-white rounded shadow-lg flex flex-col justify-between p-6">

        {/* Heading */}
        <div>
          <h2 className="font-bold text-2xl text-gray-800 mb-6">
            Create your <br /> PopX account
          </h2>

          <div className="flex flex-col gap-5">

            {/* Full Name */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
                Full Name*
              </label>
              <input
                id="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
                Phone number*
              </label>
              <input
                id="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
                Email address*
              </label>
              <input
                id="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
                Password*
              </label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* Company */}
            <div className="relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600">
                Company name
              </label>
              <input
                id="company"
                value={form.company}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            {/* Agency */}
            <div>
              <p className="text-sm font-medium mb-2">
                Are you an Agency? <span className="text-red-500">*</span>
              </p>

              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="agency"
                    value="yes"
                    checked={form.agency === "yes"}
                    onChange={(e) =>
                      setForm({ ...form, agency: e.target.value })
                    }
                    className="accent-blue-600"
                  />
                  Yes
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="agency"
                    value="no"
                    checked={form.agency === "no"}
                    onChange={(e) =>
                      setForm({ ...form, agency: e.target.value })
                    }
                    className="accent-blue-500"
                  />
                  No
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Button */}
        <button className="bg-linear-to-r from-blue-600 to-blue-500 text-white py-2 rounded-md font-medium cursor-pointer hover:scale-105 transition-all duration-300"
        onClick={()=>navigate('/profile')}>
          Create Account
        </button>

      </div>
    </div>
  );
};

export default Register;