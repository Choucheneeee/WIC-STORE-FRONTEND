"use client";
import { useState } from "react";
import { Bell, X, CheckCircle, AlertCircle } from "lucide-react";

const notifications = [
  { id: 1, title: "New store created", message: "Fashion Hub was created by John Doe", time: "2 min ago", type: "success" },
  { id: 2, title: "Store admin revoked", message: "Access for Mike Johnson was revoked", time: "1 hour ago", type: "warning" },
  { id: 3, title: "Product limit reached", message: "Tech World has 100+ products", time: "3 hours ago", type: "info" },
];

export default function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(notifications.length);

  const markAsRead = () => setUnreadCount(0);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        <Bell className="h-6 w-6 text-[#334155]" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 h-4 w-4 bg-[#FF6B6B] text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
            <h4 className="font-bold text-[#1A4D8C]">Notifications</h4>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg">
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notif) => (
              <div key={notif.id} className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition">
                <div className="flex gap-3">
                  {notif.type === "success" && <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />}
                  {notif.type === "warning" && <AlertCircle className="h-5 w-5 text-[#FF6B6B] mt-0.5" />}
                  {notif.type === "info" && <Bell className="h-5 w-5 text-[#1A4D8C] mt-0.5" />}
                  <div>
                    <p className="text-sm font-medium text-[#1A4D8C]">{notif.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                    <span className="text-xs text-gray-400 mt-1 block">{notif.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={markAsRead}
            className="w-full py-2 text-center text-xs font-medium text-[#1A4D8C] hover:bg-gray-50 transition"
          >
            Mark all as read
          </button>
        </div>
      )}
    </div>
  );
}