"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹9,999",
    description: "Perfect for small private events",
    features: [
      "Event planning assistance",
      "Basic venue coordination",
      "Guest list management",
      "Email support",
    ],
  },
  {
    name: "Professional",
    price: "₹24,999",
    popular: true,
    description: "Best for weddings & corporate events",
    features: [
      "End-to-end event management",
      "Venue & vendor coordination",
      "On-site event supervision",
      "Real-time event tracking",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale & premium events",
    features: [
      "Dedicated event manager",
      "Multi-city event support",
      "Custom stage & production",
      "Advanced analytics & reports",
      "24/7 premium support",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="relative py-32 px-6">

      {/* Background glow */}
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
          Simple <span className="text-orange-500">Pricing</span>
        </motion.h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Transparent pricing designed to suit events of every scale.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            whileHover={{ y: -8 }}
            className={`group relative rounded-2xl p-8 backdrop-blur-xl border transition-all
              ${
                plan.popular
                  ? "bg-[#121826] border-orange-500/60 shadow-[0_0_50px_rgba(255,122,24,0.25)]"
                  : "bg-[#121826]/90 border-white/10 hover:border-orange-500/40"
              }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 text-xs
                bg-orange-500 text-black rounded-full font-semibold shadow-lg">
                Most Popular
              </span>
            )}

            {/* Plan Name */}
            <h3 className="text-xl font-semibold mb-2">
              {plan.name}
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              {plan.description}
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-white">
                {plan.price}
              </span>
              {plan.price !== "Custom" && (
                <span className="text-gray-400 text-sm"> / event</span>
              )}
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                  <Check size={16} className="text-orange-500" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={`w-full py-3 rounded-xl font-semibold transition
                ${
                  plan.popular
                    ? "bg-orange-500 text-black hover:scale-105"
                    : "border border-white/10 hover:border-orange-500/50 hover:bg-white/5"
                }`}
            >
              {plan.price === "Custom" ? "Contact Sales" : "Choose Plan"}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
