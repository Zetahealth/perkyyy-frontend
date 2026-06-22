import React from "react";
import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";

const UserDashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[#fcd600ff] text-white font-sans relative overflow-hidden">
      <Topbar />
      <main className="pt-16 flex-1 space-y-8">
        <Outlet /> {/* 👈 This renders /user/dashboard, /user/explore, etc. */}
      </main>
    </div>
  );
};

export default UserDashboardLayout;
