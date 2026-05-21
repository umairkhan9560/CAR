import { Car, CheckCircle, Tag, PauseCircle, Eye } from "lucide-react";

interface Stats {
  total: number;
  active: number;
  sold: number;
  onHold: number;
  totalViews: number;
}

const statConfig = [
  { key: "total" as const, label: "Total Listings", icon: Car, color: "bg-blue-50 text-blue-600" },
  { key: "active" as const, label: "Active", icon: CheckCircle, color: "bg-green-50 text-green-600" },
  { key: "sold" as const, label: "Sold", icon: Tag, color: "bg-red-50 text-red-600" },
  { key: "onHold" as const, label: "On Hold", icon: PauseCircle, color: "bg-yellow-50 text-yellow-600" },
  { key: "totalViews" as const, label: "Total Views", icon: Eye, color: "bg-purple-50 text-purple-600" },
];

export default function DashboardStats({ stats }: { stats: Stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {statConfig.map(({ key, label, icon: Icon, color }) => (
        <div key={key} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <p className="text-2xl font-heading font-bold" style={{ color: "var(--color-text)" }}>
            {stats[key].toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}
