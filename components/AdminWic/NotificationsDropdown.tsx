"use client";
import { useState } from "react";
import { Bell, CheckCircle, AlertCircle, Info, Trash2 } from "lucide-react";

const allNotifications = [
  { id: 1, title: "New store created", message: "Fashion Hub was created by John Doe", time: "2 min ago", type: "success", read: false },
  { id: 2, title: "Store admin revoked", message: "Access for Mike Johnson was revoked", time: "1 hour ago", type: "warning", read: false },
  { id: 3, title: "Product limit reached", message: "Tech World has 100+ products", time: "3 hours ago", type: "info", read: true },
  { id: 4, title: "System update", message: "New version 2.0 deployed", time: "yesterday", type: "success", read: true },
];

export default function NotificationsList() {
  const [notifications, setNotifications] = useState(allNotifications);

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-[#1A4D8C]">All Notifications</h2>
        <button
          onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
          className="text-xs text-[#1A4D8C] hover:underline"
        >
          Mark all read
        </button>
      </div>
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
            <Bell className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No notifications</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`bg-white rounded-xl border p-4 transition-all hover:shadow-sm ${
                !notif.read ? "border-l-4 border-l-[#1A4D8C] bg-[#F8FAFC]" : "border-gray-100"
              }`}
            >
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  {notif.type === "success" && <CheckCircle className="h-5 w-5 text-green-500" />}
                  {notif.type === "warning" && <AlertCircle className="h-5 w-5 text-[#FF6B6B]" />}
                  {notif.type === "info" && <Info className="h-5 w-5 text-[#1A4D8C]" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm text-[#1A4D8C]">{notif.title}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{notif.message}</p>
                      <span className="text-xs text-gray-400 mt-1 block">{notif.time}</span>
                    </div>
                    <div className="flex gap-2">
                      {!notif.read && (
                        <button onClick={() => markAsRead(notif.id)} className="text-xs text-[#1A4D8C] hover:underline">
                          Mark read
                        </button>
                      )}
                      <button onClick={() => deleteNotification(notif.id)} className="p-1 rounded-md hover:bg-gray-100">
                        <Trash2 className="h-3.5 w-3.5 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}