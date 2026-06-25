"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });

  const SubmitAction = (e) => {
    e.preventDefault();

    console.log("Form Submitted ✅");
    console.log("Name:", formData.name);
    console.log("Email:", formData.email);
    console.log("Comment:", formData.comment);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  return (
    <div className="bg-white">
      <section className="mb-6 card bg-gradient-to-b from-rose-50 to-orange-50 shadow-[0_4px_6px_-4px_rgb(240_103_174_/_75%)] hover:shadow-[0_6px_12px_-4px_rgb(240_103_174_/_85%)] transition-shadow duration-300 rounded-2xl p-8 w-[350px] mx-auto mt-10 border border-rose-100">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          CONTACT US
        </h1>

        <h3 className="text-center text-gray-600 mb-6">
          Feel free to reach out for collaborations 👋
        </h3>

        <form onSubmit={SubmitAction} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-gray-700 font-semibold mb-1"
            >
              Enter Your Name
            </label>

            <input
              onChange={handleChange}
              value={formData.name}
              type="text"
              id="name"
              placeholder="Nida Ashiq"
              className="w-full px-3 py-2 border border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-semibold mb-1"
            >
              Enter Your Email
            </label>

            <input
              onChange={handleChange}
              value={formData.email}
              type="email"
              id="email"
              placeholder="nida@example.com"
              className="w-full px-3 py-2 border border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label
              htmlFor="comment"
              className="block text-gray-700 font-semibold mb-1"
            >
              Enter Your Comment
            </label>

            <textarea
              onChange={handleChange}
              value={formData.comment}
              id="comment"
              placeholder="Write your message here..."
              rows="3"
              className="w-full px-3 py-2 border border-rose-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-rose-400 to-orange-400 text-white font-semibold py-2 rounded-lg hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}