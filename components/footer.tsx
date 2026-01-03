"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0b0f14] border-t border-white/10 overflow-hidden">

      {/* Background Grid & Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight">
            Student <span className="text-orange-500">Career Committee</span>
          </h3>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Bridging the gap between academic excellence and industry readiness.
            Empowering students with the right skills, mentorship, and opportunities.
          </p>

          {/* Socials */}
          <div className="mt-6 flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <Link key={i} href="#" className="p-2 rounded-full bg-white/5 hover:bg-orange-500/20 hover:text-orange-500 transition">
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/" className="hover:text-orange-500 transition">Home</Link></li>
            <li><Link href="/events" className="hover:text-orange-500 transition">Events</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-orange-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* INITIATIVES */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
            Our Initiatives
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="hover:text-white transition cursor-default">Hackathons & Coding</li>
            <li className="hover:text-white transition cursor-default">Industry Workshops</li>
            <li className="hover:text-white transition cursor-default">Placement Drives</li>
            <li className="hover:text-white transition cursor-default">Alumni Connect</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wider">
            Get in Touch
          </h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-orange-500 shrink-0 mt-0.5" />
              <span>School of Computer Science & Engineering, Lovely Professional University</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-orange-500 shrink-0" />
              <span>+91 12345 67890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-orange-500 shrink-0" />
              <span>contact@scc-lpu.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-white/10 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Student Career Committee. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-orange-500 transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-orange-500 transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
