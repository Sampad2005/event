
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { TrendingUp, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 overflow-hidden pt-20">

      {/* Background Grid & Glow */}
      <div className="absolute inset-0 bg-[#0b0f14]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT: TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            v2.0 is live · Smart Event Planning
          </span>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight">
            Student <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Career
            </span>
            , Committee
          </h1>

          <p className="mt-6 text-gray-400 max-w-xl mx-auto lg:mx-0">
            Plan, manage, and execute unforgettable events with real-time
            coordination, analytics, and automation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl bg-orange-500 text-black font-semibold
              hover:scale-105 transition"
            >
              Book an Event
            </Link>

            <Link
              href="/events"
              className="px-8 py-4 rounded-xl border border-white/10
              hover:bg-white/5 transition"
            >
              Explore Events →
            </Link>
          </div>
        </motion.div>

        {/* RIGHT: IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Glow behind image */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/30 to-purple-500/30 blur-2xl rounded-[2rem] opacity-50" />

          <div className="relative rounded-3xl overflow-hidden border border-white/10
            shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          >
            <Image
              src="/image.png"   // <-- put your image in /public
              alt="Event Management"
              width={800}
              height={600}
              priority
              className="object-cover w-full h-full"
            />
          </div>

          {/* Floating Card 1: Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="hidden md:flex absolute -left-8 top-12 p-4 rounded-2xl bg-[#121826]/90 backdrop-blur-md border border-white/10 shadow-xl items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-400">Growth</p>
              <p className="text-lg font-bold text-white">+240%</p>
            </div>
          </motion.div>

          {/* Floating Card 2: Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="hidden md:block absolute -right-6 bottom-12 p-4 rounded-2xl bg-[#121826]/90 backdrop-blur-md border border-white/10 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#121826]" />
                ))}
              </div>
              <span className="text-xs font-medium text-gray-300">+2k joined</span>
            </div>
            <div className="flex items-center gap-2 text-orange-400 text-xs font-medium">
              <Star size={12} fill="currentColor" />
              <span>Top Rated Agency</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
