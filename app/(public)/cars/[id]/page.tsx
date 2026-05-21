import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  formatIndianPrice, formatKm, calculateEMI, maskPhone,
} from "@/lib/utils";
import {
  FUEL_TYPE_LABELS, TRANSMISSION_LABELS, OWNER_COUNT_LABELS,
  BODY_TYPE_LABELS,
} from "@/types/car";
import CarCard from "@/components/public/CarCard";
import type { CarSummary } from "@/types/car";
import {
  ShieldCheck, Phone, MessageSquare, MapPin, Calendar,
  Gauge, Fuel, Users, Settings, Zap,
} from "lucide-react";

async function getCar(id: string) {
  return prisma.car.findUnique({ where: { id } });
}

async function getSimilarCars(car: Awaited<ReturnType<typeof getCar>>, id: string): Promise<CarSummary[]> {
  if (!car) return [];
  return prisma.car.findMany({
    where: { id: { not: id }, status: "ACTIVE", OR: [{ brand: car.brand }, { bodyType: car.bodyType }] },
    take: 3,
    select: {
      id: true, brand: true, model: true, variant: true,
      yearOfManufacture: true, fuelType: true, transmission: true,
      kmDriven: true, numberOfOwners: true, bodyType: true,
      city: true, askingPrice: true, images: true,
      isVerified: true, isFeatured: true, status: true, createdAt: true,
    },
  }) as Promise<CarSummary[]>;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const car = await getCar(id);
  if (!car) return { title: "Car Not Found" };
  return {
    title: `${car.yearOfManufacture} ${car.brand} ${car.model} — ${formatIndianPrice(car.askingPrice)} in ${car.city}`,
    description: `Buy this verified ${FUEL_TYPE_LABELS[car.fuelType]} ${TRANSMISSION_LABELS[car.transmission]} ${car.brand} ${car.model} with ${formatKm(car.kmDriven)} driven. Priced at ${formatIndianPrice(car.askingPrice)} in ${car.city}.`,
    openGraph: { images: [car.images?.[0] || "/og-default.jpg"] },
  };
}

const FUEL_COLORS: Record<string, string> = {
  PETROL: "bg-blue-100 text-blue-700",
  DIESEL: "bg-yellow-100 text-yellow-700",
  CNG: "bg-green-100 text-green-700",
  ELECTRIC: "bg-emerald-100 text-emerald-700",
  HYBRID: "bg-teal-100 text-teal-700",
};

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [car, similarCars] = await Promise.all([getCar(id), getSimilarCars(await getCar(id), id)]);
  if (!car) notFound();

  // Increment view count
  await prisma.car.update({ where: { id }, data: { viewCount: { increment: 1 } } });

  const emi = calculateEMI(car.askingPrice);

  const specs = [
    { label: "Brand", value: car.brand, icon: null },
    { label: "Model", value: car.model },
    { label: "Variant", value: car.variant || "—" },
    { label: "Year of Manufacture", value: String(car.yearOfManufacture) },
    { label: "Registration Year", value: String(car.registrationYear) },
    { label: "Fuel Type", value: FUEL_TYPE_LABELS[car.fuelType] },
    { label: "Transmission", value: TRANSMISSION_LABELS[car.transmission] },
    { label: "Engine", value: `${car.engineCC} cc` },
    { label: "Mileage", value: car.mileageKmpl ? `${car.mileageKmpl} kmpl` : "—" },
    { label: "KM Driven", value: formatKm(car.kmDriven) },
    { label: "No. of Owners", value: OWNER_COUNT_LABELS[car.numberOfOwners] },
    { label: "Body Type", value: BODY_TYPE_LABELS[car.bodyType] },
    { label: "Color", value: car.color },
    { label: "Insurance Valid Until", value: car.insuranceValid ? new Date(car.insuranceValid).toLocaleDateString("en-IN") : "—" },
    { label: "City", value: car.city },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: `${car.yearOfManufacture} ${car.brand} ${car.model}`,
    brand: { "@type": "Brand", name: car.brand },
    model: car.model,
    vehicleModelDate: String(car.yearOfManufacture),
    fuelType: FUEL_TYPE_LABELS[car.fuelType],
    mileageFromOdometer: { "@type": "QuantitativeValue", value: car.kmDriven, unitCode: "KMT" },
    offers: {
      "@type": "Offer",
      price: car.askingPrice,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-gray-600">Home</Link>
            <span>/</span>
            <Link href="/cars" className="hover:text-gray-600">Cars</Link>
            <span>/</span>
            <span className="text-gray-700">{car.brand} {car.model}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left — Images */}
            <div className="lg:col-span-3 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
                <Image
                  src={car.images?.[0] || "/images/placeholders/car-placeholder.jpg"}
                  alt={`${car.yearOfManufacture} ${car.brand} ${car.model}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  priority
                />
                {car.isVerified && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500 text-white text-sm font-semibold shadow">
                    <ShieldCheck className="w-4 h-4" /> Verified
                  </div>
                )}
              </div>

              {car.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {car.images.slice(1, 5).map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                      <Image src={img} alt={`View ${i + 2}`} fill className="object-cover" sizes="25vw" />
                    </div>
                  ))}
                </div>
              )}

              {/* Quick stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Gauge, label: formatKm(car.kmDriven) },
                  { icon: Fuel, label: FUEL_TYPE_LABELS[car.fuelType] },
                  { icon: Settings, label: TRANSMISSION_LABELS[car.transmission] },
                  { icon: Users, label: OWNER_COUNT_LABELS[car.numberOfOwners] },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-xl border border-gray-100 text-center">
                    <Icon className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-600">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Details */}
            <div className="lg:col-span-2 space-y-5">
              {/* Title */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${FUEL_COLORS[car.fuelType]}`}>
                    {FUEL_TYPE_LABELS[car.fuelType]}
                  </span>
                  {car.isFeatured && (
                    <span className="px-2 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "var(--color-accent)" }}>
                      Featured
                    </span>
                  )}
                </div>
                <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: "var(--color-text)" }}>
                  {car.yearOfManufacture} {car.brand} {car.model}
                </h1>
                {car.variant && <p className="text-gray-400 text-sm mt-0.5">{car.variant}</p>}
                <div className="flex items-center gap-1.5 mt-2 text-gray-500 text-sm">
                  <MapPin className="w-3.5 h-3.5" /> {car.city}
                  <span className="text-gray-200">·</span>
                  <Calendar className="w-3.5 h-3.5" /> {new Date(car.createdAt).toLocaleDateString("en-IN")}
                </div>
              </div>

              {/* Price */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <p className="text-3xl font-heading font-extrabold" style={{ color: "var(--color-accent)" }}>
                  {formatIndianPrice(car.askingPrice)}
                </p>
                <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" />
                  EMI from {formatIndianPrice(emi)}/month*
                </p>
                <p className="text-xs text-gray-300 mt-1">*20% down, 12% p.a., 5 year tenure</p>
              </div>

              {/* CTA buttons */}
              <div className="space-y-2">
                <a
                  href={`tel:${car.sellerPhone}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold transition-colors"
                  style={{ background: "var(--color-accent)" }}
                >
                  <Phone className="w-4 h-4" /> Call Seller ({maskPhone(car.sellerPhone)})
                </a>
                <a
                  href={`https://wa.me/91${car.sellerPhone}?text=Hi, I'm interested in your ${car.yearOfManufacture} ${car.brand} ${car.model} listed on GaadiBazaar.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold border-2 transition-colors bg-white"
                  style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Seller
                </a>
              </div>

              {/* Highlights */}
              {car.highlights.length > 0 && (
                <div>
                  <h3 className="font-semibold text-sm mb-2" style={{ color: "var(--color-text)" }}>Key Highlights</h3>
                  <div className="flex flex-wrap gap-2">
                    {car.highlights.map((h) => (
                      <span key={h} className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Seller */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
                <p className="text-xs text-gray-400 mb-1">Seller</p>
                <p className="font-semibold" style={{ color: "var(--color-text)" }}>{car.sellerName}</p>
                <p className="text-sm text-gray-500">{maskPhone(car.sellerPhone)}</p>
              </div>
            </div>
          </div>

          {/* Specification table */}
          <div className="mt-10 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-heading font-bold text-lg" style={{ color: "var(--color-text)" }}>Full Specifications</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x-0">
              {specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`flex items-center justify-between px-6 py-3 text-sm ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                >
                  <span className="text-gray-500">{spec.label}</span>
                  <span className="font-medium text-right" style={{ color: "var(--color-text)" }}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Similar cars */}
          {similarCars.length > 0 && (
            <div className="mt-12">
              <h2 className="font-heading font-bold text-2xl mb-6" style={{ color: "var(--color-text)" }}>Similar Cars</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {similarCars.map((c) => <CarCard key={c.id} car={c} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
