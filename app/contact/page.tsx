"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="relative min-h-screen px-6 py-28 bg-[#0b0f14]">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-orange-500 text-xs font-semibold uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact <span className="text-orange-500">Us</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Have questions, suggestions, or collaboration ideas? We would love
            to hear from you.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-orange-500" />
              <p className="text-gray-300">scc@lpu.co.in</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-orange-500" />
              <p className="text-gray-300">+91 9XXXXXXXXX</p>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-orange-500" />
              <p className="text-gray-300">
                School of CSE, Lovely Professional University
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-[#121826]/90 backdrop-blur
            border border-white/10 p-8 space-y-6"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg bg-[#0b0f14] border border-white/10 text-white outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg bg-[#0b0f14] border border-white/10 text-white outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-[#0b0f14] border border-white/10 text-white outline-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-orange-500 text-black font-semibold hover:scale-[1.02] transition"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
