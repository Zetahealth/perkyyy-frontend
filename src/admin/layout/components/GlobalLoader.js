// src/admin/layout/components/GlobalLoader.jsx
import React from "react";

export default function GlobalLoader() {
  return (
    <div id="global-loader" className="hidden fixed inset-0 bg-black/30 flex items-center justify-center z-[9999]">
      <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
