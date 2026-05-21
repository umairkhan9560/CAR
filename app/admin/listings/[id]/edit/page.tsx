import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CarForm from "@/components/admin/CarForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { CarFormData } from "@/lib/validations/car.schema";

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await prisma.car.findUnique({ where: { id } });
  if (!car) notFound();

  const initialData: Partial<CarFormData> & { id: string } = {
    id: car.id,
    brand: car.brand,
    model: car.model,
    variant: car.variant ?? undefined,
    yearOfManufacture: car.yearOfManufacture,
    registrationYear: car.registrationYear,
    fuelType: car.fuelType,
    transmission: car.transmission,
    engineCC: car.engineCC,
    mileageKmpl: car.mileageKmpl ?? undefined,
    kmDriven: car.kmDriven,
    numberOfOwners: car.numberOfOwners,
    bodyType: car.bodyType,
    color: car.color,
    city: car.city,
    askingPrice: car.askingPrice,
    sellerName: car.sellerName,
    sellerPhone: car.sellerPhone,
    highlights: car.highlights,
    images: car.images,
    isVerified: car.isVerified,
    isFeatured: car.isFeatured,
    status: car.status,
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <Link href="/admin/listings" className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-3 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Listings
        </Link>
        <h1 className="font-heading font-bold text-2xl" style={{ color: "var(--color-text)" }}>
          Edit: {car.yearOfManufacture} {car.brand} {car.model}
        </h1>
        <p className="text-gray-500 text-sm mt-1">Update the listing details below</p>
      </div>
      <CarForm mode="edit" initialData={initialData} />
    </div>
  );
}
