"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { X } from "lucide-react";
import { BRANDS } from "@/types/car";

const FUEL_TYPES = ["PETROL", "DIESEL", "CNG", "ELECTRIC", "HYBRID"];
const TRANSMISSIONS = ["MANUAL", "AUTOMATIC", "AMT", "CVT", "DCT"];
const BODY_TYPES = ["HATCHBACK", "SEDAN", "SUV", "MUV", "COUPE", "VAN"];
const KM_OPTIONS = [
  { label: "< 20,000 km", value: "20000" },
  { label: "< 50,000 km", value: "50000" },
  { label: "< 1,00,000 km", value: "100000" },
  { label: "Any", value: "" },
];

export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const get = (key: string) => searchParams.get(key) ?? "";
  const getAll = (key: string) => searchParams.getAll(key);

  const update = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("page");
      for (const [key, value] of Object.entries(updates)) {
        params.delete(key);
        if (Array.isArray(value)) {
          value.forEach((v) => v && params.append(key, v));
        } else if (value) {
          params.set(key, value);
        }
      }
      router.push(`/cars?${params.toString()}`);
    },
    [router, searchParams]
  );

  function toggleMulti(key: string, val: string) {
    const current = getAll(key);
    const next = current.includes(val) ? current.filter((v) => v !== val) : [...current, val];
    update({ [key]: next });
  }

  function clearAll() {
    router.push("/cars");
  }

  const hasFilters = searchParams.toString().length > 0;

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6 sticky top-20">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-base" style={{ color: "var(--color-text)" }}>Filters</h3>
          {hasFilters && (
            <button onClick={clearAll} className="text-xs font-medium flex items-center gap-1" style={{ color: "var(--color-accent)" }}>
              <X className="w-3 h-3" /> Clear All
            </button>
          )}
        </div>

        {/* Brand */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Brand</label>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            {BRANDS.map((b) => (
              <label key={b} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={get("brand") === b}
                  onChange={() => update({ brand: get("brand") === b ? null : b })}
                  className="w-3.5 h-3.5 rounded accent-orange-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900">{b}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Price Range</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min ₹"
              value={get("minPrice")}
              onChange={(e) => update({ minPrice: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none"
            />
            <input
              type="number"
              placeholder="Max ₹"
              value={get("maxPrice")}
              onChange={(e) => update({ maxPrice: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none"
            />
          </div>
        </div>

        {/* Year range */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Year</label>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="From"
              min={2000}
              max={2025}
              value={get("minYear")}
              onChange={(e) => update({ minYear: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none"
            />
            <input
              type="number"
              placeholder="To"
              min={2000}
              max={2025}
              value={get("maxYear")}
              onChange={(e) => update({ maxYear: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none"
            />
          </div>
        </div>

        {/* KM Driven */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">KM Driven</label>
          <div className="space-y-1">
            {KM_OPTIONS.map((opt) => (
              <label key={opt.label} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="maxKm"
                  checked={get("maxKm") === opt.value}
                  onChange={() => update({ maxKm: opt.value })}
                  className="accent-orange-500"
                />
                <span className="text-sm text-gray-600">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Fuel Type */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Fuel Type</label>
          <div className="flex flex-wrap gap-2">
            {FUEL_TYPES.map((f) => (
              <button
                key={f}
                onClick={() => toggleMulti("fuelType", f)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  getAll("fuelType").includes(f)
                    ? "text-white border-transparent"
                    : "border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
                style={getAll("fuelType").includes(f) ? { background: "var(--color-accent)", borderColor: "var(--color-accent)" } : {}}
              >
                {f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Transmission */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Transmission</label>
          <div className="flex flex-wrap gap-2">
            {TRANSMISSIONS.map((t) => (
              <button
                key={t}
                onClick={() => toggleMulti("transmission", t)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  getAll("transmission").includes(t)
                    ? "text-white border-transparent"
                    : "border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
                style={getAll("transmission").includes(t) ? { background: "var(--color-primary)" } : {}}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Body Type */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Body Type</label>
          <div className="flex flex-wrap gap-2">
            {BODY_TYPES.map((b) => (
              <button
                key={b}
                onClick={() => toggleMulti("bodyType", b)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  getAll("bodyType").includes(b)
                    ? "text-white border-transparent"
                    : "border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
                style={getAll("bodyType").includes(b) ? { background: "var(--color-primary)" } : {}}
              >
                {b.charAt(0) + b.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* City */}
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">City</label>
          <input
            type="text"
            placeholder="Search city..."
            value={get("city")}
            onChange={(e) => update({ city: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none"
          />
        </div>
      </div>
    </aside>
  );
}
