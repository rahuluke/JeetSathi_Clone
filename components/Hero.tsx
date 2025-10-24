"use client";

import React, { useState } from "react";

const Hero: React.FC = () => {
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
     <div className="absolute inset-0 bg-[url('https://jeetsarthi.com/wp-content/uploads/2025/09/hero-image-web.webp')] bg-cover bg-center">

  <div className="absolute inset-0 bg-sky-600/80"></div>


  <div className="relative z-10 flex items-center justify-center h-full text-white">
  </div>
</div>

      <div className=" relative max-w-6xl mx-auto  py-10 flex">
     
        <div className=" w-[70%] text-white pl-10">
          <h1 className="text-5xl font-extrabold leading-tight mt-30 drop-shadow-lg">
            Secure Your Dream
            <br />
            Rank in NEET & JEE with
            <br />
            JEET SARTHI
          </h1>

          <p className="text-lg opacity-90 mb-6 mt-8">Powered by Shiksha Nation</p>

          <div className="mt-6 border-t border-white/30 pt-6 max-w-lg">
            <p className="text-lg text-white/90">Personalized One-on-One Mentorship from IITians & Doctors Who we Already Cracked It </p>
          </div>
        </div>

        
        <div className="w-[70%] relative max-w-12xl mx-auto py-10 flex items-center justify-center text-white z-20">
          <form className="w-full  p-6">
            <h2 className="text-3xl font-bold mb-4 mb-10 ">Book your FREE First Session</h2>

             <div className="grid grid-cols-2 gap-3">
          
             <div>
                <label className="block text-md font-semibold mb-4">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
                  placeholder="Name"
                />
              </div>

    
              <div>
                <label className="block text-md font-semibold mb-4">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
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
                    className="w-13 border px-3 py-2 rounded-l bg-white text-gray-500"
                  />
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 border-t border-b border-r px-1 py-2 rounded-r bg-white text-gray-500"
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
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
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
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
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
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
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
                  className="w-full border px-3 py-2 rounded bg-white text-gray-500"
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

export default Hero;
