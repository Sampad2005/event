"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  CalendarDays,
  GraduationCap,
  Mic,
  Building2,
} from "lucide-react";

const SERVICES = [
  {
    title: "Career Guidance",
    description:
      "Personalized career mentoring sessions to help students identify goals and industry pathways.",
    icon: GraduationCap,
  },
  {
    title: "Placement Preparation",
    description:
      "Focused training for aptitude, technical interviews, HR rounds, and resume building.",
    icon: Briefcase,
  },
  {
    title: "Industry Interaction",
    description:
      "Guest lectures, expert talks, and panel discussions with industry professionals.",
    icon: Mic,
  },
  {
    title: "Workshops & Bootcamps",
    description:
      "Hands-on workshops on emerging technologies and in-demand industry skills.",
    icon: CalendarDays,
  },
  {
    title: "Student Mentorship",
    description:
      "Peer-to-peer and senior mentorship programs to guide students throughout their journey.",
    icon: Users,
  },
  {
    title: "Corporate Collaboration",
    description:
      "Industry partnerships, campus hiring drives, and institutional collaborations.",
    icon: Building2,
  },
];

export default function ServicesPage() {
  return (
    <section className="relative min-h-screen px-6 py-28 bg-[#0b0f14]">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-orange-500 text-xs font-semibold uppercase tracking-widest">
            What We Do
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
            Our <span className="text-orange-500">Services</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            We empower students with structured initiatives focused on career
            readiness, industry exposure, and professional growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl p-8 bg-[#121826]/90 backdrop-blur
                border border-white/10 hover:border-orange-500/40 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center mb-6">
                  <Icon className="text-orange-500" size={22} />
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
