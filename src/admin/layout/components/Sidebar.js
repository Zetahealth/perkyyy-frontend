// src/admin/layout/components/Sidebar.jsx

import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen, ChevronDown, ChevronRight } from "lucide-react";
import useAdminPermissions from "../../hooks/useAdminPermissions";
import { navItems } from "../navItems";

export default function Sidebar({ collapsed, setCollapsed }) {
  const { can } = useAdminPermissions();
  const location = useLocation();
  const [openSections, setOpenSections] = useState({});

  // AUTO-OPEN ACTIVE SECTION
  useEffect(() => {
    navItems.forEach((section) => {
      if (section.type === "section") {
        const isActive = section.children.some((child) =>
          location.pathname.startsWith(child.to)
        );

        if (isActive) {
          setOpenSections((prev) => ({
            ...prev,
            [section.label]: true,
          }));
        }
      }
    });
  }, [location.pathname]);


  const toggleSection = (label) => {
    setOpenSections((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <aside
      className={`
        min-h-screen bg-[#EC3186] text-white 
        flex flex-col transition-all duration-300 
        ${collapsed ? "w-20" : "w-72"}
      `}
    >
      {/* Collapse Button */}
      <div className="flex justify-end p-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white/80 hover:text-white transition"
        >
          {collapsed ? <PanelLeftOpen size={32} /> : <PanelLeftClose size={32} />}
        </button>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 overflow-y-auto pr-1">
        {navItems.map((section, index) => {
          if (section.type !== "section") return null;

          const Icon = section.groupIcon;
          const isOpen = openSections[section.label] || false;

          return (
            <div key={`section-${index}`}>
              {/* SECTION HEADER */}
              <button
                onClick={() => !collapsed && toggleSection(section.label)}
                className="w-full flex items-center justify-between px-4 py-3 mt-3 text-white hover:text-white transition"
              >
                {/* COLLAPSED MODE → SHOW ONLY ICON */}
                {collapsed ? (
                  <div className="mx-auto">
                    <Icon size={26} />
                  </div>
                ) : (
                  <>
                    <span className="uppercase text-sm font-semibold tracking-wider">
                      {section.label}
                    </span>

                    {isOpen ? (
                      <ChevronDown size={22} />
                    ) : (
                      <ChevronRight size={22} />
                    )}
                  </>
                )}
              </button>

              {/* CHILDREN */}
              <div
                className={`
                  ml-1 overflow-hidden transition-all duration-300
                  ${collapsed ? "hidden" : isOpen ? "max-h-[1000px]" : "max-h-0"}
                `}
              >
                {section.children.map(
                  (child) =>
                    can(child.perm) && (
                      <SidebarLink
                        key={child.to}
                        child={child}
                        collapsed={collapsed}
                      />
                    )
                )}
              </div>
            </div>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-4 text-xs text-white/70 border-t border-white/20">
          Admin Panel v1.0
        </div>
      )}
    </aside>
  );
}

// TOOLTIP LINK COMPONENT
function SidebarLink({ child, collapsed }) {
  return (
    <div className="relative group">
      <NavLink
        to={child.to}
        className={({ isActive }) =>
          `
          flex items-center gap-3 px-6 py-2 ml-2 text-md rounded-md
          ${
            isActive
              ? "bg-white/25 font-medium"
              : "hover:bg-white/10"
          }
        `
        }
      >
        <child.Icon size={22} className="min-w-[22px]" />
        {!collapsed && <span>{child.label}</span>}
      </NavLink>

      {/* TOOLTIP IN COLLAPSED MODE */}
      {collapsed && (
        <div
          className="
            absolute left-full top-1/2 -translate-y-1/2 ml-2
            px-3 py-1 bg-black text-white text-xs rounded opacity-0 
            group-hover:opacity-100 whitespace-nowrap
            transition-all duration-150 shadow-lg pointer-events-none
          "
        >
          {child.label}
        </div>
      )}
    </div>
  );
}
