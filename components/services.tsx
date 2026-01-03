"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  Users,
  Music,
  Briefcase,
  Sparkles,
  Building2,
} from "lucide-react";

const services = [
  {
    title: "Wedding Planning",
    description:
      "End-to-end wedding planning including venue, decor, guest management, and live coordination.",
    icon: Sparkles,
  },
  {
    title: "Corporate Events",
    description:
      "Professional handling of conferences, product launches, meetings, and brand activations.",
    icon: Briefcase,
  },
  {
    title: "Concerts & Shows",
    description:
      "Large-scale concert production with stage design, sound systems, and crowd control.",
    icon: Music,
  },
  {
    title: "Private Parties",
    description:
      "Birthday parties, anniversaries, and private celebrations crafted with creativity.",
    icon: Users,
  },
  {
    title: "Venue Management",
    description:
      "Venue selection, booking, layout planning, and on-site logistics handled smoothly.",
    icon: Building2,
  },
  {
    title: "Event Scheduling",
    description:
      "Smart scheduling, vendor coordination, timelines, and real-time updates.",
    icon: CalendarCheck,
  },
];

export default function Services() {
  return (
    <section className="relative py-32 px-6">

      {/* Section background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative max-w-7xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Our <span className="text-orange-500">Services</span>
        </motion.h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Comprehensive event solutions designed to deliver unforgettable experiences.
        </p>
      </div>

      {/* Services Grid */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl p-8 bg-[#121826]/90 backdrop-blur-xl
              border border-white/10 hover:border-orange-500/50 transition-all"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition
                shadow-[0_0_40px_rgba(255,122,24,0.18)]" />

              {/* Icon */}
              <div className="relative z-10 w-12 h-12 rounded-xl bg-orange-500/15
                flex items-center justify-center mb-6">
                <Icon className="text-orange-500" size={22} />
              </div>

              {/* Content */}
              <h3 className="relative z-10 text-lg font-semibold mb-2">
                {service.title}
              </h3>
              <p className="relative z-10 text-sm text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
