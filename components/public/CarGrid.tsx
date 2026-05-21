import CarCard from "./CarCard";
import type { CarSummary } from "@/types/car";

export default function CarGrid({ cars }: { cars: CarSummary[] }) {
  if (!cars.length) {
    return (
      <div className="col-span-full text-center py-20">
        <p className="text-5xl mb-4">🚗</p>
        <h3 className="font-heading font-bold text-xl mb-2" style={{ color: "var(--color-text)" }}>No cars found</h3>
        <p className="text-gray-500 text-sm">Try adjusting your filters</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {cars.map((car) => <CarCard key={car.id} car={car} />)}
    </div>
  );
}
