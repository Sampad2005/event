"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="relative min-h-screen bg-[#0b0f14] text-white overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-28">

        {/* ===================== INTRO SECTION ===================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-orange-500 text-xs font-semibold uppercase tracking-widest">
              About Us
            </span>

            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
              We Create <span className="text-orange-500">Experiences</span>,  
              Not Just Events
            </h1>

            <p className="mt-6 text-gray-400 leading-relaxed">
              We are a passionate team focused on designing, managing, and
              delivering meaningful events that connect people, ideas, and
              opportunities. Every project we take on is built with precision,
              creativity, and purpose.
            </p>
          </motion.div>

          {/* Right visual block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative h-[420px] rounded-3xl overflow-hidden
                       border border-white/10 bg-[#121826]"
          >
            <Image
              src="/image.png"
              alt="About visual"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* ===================== STORY STRIP ===================== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-32"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-orange-500">Purpose</span>
          </h2>

          <p className="mt-6 text-gray-400 leading-relaxed">
            Our purpose is to build platforms where learning, collaboration,
            and celebration come together. From corporate events to campus
            programs, we focus on delivering value, impact, and memorable
            experiences.
          </p>
        </motion.div>

        {/* ===================== TEAM IMAGE STRIP ===================== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-center text-3xl font-bold mb-12">
            The <span className="text-orange-500">People</span> Behind the Work
          </h3>

          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="min-w-[260px] h-[340px] rounded-3xl
                           overflow-hidden bg-[#121826]
                           border border-white/10"
              >
                <Image
                  src={`/gallery/${i}.png`}
                  alt="Team"
                  width={260}
                  height={340}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
