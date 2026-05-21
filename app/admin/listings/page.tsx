import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ListingsTable from "@/components/admin/ListingsTable";
import { PlusCircle } from "lucide-react";

async function getListings() {
  return prisma.car.findMany({
    where: { status: { not: "REMOVED" } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true, brand: true, model: true, yearOfManufacture: true,
      askingPrice: true, kmDriven: true, city: true, status: true,
      isVerified: true, isFeatured: true, images: true, createdAt: true,
    },
  });
}

export default async function ListingsPage() {
  const cars = await getListings();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl" style={{ color: "var(--color-text)" }}>Listings</h1>
          <p className="text-gray-500 text-sm">{cars.length} total listings</p>
        </div>
        <Link
          href="/admin/listings/new"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: "var(--color-accent)" }}
        >
          <PlusCircle className="w-4 h-4" /> Add New Car
        </Link>
      </div>

      <ListingsTable initialCars={cars} />
    </div>
  );
}
