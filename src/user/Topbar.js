import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Gift,
  Stamp,
  Bell,
  User,
  Menu,
  X
} from "lucide-react";
import Logo from "../assets/image-removebg-preview.png";
import { AuthContext } from "../context/AuthContext";

const UserTopbar = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useContext(AuthContext);

  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { name: "Dashboard", path: "/user/dashboard", icon: <LayoutDashboard size={32} /> },
    { name: "Merchants", path: "/user/merchant", icon: <Store size={32} /> },
    { name: "Rewards", path: "/user/rewards", icon: <Gift size={32} /> },
    { name: "Stamps", path: "/user/stamps", icon: <Stamp size={32} /> },
    { name: "Notifications", path: "/user/notifications", icon: <Bell size={32} /> },
    { name: "Profile", path: "/user/profile", icon: <User size={32} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">

      {/* MOBILE TOPBAR */}
      <div className="lg:hidden flex items-center justify-between bg-[#EC3186] px-4 py-3 text-white">

        <img src={Logo} alt="logo" className="w-12 h-12 bg-white rounded-md p-1" />

        <button onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden bg-white/90 backdrop-blur-xl border-b border-gray-200 transition-all duration-300 overflow-hidden
        ${mobileMenu ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}
      >

        <div className="flex flex-col gap-5 px-6 py-6">

          {/* PROFILE */}
          <div className="flex items-center gap-3 border-b pb-4">

            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                className="w-12 h-12 rounded-full object-cover"
                alt="profile"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <User />
              </div>
            )}

            <span className="font-semibold text-gray-700">
              {currentUser?.full_name || "User"}
            </span>

          </div>

          {/* LINKS */}
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenu(false)}
              className={`flex items-center gap-3 text-lg font-semibold hover:opacity-80
              ${location.pathname === link.path ? "text-[#0B61FF]" : "text-[#EC3186]"}`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-left text-red-500 font-semibold text-lg"
          >
            <User size={20} />
            Logout
          </button>

        </div>

      </div>

      {/* DESKTOP TOPBAR */}
      <header className="hidden lg:flex fixed top-8 left-0 right-0 mx-auto w-[96%] max-w-8xl z-50 bg-white/90 backdrop-blur-lg rounded-2xl border border-white/40 px-6 py-2 items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Perkyyy Logo"  className="w-26 h-20 ml-2 " />
        </Link>

        {/* NAVIGATION */}
        <nav className="flex gap-6 text-2xl font-bold text-[#EC3186] items-center">

          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-2 hover:underline
              ${location.pathname === link.path ? "text-[#0B61FF]" : ""}`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

        </nav>

        {/* PROFILE */}
        <div className="relative">
          <div
            onClick={() => setProfileMenu(!profileMenu)}
            className="cursor-pointer flex items-center gap-2"
          >
            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                className="w-10 h-10 rounded-full object-cover"
                alt="profile"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white">
                <User size={20} />
              </div>
            )}

            {/* Full Name */}
            <span className="font-semibold text-[#093A66] text-2xl">
              {currentUser?.full_name || "User"}
            </span>
          </div>

          {profileMenu && (
            <div className="absolute right-0 top-14 font-semibold bg-white shadow-lg rounded-xl w-40 py-2 text-lg">

              <Link
                to="/user/profile"
                className="block px-4 py-2 hover:bg-gray-100 text-pink-600"
                onClick={() => setProfileMenu(false)}
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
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

export default UserTopbar;