import { ShieldCheck, Car, Search, Truck } from "lucide-react";

const badges = [
  { icon: Car, label: "50,000+ Cars", sub: "Pan India inventory" },
  { icon: ShieldCheck, label: "Verified Sellers", sub: "Background checked" },
  { icon: Search, label: "Free RC Check", sub: "Full ownership history" },
  { icon: Truck, label: "Pan India Delivery", sub: "Doorstep service" },
];

export default function TrustBadges() {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          {badges.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center text-center py-6 px-4 gap-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,107,43,0.1)" }}>
                <Icon className="w-5 h-5" style={{ color: "var(--color-accent)" }} />
              </div>
              <p className="font-heading font-bold text-base" style={{ color: "var(--color-text)" }}>{label}</p>
              <p className="text-xs text-gray-500">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
