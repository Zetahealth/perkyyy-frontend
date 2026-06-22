import React from 'react';
import { Outlet } from 'react-router-dom';
import CashierTopbar from './CashierTopbar';

function CashierLayout() {
  return (
     <div className="min-h-screen bg-[#f4f5ff] text-white font-sans relative overflow-hidden">

      {/* Deep Purple Glow Backgrounds */}
      <div className="absolute top-[-120px] left-[-100px] w-[420px] h-[420px] bg-purple-700/30 blur-[140px] rounded-full"></div>

      <div className="absolute top-[30%] right-[-120px] w-[350px] h-[350px] bg-fuchsia-600/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] left-[35%] w-[400px] h-[400px] bg-indigo-700/20 blur-[130px] rounded-full"></div>
      <CashierTopbar />
      <main className="flex-1 pt-16 md:pt-32 px-6 space-y-8"> {/* pt-36 to offset fixed topbar */}
        <Outlet />
      </main>
    </div>
  );
}

export default CashierLayout;
