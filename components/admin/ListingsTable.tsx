"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, ShieldCheck, Star } from "lucide-react";
import { formatIndianPrice } from "@/lib/utils";
import { toast } from "sonner";

interface Car {
  id: string;
  brand: string;
  model: string;
  yearOfManufacture: number;
  askingPrice: number;
  kmDriven: number;
  city: string;
  status: string;
  isVerified: boolean;
  isFeatured: boolean;
  images: string[];
  createdAt: Date;
}

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  SOLD: "bg-red-100 text-red-700",
  ON_HOLD: "bg-yellow-100 text-yellow-700",
  REMOVED: "bg-gray-100 text-gray-500",
};

export default function ListingsTable({ initialCars }: { initialCars: Car[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 20;

  const filtered = initialCars.filter((car) => {
    const matchSearch =
      search === "" ||
      `${car.brand} ${car.model} ${car.city}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || car.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  async function handleDelete(id: string) {
    const res = await fetch(`/api/cars/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Listing removed");
      startTransition(() => router.refresh());
    } else {
      toast.error("Failed to remove listing");
    }
    setDeleteId(null);
  }

  async function handleStatusChange(id: string, status: string) {
    const res = await fetch(`/api/cars/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      toast.success("Status updated");
      startTransition(() => router.refresh());
    } else {
      toast.error("Failed to update status");
    }
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search brand, model, city…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="flex-1 px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none bg-white"
        />
        <div className="flex gap-2 flex-wrap">
          {["ALL", "ACTIVE", "SOLD", "ON_HOLD"].map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                statusFilter === s ? "text-white border-transparent" : "border-gray-200 bg-white text-gray-600 hover:border-gray-400"
              }`}
              style={statusFilter === s ? { background: "var(--color-primary)" } : {}}
            >
              {s.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Car</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Year</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">City</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Badges</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <Image
                          src={car.images?.[0] || "/images/placeholders/car-placeholder.jpg"}
                          alt={car.brand}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium" style={{ color: "var(--color-text)" }}>
                          {car.brand} {car.model}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{car.yearOfManufacture}</td>
                  <td className="px-4 py-3 font-semibold" style={{ color: "var(--color-accent)" }}>
                    {formatIndianPrice(car.askingPrice)}
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{car.city}</td>
                  <td className="px-4 py-3">
                    <select
                      defaultValue={car.status}
                      onChange={(e) => handleStatusChange(car.id, e.target.value)}
                      className={`px-2 py-1 rounded-lg text-xs font-semibold border-0 cursor-pointer focus:outline-none ${STATUS_STYLES[car.status]}`}
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="SOLD">Sold</option>
                      <option value="ON_HOLD">On Hold</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex items-center gap-1.5">
                      {car.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-green-500" title="Verified" />
                      )}
                      {car.isFeatured && (
                        <Star className="w-4 h-4 text-yellow-500" title="Featured" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/listings/${car.id}/edit`}
                        className="p-1.5 rounded-lg border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => setDeleteId(car.id)}
                        className="p-1.5 rounded-lg border border-gray-200 hover:border-red-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400 text-sm">No listings found</div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-lg text-xs border border-gray-200 disabled:opacity-40"
              >
                Prev
              </button>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-lg text-xs border border-gray-200 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirm dialog */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full">
            <h3 className="font-heading font-bold text-lg mb-2" style={{ color: "var(--color-text)" }}>Remove Listing?</h3>
            <p className="text-gray-500 text-sm mb-6">This will mark the listing as removed. It won&apos;t appear publicly.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
