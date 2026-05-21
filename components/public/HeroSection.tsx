"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { BRANDS } from "@/types/car";

export default function HeroSection() {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (city) params.set("city", city);
    if (budget) params.set("maxPrice", (parseInt(budget.replace(/\D/g, "")) * 100000).toString());
    router.push(`/cars?${params.toString()}`);
  }

  return (
    <section
      className="relative min-h-[88vh] flex items-center overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)", animation: "pulse 8s ease-in-out infinite" }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #3b82f6 0%, transparent 70%)", animation: "pulse 10s ease-in-out infinite reverse" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(255,107,43,0.2)", border: "1px solid rgba(255,107,43,0.4)", color: "var(--color-accent)" }}>
            🚗 50,000+ Verified Cars Across India
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-4">
            Find Your
            <span style={{ color: "var(--color-accent)" }}> Perfect</span> Drive
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Verified used cars across India — transparent pricing, zero hassle
          </p>

          {/* Search bar */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSearch}
            className="bg-white rounded-2xl p-3 max-w-4xl mx-auto shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-700 text-sm border border-gray-200 focus:outline-none focus:ring-2 bg-gray-50"
                style={{ "--tw-ring-color": "var(--color-accent)" } as React.CSSProperties}
              >
                <option value="">All Brands</option>
                {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>

              <input
                type="text"
                placeholder="City (e.g. Delhi, Mumbai)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-700 text-sm border border-gray-200 focus:outline-none bg-gray-50"
              />

              <input
                type="text"
                placeholder="Budget (e.g. 8 Lakhs)"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-700 text-sm border border-gray-200 focus:outline-none bg-gray-50"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-colors whitespace-nowrap"
                style={{ background: "var(--color-accent)" }}
              >
                <Search className="w-4 h-4" /> Search Cars
              </button>
            </div>
          </motion.form>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-sm text-gray-400">
            <span>Popular:</span>
            {["Maruti Suzuki", "Hyundai", "Tata", "Honda", "Toyota"].map((b) => (
              <button
                key={b}
                onClick={() => router.push(`/cars?brand=${b}`)}
                className="px-3 py-1 rounded-full border border-white/20 hover:border-accent hover:text-white transition-colors"
                style={{ color: "var(--color-accent)" } as React.CSSProperties}
              >
                {b}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
