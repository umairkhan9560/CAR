import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DashboardStats from "@/components/admin/DashboardStats";
import { formatIndianPrice } from "@/lib/utils";
import { PlusCircle, List } from "lucide-react";

async function getStats() {
  const [total, active, sold, onHold, viewsAgg, recent] = await Promise.all([
    prisma.car.count({ where: { status: { not: "REMOVED" } } }),
    prisma.car.count({ where: { status: "ACTIVE" } }),
    prisma.car.count({ where: { status: "SOLD" } }),
    prisma.car.count({ where: { status: "ON_HOLD" } }),
    prisma.car.aggregate({ _sum: { viewCount: true } }),
    prisma.car.findMany({
      where: { status: { not: "REMOVED" } },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true, brand: true, model: true, yearOfManufacture: true,
        askingPrice: true, city: true, status: true, createdAt: true, isVerified: true,
      },
    }),
  ]);

  return {
    stats: { total, active, sold, onHold, totalViews: viewsAgg._sum.viewCount ?? 0 },
    recent,
  };
}

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  SOLD: "bg-red-100 text-red-700",
  ON_HOLD: "bg-yellow-100 text-yellow-700",
  REMOVED: "bg-gray-100 text-gray-500",
};

export default async function DashboardPage() {
  const { stats, recent } = await getStats();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl" style={{ color: "var(--color-text)" }}>Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back, Site Admin</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/listings"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-gray-200 bg-white hover:border-gray-400 transition-colors"
          >
            <List className="w-4 h-4" /> All Listings
          </Link>
          <Link
            href="/admin/listings/new"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-opacity"
            style={{ background: "var(--color-accent)" }}
          >
            <PlusCircle className="w-4 h-4" /> Add Car
          </Link>
        </div>
      </div>

      <DashboardStats stats={stats} />

      {/* Recent listings */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-heading font-bold text-base" style={{ color: "var(--color-text)" }}>Recent Listings</h2>
          <Link href="/admin/listings" className="text-sm font-medium" style={{ color: "var(--color-accent)" }}>
            View All →
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recent.map((car) => (
            <div key={car.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
              <div>
                <p className="font-medium text-sm" style={{ color: "var(--color-text)" }}>
                  {car.yearOfManufacture} {car.brand} {car.model}
                </p>
                <p className="text-xs text-gray-400">{car.city} · {new Date(car.createdAt).toLocaleDateString("en-IN")}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-sm" style={{ color: "var(--color-accent)" }}>
                  {formatIndianPrice(car.askingPrice)}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[car.status]}`}>
                  {car.status.replace("_", " ")}
                </span>
                <Link
                  href={`/admin/listings/${car.id}/edit`}
                  className="text-xs font-medium px-3 py-1 rounded-lg border border-gray-200 hover:border-gray-400 transition-colors"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
