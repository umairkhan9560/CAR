import Link from "next/link";
import { Car } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--color-primary)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--color-accent)" }}>
                <Car className="w-5 h-5 text-white" />
              </div>
              <span>Gaadi<span style={{ color: "var(--color-accent)" }}>Bazaar</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              India&apos;s most trusted marketplace for verified used cars. Transparent pricing, zero hassle.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-3">Browse</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/cars" className="hover:text-white transition-colors">All Cars</Link></li>
              <li><Link href="/cars?bodyType=SUV" className="hover:text-white transition-colors">SUVs</Link></li>
              <li><Link href="/cars?bodyType=SEDAN" className="hover:text-white transition-colors">Sedans</Link></li>
              <li><Link href="/cars?fuelType=ELECTRIC" className="hover:text-white transition-colors">Electric Cars</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/admin/login" className="hover:text-white transition-colors">Admin Panel</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} GaadiBazaar. All rights reserved.</p>
          <p>Made with ❤️ for India</p>
        </div>
      </div>
    </footer>
  );
}
