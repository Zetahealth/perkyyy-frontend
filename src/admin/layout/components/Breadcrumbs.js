// src/admin/layout/components/Breadcrumbs.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean);

  return (
    <nav className="text-sm bg-[#fcd600ff] text-gray-600 dark:text-gray-300">
      {parts.map((part, index) => {
        const path = "/" + parts.slice(0, index + 1).join("/");

        return (
          <span key={path}>
            <Link to={path} className="hover:underline">
              {part.charAt(0).toUpperCase() + part.slice(1)}
            </Link>

            {index < parts.length - 1 && " / "}
          </span>
        );
      })}
    </nav>
  );
}
