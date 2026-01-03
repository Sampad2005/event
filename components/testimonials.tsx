"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rohit Sharma",
    role: "Wedding Client",
    quote:
      "The entire event was handled flawlessly. From planning to execution, everything felt premium and stress-free.",
    initials: "RS",
  },
  {
    name: "Ananya Das",
    role: "Corporate Event Manager",
    quote:
      "Their team transformed our corporate summit into a seamless experience. Exceptional coordination and design.",
    initials: "AD",
  },
  {
    name: "Arjun Mehta",
    role: "Concert Organizer",
    quote:
      "Stage setup, crowd flow, and logistics were perfectly managed. This is event management at another level.",
    initials: "AM",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function Testimonials() {
  return (
    <section className="relative py-28 px-6 bg-[#0b0f14] overflow-hidden">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-orange-500 text-xs font-semibold tracking-widest uppercase"
          >
            Testimonials
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            Voices of <span className="text-orange-500">Trust</span>
          </motion.h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
            Feedback from clients and collaborators who have experienced our
            commitment to quality, precision, and reliability.
          </p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((item) => (
            <motion.div
              key={item.name}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="relative flex flex-col justify-between p-8 rounded-2xl
              bg-[#121826]/90 backdrop-blur
              border border-white/10
              hover:border-orange-500/30 transition-all"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-orange-500/15" />

              {/* Quote text */}
              <p className="relative z-10 text-gray-300 text-sm leading-relaxed">
                “{item.quote}”
              </p>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-orange-500/15 text-orange-500
                  flex items-center justify-center font-semibold">
                  {item.initials}
                </div>

                <div>
                  <h4 className="text-white font-medium text-sm">
                    {item.name}
                  </h4>
                  <p className="text-gray-500 text-xs tracking-wide">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
