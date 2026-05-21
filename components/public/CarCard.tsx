import Link from "next/link";
import Image from "next/image";
import { MapPin, Gauge, Users, ShieldCheck, Fuel } from "lucide-react";
import { formatIndianPrice, formatKm } from "@/lib/utils";
import type { CarSummary } from "@/types/car";
import { FUEL_TYPE_LABELS, TRANSMISSION_LABELS, OWNER_COUNT_LABELS } from "@/types/car";

const FUEL_COLORS: Record<string, string> = {
  PETROL: "bg-blue-100 text-blue-700",
  DIESEL: "bg-yellow-100 text-yellow-700",
  CNG: "bg-green-100 text-green-700",
  ELECTRIC: "bg-emerald-100 text-emerald-700",
  HYBRID: "bg-teal-100 text-teal-700",
};

export default function CarCard({ car }: { car: CarSummary }) {
  const image = car.images?.[0] || "/images/placeholders/car-placeholder.jpg";

  return (
    <Link
      href={`/cars/${car.id}`}
      className="group block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={`${car.yearOfManufacture} ${car.brand} ${car.model}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {car.isVerified && (
            <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-500 text-white shadow">
              <ShieldCheck className="w-3 h-3" /> Verified
            </span>
          )}
          {car.isFeatured && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold text-white shadow"
              style={{ background: "var(--color-accent)" }}>
              Featured
            </span>
          )}
        </div>
        {car.status === "SOLD" && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-heading font-bold text-2xl tracking-wider">SOLD</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-heading font-bold text-base leading-tight" style={{ color: "var(--color-text)" }}>
              {car.yearOfManufacture} {car.brand} {car.model}
            </h3>
            {car.variant && <p className="text-xs text-gray-400 mt-0.5">{car.variant}</p>}
          </div>
          <span className={`shrink-0 px-2 py-1 rounded-full text-xs font-semibold ${FUEL_COLORS[car.fuelType] ?? "bg-gray-100 text-gray-600"}`}>
            {FUEL_TYPE_LABELS[car.fuelType]}
          </span>
        </div>

        {/* Specs row */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5" /> {formatKm(car.kmDriven)}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="w-3.5 h-3.5" /> {TRANSMISSION_LABELS[car.transmission]}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> {OWNER_COUNT_LABELS[car.numberOfOwners]}
          </span>
        </div>

        {/* Price + city */}
        <div className="flex items-center justify-between">
          <p className="font-heading font-bold text-lg" style={{ color: "var(--color-accent)" }}>
            {formatIndianPrice(car.askingPrice)}
          </p>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <MapPin className="w-3 h-3" /> {car.city}
          </span>
        </div>
      </div>
    </Link>
  );
}
