// src/admin/layout/components/Topbar.jsx
import React from "react";
import { Search, Bell } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";

export default function Topbar({ onOpenNotifications }) {
  return (
    <header className="bg-[#fcd600ff] dark:bg-gray-800 border-b p-3 flex justify-between items-center shadow-sm">

      {/* Left - Search */}
      <div className="flex items-center gap-3 max-w-xl w-full">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2 w-5 h-5 text-gray-400" />
          <input
            placeholder="Search users, merchants, transactions..."
            className="pl-10 pr-3 py-2 border rounded-md bg-gray-50 dark:bg-gray-700 text-sm w-full"
          />
        </div>
      </div>


      {/* Right */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <ProfileMenu />
      </div>

    </header>
  );
}
