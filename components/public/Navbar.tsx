"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Car } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-white" />
            </div>
            <span style={{ color: "var(--color-primary)" }}>Gaadi<span style={{ color: "var(--color-accent)" }}>Bazaar</span></span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/cars" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">
              Browse Cars
            </Link>
            <Link href="/cars?bodyType=SUV" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">
              SUVs
            </Link>
            <Link href="/cars?fuelType=ELECTRIC" className="text-sm font-medium text-gray-600 hover:text-accent transition-colors">
              Electric
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/cars"
              className="text-sm font-medium px-4 py-2 rounded-full border border-gray-200 text-gray-700 hover:border-accent hover:text-accent transition-colors"
            >
              View All Cars
            </Link>
            <Link
              href="/admin"
              className="text-sm font-medium px-4 py-2 rounded-full text-white transition-colors"
              style={{ background: "var(--color-accent)" }}
            >
              Sell Your Car
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 pt-2 space-y-2">
          <Link href="/cars" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>Browse Cars</Link>
          <Link href="/cars?bodyType=SUV" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>SUVs</Link>
          <Link href="/cars?fuelType=ELECTRIC" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setOpen(false)}>Electric</Link>
          <Link href="/admin" className="block py-2 text-sm font-medium text-accent" onClick={() => setOpen(false)}>Sell Your Car</Link>
        </div>
      )}
    </header>
  );
}
