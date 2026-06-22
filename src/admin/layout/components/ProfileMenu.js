// src/admin/layout/components/ProfileMenu.jsx
import React, { useState } from "react";
import { LogOut, Settings, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 rounded-full bg-gray-300 dark:bg-gray-700"
      />

      {open && (
        <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 shadow-lg rounded-md w-48 p-2">
          <button
            className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 w-full"
            onClick={() => navigate("/admin/profile")}
          >
            <User size={18} /> Profile
          </button>

          <button
            className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 w-full"
            onClick={() => navigate("/admin/settings")}
          >
            <Settings size={18} /> Settings
          </button>

          <button
            className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-red-500"
            onClick={logout}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
