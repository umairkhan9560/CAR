import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import CarCard from "@/components/public/CarCard";
import FilterSidebar from "@/components/public/FilterSidebar";
import type { CarSummary } from "@/types/car";
import type { Prisma } from "@/app/generated/prisma";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import SortSelect from "@/components/public/SortSelect";

interface PageProps {
  searchParams: Promise<Record<string, string | string[]>>;
}

function getString(val: string | string[] | undefined): string {
  return Array.isArray(val) ? val[0] : val ?? "";
}

async function getCars(searchParams: Record<string, string | string[]>) {
  const page = parseInt(getString(searchParams.page)) || 1;
  const limit = 12;
  const sort = getString(searchParams.sort) || "newest";

  const where: Prisma.CarWhereInput = { status: { not: "REMOVED" } };

  const brand = getString(searchParams.brand);
  const city = getString(searchParams.city);
  const fuelType = searchParams.fuelType;
  const transmission = searchParams.transmission;
  const bodyType = searchParams.bodyType;
  const minPrice = getString(searchParams.minPrice);
  const maxPrice = getString(searchParams.maxPrice);
  const minYear = getString(searchParams.minYear);
  const maxYear = getString(searchParams.maxYear);
  const maxKm = getString(searchParams.maxKm);

  if (brand) where.brand = { contains: brand, mode: "insensitive" };
  if (city) where.city = { contains: city, mode: "insensitive" };
  if (fuelType) {
    const types = Array.isArray(fuelType) ? fuelType : [fuelType];
    if (types.length) where.fuelType = { in: types as Prisma.EnumFuelTypeFilter["in"] };
  }
  if (transmission) {
    const types = Array.isArray(transmission) ? transmission : [transmission];
    if (types.length) where.transmission = { in: types as Prisma.EnumTransmissionFilter["in"] };
  }
  if (bodyType) {
    const types = Array.isArray(bodyType) ? bodyType : [bodyType];
    if (types.length) where.bodyType = { in: types as Prisma.EnumBodyTypeFilter["in"] };
  }
  if (minPrice || maxPrice) {
    where.askingPrice = {};
    if (minPrice) where.askingPrice.gte = parseInt(minPrice);
    if (maxPrice) where.askingPrice.lte = parseInt(maxPrice);
  }
  if (minYear || maxYear) {
    where.yearOfManufacture = {};
    if (minYear) where.yearOfManufacture.gte = parseInt(minYear);
    if (maxYear) where.yearOfManufacture.lte = parseInt(maxYear);
  }
  if (maxKm) where.kmDriven = { lte: parseInt(maxKm) };

  const orderBy: Prisma.CarOrderByWithRelationInput =
    sort === "price_asc" ? { askingPrice: "asc" }
    : sort === "price_desc" ? { askingPrice: "desc" }
    : sort === "year_desc" ? { yearOfManufacture: "desc" }
    : sort === "km_asc" ? { kmDriven: "asc" }
    : { createdAt: "desc" };

  const [cars, total] = await Promise.all([
    prisma.car.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, brand: true, model: true, variant: true,
        yearOfManufacture: true, fuelType: true, transmission: true,
        kmDriven: true, numberOfOwners: true, bodyType: true,
        city: true, askingPrice: true, images: true,
        isVerified: true, isFeatured: true, status: true, createdAt: true,
      },
    }),
    prisma.car.count({ where }),
  ]);

  return { cars: cars as CarSummary[], total, page, totalPages: Math.ceil(total / limit) };
}

export default async function CarsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const { cars, total, page, totalPages } = await getCars(params);
  const sort = getString(params.sort) || "newest";

  return (
    <div className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading font-bold text-2xl sm:text-3xl" style={{ color: "var(--color-text)" }}>
              Browse Cars
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Showing {cars.length} of {total} cars
            </p>
          </div>
          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            <Suspense fallback={null}>
              <SortSelect currentSort={sort} />
            </Suspense>
          </div>
        </div>

        <div className="flex gap-6 items-start">
          {/* Filter sidebar */}
          <Suspense fallback={<div className="w-64 h-96 bg-white rounded-2xl animate-pulse" />}>
            <FilterSidebar />
          </Suspense>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {cars.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <p className="text-5xl mb-4">🔍</p>
                <h3 className="font-heading font-bold text-xl mb-2">No cars found</h3>
                <p className="text-gray-500 text-sm mb-4">Try adjusting or clearing your filters</p>
                <Link href="/cars" className="text-sm font-medium" style={{ color: "var(--color-accent)" }}>
                  Clear all filters →
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {cars.map((car) => <CarCard key={car.id} car={car} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                {page > 1 && (
                  <PaginationLink params={params} newPage={page - 1} label="← Prev" />
                )}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <PaginationLink key={p} params={params} newPage={p} label={String(p)} active={p === page} />
                ))}
                {page < totalPages && (
                  <PaginationLink params={params} newPage={page + 1} label="Next →" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PaginationLink({
  params,
  newPage,
  label,
  active,
}: {
  params: Record<string, string | string[]>;
  newPage: number;
  label: string;
  active?: boolean;
}) {
  const searchParams = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (Array.isArray(v)) v.forEach((val) => searchParams.append(k, val));
    else searchParams.set(k, v);
  }
  searchParams.set("page", String(newPage));

  return (
    <Link
      href={`/cars?${searchParams.toString()}`}
      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium border transition-colors ${
        active
          ? "text-white border-transparent"
          : "border-gray-200 text-gray-600 hover:border-gray-400 bg-white"
      }`}
      style={active ? { background: "var(--color-accent)", borderColor: "var(--color-accent)" } : {}}
    >
      {label}
    </Link>
  );
}
