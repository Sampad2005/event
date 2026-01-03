"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

const stats = [
  { title: "Events Managed", value: 1250, suffix: "+" },
  { title: "Happy Clients", value: 980, suffix: "+" },
  { title: "Cities Covered", value: 35, suffix: "+" },
  { title: "Success Rate", value: 99, suffix: "%" },
  { title: "Events Organized", value: 50, suffix: "+" },
  { title: "Students Placed", value: 1200, suffix: "+" },
  { title: "Active Members", value: 500, suffix: "+" },
  { title: "Industry Partners", value: 100, suffix: "+" },
];

const memoryImages = [
  "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2073&auto=format&fit=crop",
];

// Animated Counter Component
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
  }, [springValue]);

  return (
    <span className="text-orange-500">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % memoryImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 px-6 bg-[#0a0f1a]">
      {/* Increased space-y-32 creates significant breathing room between sections */}
      <div className="max-w-7xl mx-auto space-y-32">

        {/* ================= MEMORIES SECTION ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl border border-white/10 bg-[#121826] p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-orange-500">Memories</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Capturing unforgettable moments from our events, celebrations, and success stories.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {memoryImages.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className={`relative h-48 rounded-2xl overflow-hidden border-2 transition-colors duration-500
                ${active === i ? "border-orange-500" : "border-transparent"}`}
              >
                <img
                  src={img}
                  alt="Event memory"
                  className="w-full h-full object-cover"
                />
                {active === i && (
                  <div className="absolute inset-0 bg-orange-500/10 animate-pulse" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ================= VISUAL DIVIDER ================= */}
        <div className="flex justify-center items-center">
            <div className="h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* ================= STATS GRID SECTION ================= */}
        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Impact by the Numbers</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl p-8 bg-[#121826]/80 backdrop-blur-xl
                border border-white/5 hover:border-orange-500/40 transition-all duration-300 shadow-2xl"
              >
                <span className="block w-12 h-1 bg-orange-500 rounded-full mb-6 group-hover:w-20 transition-all" />

                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-semibold">
                  {item.title}
                </p>

                <h3 className="mt-3 text-5xl font-black text-white tracking-tight">
                  <Counter value={item.value} suffix={item.suffix} />
                </h3>

                <p className="mt-4 text-[10px] text-gray-600 uppercase tracking-widest">
                  Verified Data 2024
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}