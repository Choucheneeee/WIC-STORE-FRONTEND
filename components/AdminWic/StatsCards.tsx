import { Store, Users, Package, TrendingUp } from "lucide-react";

const stats = [
  { title: "Total Stores", value: "24", change: "+12%", icon: Store, color: "bg-[#1A4D8C]/10 text-[#1A4D8C]" },
  { title: "Store Admins", value: "18", change: "+5%", icon: Users, color: "bg-[#FF6B6B]/10 text-[#FF6B6B]" },
  { title: "Total Products", value: "1,342", change: "+18%", icon: Package, color: "bg-green-100 text-green-600" },
  { title: "Revenue (MTD)", value: "$28,450", change: "+23%", icon: TrendingUp, color: "bg-purple-100 text-purple-600" },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.title} className="card p-6 hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-[#334155]/60">{stat.title}</p>
              <h3 className="text-2xl font-bold text-[#1A4D8C] mt-1">{stat.value}</h3>
              <span className="text-xs text-green-600 mt-2 inline-block">{stat.change}</span>
            </div>
            <div className={`p-3 rounded-xl ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}