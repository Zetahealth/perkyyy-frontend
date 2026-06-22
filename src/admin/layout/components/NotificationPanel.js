// src/admin/layout/components/NotificationPanel.jsx
import React from "react";
import { X } from "lucide-react";

export default function NotificationPanel({ open, onClose }) {
  return (
    <div
      className={`fixed inset-y-0 right-0 w-80 bg-white dark:bg-gray-800 shadow-xl transform transition-all duration-300
      ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="font-semibold text-lg">Notifications</h2>
        <button onClick={onClose}>
          <X />
        </button>
      </div>

      <div className="p-4 text-gray-600 dark:text-gray-300">
        {/* Replace with real API data */}
        <p>No new notifications</p>
      </div>
    </div>
  );
}
