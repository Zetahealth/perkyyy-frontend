import React from "react";
import { Link } from "react-router-dom";

const variants = {
  pink: { from: "#ff7cb7ff", via: "#EC3186", to: "#ff7cb7ff", shadow: "#EC3186" },
  blue: { from: "#4facfe", via: "#00f2fe", to: "#4facfe", shadow: "#00f2fe" },
  purple: { from: "#a18cd1", via: "#fbc2eb", to: "#a18cd1", shadow: "#a18cd1" },
  orange: { from: "#ff9966", via: "#ff5e62", to: "#ff9966", shadow: "#ff5e62" },
};

const NeonGradientButton = ({
  label = "Click Me",
  type = "button",
  as = "button", // 👈 new prop (can be 'button', 'div', 'span')
  onClick,
  icon,
  variant = "pink",
  customColors = null,
  className = "",
  to,
  rounded = "lg",
  disabled = false,
}) => {
  const colors = customColors || variants[variant] || variants.pink;
  const radiusClass = rounded === "full" ? "rounded-full" : `rounded-${rounded}`;

  const content = (
    <span className="relative z-10 flex items-center gap-2 text-white text-shadow">
      {label}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </span>
  );

  const baseClasses = `relative flex justify-center items-center gap-2 text-xl font-semibold
                       overflow-hidden transition-all duration-300 ease-in-out
                       hover:scale-105 active:scale-95
                       group hover:animate-pulse-glow
                       ${disabled ? "opacity-50 pointer-events-none" : ""}
                       `;

  const gradientStyle = {
    background: `linear-gradient(90deg, ${colors.from}, ${colors.via}, ${colors.to})`,
    backgroundSize: "200% 200%",
  };

  const inner = (
    <>
      <span
        className="absolute inset-0 animate-gradient bg-[length:200%_200%]"
        style={gradientStyle}
      ></span>
      {content}
    </>
  );

  // ✅ if `to` prop is provided, render as a router <Link>
  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${radiusClass} ${className}`}>
        {inner}
      </Link>
    );
  }

  // ✅ dynamic rendering (as = 'button' | 'div' | 'span')
  const Tag = as;

  return (
    <Tag
      {...(as === "button" ? { type } : {})} // only apply type if it's a real button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${radiusClass} ${className}`}
    >
      {inner}
    </Tag>
  );
};

export default NeonGradientButton;
