"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/* -------------------- CREW IMAGES -------------------- */
const images = [
  "/image.png",
  "/image.png",
  "/image.png",
  "/image.png",
  
];

export default function TeamSlider() {
  return (
    <section className="pt-16 pb-28 bg-[#0b0f14] text-white overflow-hidden">
        
      <div className="max-w-6xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Our <span className="text-orange-500">Team</span>
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            The people behind seamless planning and unforgettable experiences.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-24 bg-white/20" />
            <span className="h-2 w-6 rounded-full bg-orange-500" />
            <span className="h-px w-24 bg-white/20" />
          </div>
        </div>

      </div>

      {/* ================= SLIDER ================= */}
      <div className="relative">

        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10
                        bg-gradient-to-r from-[#0b0f14] to-transparent" />

        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10
                        bg-gradient-to-l from-[#0b0f14] to-transparent" />

        <motion.div
          className="flex gap-8 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40,
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {[...images, ...images].map((src, i) => (
            <div
              key={i}
              className="min-w-[260px] h-[360px]
                         rounded-3xl overflow-hidden
                         bg-[#121826]
                         border border-white/10
                         hover:border-orange-500/40
                         transition"
            >
              <Image
                src={src}
                alt="Crew member"
                width={260}
                height={360}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
