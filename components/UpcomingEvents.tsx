"use client";

import { motion } from "framer-motion";

/* ================= EVENT DATA ================= */
const EVENTS = [
  {
    title: "Wedding Expo 2026",
    date: "15 Feb 2026",
    location: "Kolkata",
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop",
    status: "Open",
  },
  {
    title: "Corporate Annual Meet",
    date: "10 Mar 2026",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2070&auto=format&fit=crop",
    status: "Limited",
  },
  {
    title: "College Cultural Fest",
    date: "25 Mar 2026",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1515169067865-5387ec356754?q=80&w=2070&auto=format&fit=crop",
    status: "Closed",
  },
];

/* ================= STATUS STYLE ================= */
const statusStyle: Record<string, string> = {
  Open: "bg-green-500/30 text-green-300",
  Limited: "bg-yellow-500/30 text-yellow-300",
  Closed: "bg-red-500/30 text-red-300",
};

/* ================= EVENT CARD ================= */
function EventCard({ event, index }: { event: any; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden
      border border-white/10 hover:border-orange-500/50 transition-all"
    >
      {/* ================= IMAGE ================= */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 w-full h-full object-cover
          transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t
          from-black/70 via-black/40 to-transparent" />

        {/* ================= GLASS CONTENT ================= */}
        <div className="absolute bottom-4 left-4 right-4
          rounded-xl bg-white/10 backdrop-blur-xl
          border border-white/20 p-4 text-white">

          <h3 className="text-lg font-bold">
            {event.title}
          </h3>

          <p className="text-sm text-gray-200 mt-1">
            📅 {event.date}
          </p>

          <p className="text-sm text-gray-200">
            📍 {event.location}
          </p>

          <button
            disabled={event.status === "Closed"}
            className={`mt-3 w-full py-2 rounded-lg text-sm font-semibold transition
            ${
              event.status === "Closed"
                ? "bg-gray-500/40 text-gray-300 cursor-not-allowed"
                : "bg-orange-500 text-black hover:bg-orange-400"
            }`}
          >
            {event.status === "Closed" ? "Booking Closed" : "Book Now"}
          </button>
        </div>

        {/* ================= STATUS BADGE ================= */}
        <span
          className={`absolute top-4 right-4 px-3 py-1 text-xs font-semibold
          rounded-full backdrop-blur-md ${statusStyle[event.status]}`}
        >
          {event.status}
        </span>
      </div>
    </motion.article>
  );
}

/* ================= MAIN SECTION ================= */
export default function UpcomingEvents() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-white">
            Upcoming <span className="text-orange-500">Events</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Experience our upcoming events designed with elegance, energy, and excellence.
          </p>
        </motion.header>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENTS.map((event, index) => (
            <EventCard key={index} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
