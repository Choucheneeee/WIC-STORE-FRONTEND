"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", stores: 4, admins: 3 },
  { name: "Feb", stores: 7, admins: 5 },
  { name: "Mar", stores: 10, admins: 8 },
  { name: "Apr", stores: 14, admins: 11 },
  { name: "May", stores: 18, admins: 14 },
  { name: "Jun", stores: 24, admins: 18 },
];

export default function Chart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      <h3 className="text-md font-semibold text-[#1A4D8C] mb-4">Growth Overview</h3>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#334155" />
            <YAxis tick={{ fontSize: 12 }} stroke="#334155" />
            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="stores" fill="#1A4D8C" radius={[6, 6, 0, 0]} barSize={40} />
            <Bar dataKey="admins" fill="#FF6B6B" radius={[6, 6, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}