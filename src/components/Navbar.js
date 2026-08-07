import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaBell, FaBars, FaTimes, FaUser } from "react-icons/fa";
import Logo from "../assets/image-removebg-preview.png";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";

export default function Navbar({ onLogout }) {
  const { currentUser } = useContext(AuthContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false); // dropdown state
  const navigate = useNavigate();

  const colors = {
    primary: "#EC3186",
    secondary: "#0B61FF",
    background: "#FF6748",
  };

  const commonLinks = [
    { name: "How It Works", path: "/how-it-works" },
    { name: "Features", path: "/features" },
    { name: "For Business", path: "/business" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact Us", path: "/contact" },
  ];

  // NOTE: admin path changed to "/admin" to match routes in App.js
  const roleLinks = {
    user: [{ name: "Dashboard", path: "/user/dashboard" }],
    merchant: [{ name: "Dashboard", path: "/dashboard" }],
    cashier: [{ name: "Dashboard", path: "/cashier/dashboard" }],
    admin: [{ name: "Admin Panel", path: "/admin" }],
  };


  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/login");
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      {/* Mobile Navbar */}
      <div className="flex justify-between items-center bg-[#FF6748] text-white px-4 py-3 md:flex lg:hidden relative z-50">
        <h1 className="font-bold text-lg">Perkyyy</h1>
        <div className="flex items-center gap-4">
          {currentUser && <FaBell className="w-6 h-6" />}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-16 left-0 w-full bg-white/90 backdrop-blur-xl border-b border-gray-200 overflow-hidden transition-all duration-300 z-50
        ${isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col gap-4 px-4 py-4">
          {commonLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#EC3186] font-semibold text-lg hover:opacity-90 transform transition-transform duration-200 hover:-translate-y-0.5"
            >
              {link.name}
            </Link>
          ))}

          {currentUser ? (
            <>
              {roleLinks[currentUser.role]?.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[#0B61FF] font-medium hover:underline text-lg hover:-translate-y-0.5 transform transition-transform duration-200"
                >
                  {link.name}
                </Link>
              ))}
              <NeonGradientButton
                label="Logout"
                onClick={handleLogout}
                rounded="full"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="w-full px-5 py-2 text-lg"
              />
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#0B61FF] font-medium hover:underline text-lg hover:-translate-y-0.5 transform transition-transform duration-200"
              >
                Login
              </Link>
              <NeonGradientButton
                label="Get Started"
                to="/register"
                rounded="full"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="w-full px-5 py-2 text-lg"
              />
            </>
          )}
        </div>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden lg:flex absolute top-6 left-0 right-0 mx-auto w-[95%] max-w-8xl z-50 
      bg-gray-100/95 backdrop-blur-lg rounded-2xl border border-gray-200 px-8 py-1 items-center justify-between shadow-lg">

        {/* Logo */}
        <div className="text-2xl font-extrabold">
          <Link to="/">
            <img
              src={Logo}
              alt="Perkyyy Logo"
              className="w-24 h-24   object-contain"
            />
          </Link>
        </div>

        {/* Navigation */}
        <ul className="flex space-x-8 text-[24px] font-bold">
          {commonLinks.map((link, idx) => (
            <li key={idx}>
              <Link
                to={link.path}
                className="text-black hover:text-pink-500 transition duration-300"
              >
                {link.name}
              </Link>
            </li>
          ))}

          {currentUser &&
            roleLinks[currentUser.role]?.map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="text-black hover:text-blue-500 transition duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
        </ul>

        {/* Right Section */}
        <div className="flex items-center text-xl gap-4">

          {currentUser ? (
            <>
              {/* Profile Icon */}
              <div className="bg-pink-100 p-3 rounded-full">
                <FaUser className="w-5 h-5 text-pink-500" />
              </div>

              {/* Logout Button */}
              <NeonGradientButton
                label="Logout"
                onClick={handleLogout}
                rounded="full"
                customColors={{
                  from: "#ec4899", // pink
                  via: "#3b82f6", // blue
                  to: "#ec4899",
                  shadow: "#ec4899",
                }}
                className="px-6 py-2 w-auto text-lg font-semibold"
              />
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="text-black font-semibold hover:text-blue-500 transition duration-300 text-xl"
              >
                Login
              </Link>

              {/* Get Started */}
              <NeonGradientButton
                label="Get Started"
                to="/register"
                rounded="full"
                customColors={{
                  from: "#ec4899",
                  via: "#3b82f6",
                  to: "#ec4899",
                  shadow: "#3b82f6",
                }}
                className="px-6 py-2 w-auto font-semibold"
              />
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
