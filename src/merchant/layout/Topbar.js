import React, { useContext, useState } from "react";
import {
  LayoutDashboard,
  CreditCard,
  Users,
  BarChart3,
  Settings,
  Bell,
  UserCog,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../assets/image-removebg-preview.png";
import { FaUser } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";

const Topbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { currentUser, logout } = useContext(AuthContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={24} />,
    },
    {
      name: "Cards",
      path: "/cards",
      icon: <CreditCard size={24} />,
    },
    {
      name: "Members",
      path: "/members",
      icon: <Users size={24} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={24} />,
    },
    {
      name: "Cashiers",
      path: "/cashiers",
      icon: <UserCog size={24} />,
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: <Bell size={24} />,
    },
    {
      name: "Settings",
      path: "/business-profile",
      icon: <Settings size={24} />,
    },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">

      {/* MOBILE TOPBAR */}
      <div className="lg:hidden flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3 shadow-sm">

        <img
          src={Logo}
          alt="logo"
          className="w-12 h-12 bg-gray-100 rounded-xl p-1"
        />

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-black"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 transition-all duration-300 overflow-hidden
        ${
          mobileMenuOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="flex flex-col gap-5 px-6 py-6">

          {/* PROFILE */}
          <div className="flex items-center gap-3 border-b border-gray-200 pb-4">

            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                alt="profile"
                className="w-12 h-12 rounded-full object-cover border-2 border-pink-500"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-pink-500">
                <FaUser />
              </div>
            )}

            <span className="font-semibold text-black text-lg">
              {currentUser?.full_name || "Merchant"}
            </span>

          </div>

          {/* NAV LINKS */}
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={i}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-lg transition-all duration-200
                  ${
                    isActive
                      ? "bg-pink-500 text-white"
                      : "text-black hover:bg-gray-100"
                  }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}

          {/* PROFILE */}
          <Link
            to="/merchant-profile"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500 text-white font-semibold text-lg"
          >
            <FaUser />
            Profile
          </Link>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="text-left px-4 py-3 rounded-xl bg-red-50 text-red-500 font-semibold text-lg hover:bg-red-100"
          >
            Logout
          </button>

        </div>

      </div>

      {/* DESKTOP TOPBAR */}
      <header className="hidden lg:flex fixed top-5 left-0 right-0 mx-auto w-[96%] bg-white border border-gray-200 shadow-lg rounded-3xl px-6 py-2 items-center justify-between">

        {/* LOGO */}
        <Link to="/">
          <img
            src={Logo}
            alt="Perkyyy Logo"
            className="w-26 h-20  "
          />
        </Link>

        {/* NAVIGATION */}
        <nav className="flex gap-3 items-center">

          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={i}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-[18px] transition-all duration-200
                  ${
                    isActive
                      ? "bg-pink-500 text-white"
                      : "text-black hover:bg-gray-100"
                  }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}

        </nav>

        {/* PROFILE */}
        <div className="relative">

          <div
            onClick={() => setProfileMenu(!profileMenu)}
            className="cursor-pointer"
          >

            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                alt="profile"
                className="w-14 h-14 rounded-full border-2 border-pink-500 object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-pink-500">
                <FaUser size={28} />
              </div>
            )}

          </div>

          {/* DROPDOWN */}
          {profileMenu && (
            <div className="absolute right-0 top-16 bg-white shadow-xl border border-gray-100 rounded-2xl w-44 overflow-hidden">

              <Link
                to="/merchant-profile"
                className="block px-5 py-3 text-black font-medium hover:bg-gray-100"
                onClick={() => setProfileMenu(false)}
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left px-5 py-3 text-red-500 font-medium hover:bg-red-50"
              >
                Logout
              </button>

            </div>
          )}

        </div>

      </header>

    </nav>
  );
};

export default Topbar;