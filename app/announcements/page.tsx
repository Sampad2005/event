"use client";
import { motion } from "framer-motion";

const announcements = [
  {
    id: 1,
    title: "Platform Update v2.0 Released",
    category: "Product Update",
    date: "Oct 24, 2023",
    excerpt: "We are thrilled to announce the release of version 2.0, featuring a complete UI overhaul and performance improvements.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    id: 2,
    title: "Maintenance Scheduled for Nov 1st",
    category: "Maintenance",
    date: "Oct 20, 2023",
    excerpt: "Scheduled maintenance will take place on November 1st from 2:00 AM to 4:00 AM UTC to upgrade our database infrastructure.",
    color: "bg-yellow-500/10 text-yellow-500",
  },
  {
    id: 3,
    title: "New Security Features Added",
    category: "Security",
    date: "Oct 15, 2023",
    excerpt: "Two-factor authentication and enhanced audit logs are now available for all enterprise customers.",
    color: "bg-green-500/10 text-green-500",
  },
  {
    id: 4,
    title: "Q4 Roadmap Overview",
    category: "Company News",
    date: "Oct 10, 2023",
    excerpt: "Here is a look at what we are building in the final quarter of the year, focusing on collaboration tools.",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    id: 5,
    title: "Community Meetup in London",
    category: "Events",
    date: "Oct 05, 2023",
    excerpt: "Join us for our first in-person community meetup in London. Connect with other developers and the core team.",
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    id: 6,
    title: "API Rate Limit Adjustments",
    category: "API",
    date: "Sep 28, 2023",
    excerpt: "We are adjusting the API rate limits for the free tier to ensure stability for all users starting next month.",
    color: "bg-orange-500/10 text-orange-500",
  },
];

export default function AnnouncementsPage() {
  return (
    <section className="relative min-h-screen px-6 py-28 bg-[#0b0f14]">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-orange-500 text-xs font-semibold uppercase tracking-widest">
            Announcements
          </span>

          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
            Latest <span className="text-orange-500">Announcements</span>
          </h1>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Stay updated with the latest news and announcements from our team.
          </p>
        </motion.div>

        {/* ANNOUNCEMENTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-[#11161d] border border-white/5 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/5"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${item.color}`}
                >
                  {item.category}
                </span>
                <span className="text-gray-500 text-xs font-medium">
                  {item.date}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                {item.excerpt}
              </p>

              <div className="flex items-center text-orange-500 text-sm font-semibold group/link cursor-pointer">
                Read more
                <svg className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
