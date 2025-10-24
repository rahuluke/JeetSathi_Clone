"use client";

import React, { useState } from "react";

const Footer: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneCode: "+91",
    phone: "",
    studentClass: "Dropper",
    examType: "NEET",
    city: "",
    helpType: "Backlog Management",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <section className="relative w-full font-sans">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1675664533677-2f3479b85c20?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470')] bg-cover bg-center">
        <div className="absolute inset-0 bg-sky-600/80 pointer-events-none"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-white"></div>
      </div>

  <div className="relative max-w-9xl mx-auto py-10 flex items-center justify-center text-white z-20">
        <div className="w-[70%] flex justify-end">
          <form className="w-full p-6">
            <h2 className="text-center text-5xl font-bold mb-10">
              Start Your Success Journey With JEET SARTHI
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {/* Name */}
              <div>
                <label className="block text-md font-semibold mb-4">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                  placeholder="Name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-md font-semibold mb-4">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                  placeholder="Email"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-md font-semibold mb-4">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <div className="flex">
                  <input
                    name="phoneCode"
                    type="text"
                    value={formData.phoneCode}
                    onChange={handleChange}
                    className="w-16 border px-3 py-2 rounded-l bg-white text-gray-600"
                  />
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 border-t border-b border-r px-3 py-2 rounded-r bg-white text-gray-600"
                    placeholder="Phone Number"
                  />
                </div>
              </div>

              {/* Student Class */}
              <div>
                <label className="block text-md font-semibold mb-4">
                  Student Class <span className="text-red-600">*</span>
                </label>
                <select
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                >
                  <option>Dropper</option>
                  <option>Class 12</option>
                  <option>Class 11</option>
                </select>
              </div>

              {/* Exam Type */}
              <div>
                <label className="block text-md font-semibold mb-4">
                  Exam Type <span className="text-red-600">*</span>
                </label>
                <select
                  name="examType"
                  value={formData.examType}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                >
                  <option>NEET</option>
                  <option>JEE</option>
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-md font-semibold mb-4">City</label>
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                  placeholder="City"
                />
              </div>

              {/* How Can We Help */}
              <div className="col-span-2">
                <label className="block text-md font-semibold mb-4">How Can We Help?</label>
                <select
                  name="helpType"
                  value={formData.helpType}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-600"
                >
                  <option>Backlog Management</option>
                  <option>Doubt Solving</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="col-span-2 mt-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full bg-green-600 text-white font-semibold py-3 rounded"
                >
                  Send
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Footer;
