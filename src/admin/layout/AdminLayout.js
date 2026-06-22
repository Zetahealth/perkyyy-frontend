// src/admin/layout/AdminLayout.jsx

import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import NotificationPanel from "./components/NotificationPanel";
import Breadcrumbs from "./components/Breadcrumbs";
import GlobalLoader from "./components/GlobalLoader";
import ToastContainer from "./components/ToastContainer";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Topbar */}
        <Topbar onOpenNotifications={() => setNotificationsOpen(true)} />

        {/* Notifications Drawer */}
        <NotificationPanel
          open={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
        />

        {/* Breadcrumbs */}
        <div className="px-6 pt-6  bg-[#fcd600ff]">
          <Breadcrumbs />
        </div>

        {/* Page Content */}
        <main className="flex-1 px-6 bg-[#fcd600ff]">
          <Outlet />
        </main>
      </div>

      <GlobalLoader />
      <ToastContainer />
    </div>
  );
}
