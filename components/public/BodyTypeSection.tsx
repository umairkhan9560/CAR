"use client";

import { useRouter } from "next/navigation";

const bodyTypes = [
  { type: "HATCHBACK", label: "Hatchback", emoji: "🚗" },
  { type: "SEDAN", label: "Sedan", emoji: "🚙" },
  { type: "SUV", label: "SUV", emoji: "🛻" },
  { type: "MUV", label: "MUV", emoji: "🚐" },
];

export default function BodyTypeSection() {
  const router = useRouter();
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-8" style={{ color: "var(--color-text)" }}>
          Browse by Body Type
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bodyTypes.map(({ type, label, emoji }) => (
            <button
              key={type}
              onClick={() => router.push(`/cars?bodyType=${type}`)}
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-gray-100 hover:border-accent bg-white transition-all duration-200 hover:shadow-md"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform duration-200">{emoji}</span>
              <span className="font-semibold text-sm" style={{ color: "var(--color-text)" }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
