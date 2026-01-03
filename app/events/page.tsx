"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";

const EVENTS = [
  {
    title: "Industry Expert Talk",
    date: "12 March 2025",
    location: "Auditorium – Block 29",
    category: "Guest Lecture",
    description:
      "An interactive session with industry leaders sharing insights on emerging technologies and career paths.",
  },
  {
    title: "Placement Preparation Workshop",
    date: "25 March 2025",
    location: "Online (Zoom)",
    category: "Workshop",
    description:
      "Focused workshop covering aptitude, technical interviews, resume building, and HR rounds.",
  },
  {
    title: "Hackathon 3.0",
    date: "10 April 2025",
    location: "Innovation Lab",
    category: "Hackathon",
    description:
      "A 24-hour hackathon encouraging students to solve real-world problems using technology.",
  },
];

export default function EventsPage() {
  return (
    <section className="relative min-h-screen px-6 py-28 bg-[#0b0f14]">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-orange-500 text-xs font-semibold uppercase tracking-widest">
            SCC Events
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
            Events & <span className="text-orange-500">Initiatives</span>
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Discover workshops, guest lectures, hackathons, and career-focused
            initiatives organized by the Student Career Committee.
          </p>
        </motion.div>

        {/* EVENTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-[#121826]/90 backdrop-blur
              border border-white/10 hover:border-orange-500/40
              transition-all p-8"
            >
              {/* Category */}
              <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs
                bg-orange-500/10 text-orange-400 font-medium">
                {event.category}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">
                {event.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {event.description}
              </p>

              {/* Meta */}
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {event.date}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  {event.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
