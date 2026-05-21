import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ankit Verma",
    city: "Delhi",
    car: "2021 Maruti Swift",
    text: "Found my perfect car within 2 days! The verification process gave me full confidence. Best used car buying experience I've had.",
    stars: 5,
  },
  {
    name: "Sneha Patel",
    city: "Ahmedabad",
    car: "2020 Hyundai Creta",
    text: "Transparent pricing and the seller details were spot on. No hidden charges, no surprises. Would highly recommend GaadiBazaar.",
    stars: 5,
  },
  {
    name: "Rajesh Kumar",
    city: "Bangalore",
    car: "2022 Tata Nexon",
    text: "The RC verification feature is a game changer. Bought my Nexon with complete peace of mind. Excellent service!",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-3" style={{ color: "var(--color-text)" }}>
            What Our Buyers Say
          </h2>
          <p className="text-gray-500">Real stories from real customers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl border border-gray-100 shadow-sm bg-white">
              <div className="flex mb-3">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-sm" style={{ color: "var(--color-text)" }}>{t.name}</p>
                <p className="text-xs text-gray-400">{t.city} · Bought {t.car}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
