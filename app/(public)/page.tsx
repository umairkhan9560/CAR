import Link from "next/link";
import { prisma } from "@/lib/prisma";
import HeroSection from "@/components/public/HeroSection";
import TrustBadges from "@/components/public/TrustBadges";
import CarCard from "@/components/public/CarCard";
import HowItWorks from "@/components/public/HowItWorks";
import BodyTypeSection from "@/components/public/BodyTypeSection";
import TestimonialsSection from "@/components/public/TestimonialsSection";
import type { CarSummary } from "@/types/car";

async function getFeaturedCars(): Promise<CarSummary[]> {
  return prisma.car.findMany({
    where: { isFeatured: true, status: "ACTIVE" },
    take: 4,
    select: {
      id: true, brand: true, model: true, variant: true,
      yearOfManufacture: true, fuelType: true, transmission: true,
      kmDriven: true, numberOfOwners: true, bodyType: true,
      city: true, askingPrice: true, images: true,
      isVerified: true, isFeatured: true, status: true, createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

async function getRecentCars(): Promise<CarSummary[]> {
  return prisma.car.findMany({
    where: { status: "ACTIVE" },
    take: 8,
    select: {
      id: true, brand: true, model: true, variant: true,
      yearOfManufacture: true, fuelType: true, transmission: true,
      kmDriven: true, numberOfOwners: true, bodyType: true,
      city: true, askingPrice: true, images: true,
      isVerified: true, isFeatured: true, status: true, createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export default async function HomePage() {
  const [featuredCars, recentCars] = await Promise.all([getFeaturedCars(), getRecentCars()]);

  return (
    <>
      <HeroSection />
      <TrustBadges />

      {/* Featured Cars */}
      {featuredCars.length > 0 && (
        <section className="py-16" style={{ background: "var(--color-surface)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: "var(--color-text)" }}>
                  Featured Cars
                </h2>
                <p className="text-gray-500 text-sm mt-1">Hand-picked top deals</p>
              </div>
              <Link
                href="/cars?featured=true"
                className="text-sm font-semibold transition-colors"
                style={{ color: "var(--color-accent)" }}
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredCars.map((car) => <CarCard key={car.id} car={car} />)}
            </div>
          </div>
        </section>
      )}

      <BodyTypeSection />
      <HowItWorks />

      {/* Recent Listings */}
      <section className="py-16" style={{ background: "var(--color-surface)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: "var(--color-text)" }}>
                Recently Listed
              </h2>
              <p className="text-gray-500 text-sm mt-1">Fresh arrivals across India</p>
            </div>
            <Link href="/cars" className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>
              Browse All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recentCars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA Banner */}
      <section className="py-16" style={{ background: "var(--color-primary)" }}>
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">Ready to find your car?</h2>
          <p className="text-gray-300 mb-8">Join lakhs of buyers who found their perfect drive on GaadiBazaar</p>
          <Link
            href="/cars"
            className="inline-flex items-center px-8 py-3 rounded-full font-semibold text-white transition-colors"
            style={{ background: "var(--color-accent)" }}
          >
            Browse All Cars →
          </Link>
        </div>
      </section>
    </>
  );
}
