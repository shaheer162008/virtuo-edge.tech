'use client'
import React, { useState } from "react";
import { HiOutlineMail } from 'react-icons/hi';
import { FiPhone } from 'react-icons/fi';
import { GoLocation } from 'react-icons/go';

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    try {
      const res = await fetch("/api/contactform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess("Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setSuccess("Failed to send message.");
      }
    } catch {
      setSuccess("Failed to send message.");
    }
    setLoading(false);
  };

  return (
    <section className="bg-[#0f1419] text-white py-16 md:py-20 px-4 md:px-6 lg:px-12" id="contact">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 md:mb-6">Get In Touch</h2>
        <p className="text-center text-gray-400 mb-10 md:mb-12 max-w-2xl mx-auto text-sm md:text-base">
          Have a project in mind or just want to say hello? Reach out to us.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
          {/* Contact Form */}
          <form
            className="bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-xl md:rounded-2xl border border-white/10 shadow-xl"
            onSubmit={handleSubmit}
          >
            <div className="mb-5 md:mb-6">
              <label htmlFor="name" className="block text-xs md:text-sm mb-2 font-medium text-gray-200">Name</label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full p-2.5 md:p-3 bg-transparent border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#135ACD] text-sm md:text-base transition-all"
                required
              />
            </div>
            <div className="mb-5 md:mb-6">
              <label htmlFor="email" className="block text-xs md:text-sm mb-2 font-medium text-gray-200">Email</label>
              <input
                type="email"
                id="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full p-2.5 md:p-3 bg-transparent border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#135ACD] text-sm md:text-base transition-all"
                required
              />
            </div>
            <div className="mb-5 md:mb-6">
              <label htmlFor="message" className="block text-xs md:text-sm mb-2 font-medium text-gray-200">Message</label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Your message..."
                className="w-full p-2.5 md:p-3 bg-transparent border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#135ACD] text-sm md:text-base resize-none transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto bg-gradient-to-r from-[#135ACD] to-[#1a6dd4] px-6 md:px-8 py-2.5 md:py-3 rounded-lg md:rounded-xl font-bold text-sm md:text-base hover:shadow-lg hover:shadow-[#135ACD]/40 transition-all active:scale-95"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {success && (
              <p className={`mt-4 text-center text-xs md:text-sm font-medium ${success.includes("success") ? "text-green-400" : "text-red-400"}`}>
                {success}
              </p>
            )}
          </form>

          {/* Contact Info */}
          <div className="flex flex-col justify-center gap-6 md:gap-8">
            <div className="flex items-start gap-4">
              <HiOutlineMail className="text-[#FFFFFF] w-5 h-5 md:w-6 md:h-6 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-gray-400 text-xs md:text-sm font-medium mb-1">Email</p>
                <a href="mailto:info@virtuoedge.tech" className="text-white font-medium text-sm md:text-base hover:text-[#135ACD] transition-colors break-all">
                  info@virtuoedge.tech
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FiPhone className="text-[#FFFFFF] w-5 h-5 md:w-6 md:h-6 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-gray-400 text-xs md:text-sm font-medium mb-1">Phone</p>
                <a href="tel:+923390046730" className="text-white font-medium text-sm md:text-base hover:text-[#135ACD] transition-colors">
                  +92 339 0046730
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <GoLocation className="text-[#FFFFFF] w-5 h-5 md:w-6 md:h-6 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-gray-400 text-xs md:text-sm font-medium mb-1">Office</p>
                <p className="text-white font-medium text-sm md:text-base">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
