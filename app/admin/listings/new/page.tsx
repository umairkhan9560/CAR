import CarForm from "@/components/admin/CarForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewListingPage() {
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <Link href="/admin/listings" className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-3 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Listings
        </Link>
        <h1 className="font-heading font-bold text-2xl" style={{ color: "var(--color-text)" }}>Add New Car</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in all details to list a new vehicle</p>
      </div>
      <CarForm mode="create" />
    </div>
  );
}
