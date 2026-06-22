import React from "react";
import Topbar from "./Topbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f4f5ff] text-white font-sans relative overflow-hidden">

      {/* Deep Purple Glow Backgrounds */}
      <div className="absolute top-[-120px] left-[-100px] w-[420px] h-[420px] bg-purple-700/30 blur-[140px] rounded-full"></div>

      <div className="absolute top-[30%] right-[-120px] w-[350px] h-[350px] bg-fuchsia-600/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] left-[35%] w-[400px] h-[400px] bg-indigo-700/20 blur-[130px] rounded-full"></div>
      <Topbar />
      <main className="flex-1 space-y-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;
