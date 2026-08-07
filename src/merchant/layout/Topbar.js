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
      <div className="
                  lg:hidden
                  flex
                  items-center
                  justify-between
                  px-5
                  py-4
                  bg-white/95
                  backdrop-blur-xl
                  border-b
                  border-purple-100
                  shadow-xl
                  ">

        <img
          src={Logo}
          alt="logo"
          className="
                  w-14
                  h-14
                  rounded-xl
                  bg-gradient-to-br
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  p-1
                  shadow-md
                  object-contain
                  "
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
        className={`lg:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 transition-all duration-300
                    overflow-y-auto
                    ${mobileMenuOpen
            ? "max-h-[calc(100vh-72px)] opacity-100"
            : "max-h-0 opacity-0"
          }`}
      >

        <div className="flex flex-col gap-2 px-6 py-6">

          {/* PROFILE */}
          <div className="flex items-center gap-3 border-b border-purple-100 pb-4">

            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                alt="profile"
                className="
                  w-14
                  h-14
                  rounded-full
                  border-[3px]
                  border-pink-400
                  shadow-lg
                  "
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
                className={`

                  flex
                  items-center
                  gap-2
                  px-5
                  py-3
                  rounded-2xl
                  font-semibold
                  transition-all
                  duration-300

                  ${isActive

                    ?

                    `
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  text-white
                  shadow-xl
                  `

                    :

                    `
                  text-[#1e1b4b]
                  hover:bg-gradient-to-r
                  hover:from-pink-50
                  hover:to-blue-50
                  hover:text-[#EC3186]
                  hover:shadow-md
                  `

                  }

                  `}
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
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 shadow-lg text-white font-semibold text-lg"
          >
            <FaUser />
            Profile
          </Link>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="text-left px-4 py-3 rounded-xl bg-gradient-to-r
                  from-red-50
                  to-pink-50
                  border
                  border-red-100
                  hover:shadow-md text-red-500 font-semibold text-lg hover:bg-red-100"
          >
            Logout
          </button>

        </div>

      </div>

      {/* DESKTOP TOPBAR */}
      <header
        className="
                  hidden
                  lg:flex
                  fixed
                  top-5
                  left-0
                  right-0
                  mx-auto
                  w-[96%]
                  bg-white/90
                  backdrop-blur-xl
                  border
                  border-purple-100
                  shadow-2xl
                  rounded-[24px]
                  px-6
                  py-3
                  items-center
                  justify-between
                  "
      >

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
                                    ${isActive
                    ? `
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  text-white
                  shadow-lg
                  `
                    : `
                  text-[#1e1b4b]
                  hover:bg-white
                  hover:shadow-md
                  `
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
                className="w-14 h-14 rounded-full border-2 border-[3px]
                  border-purple-400
                  shadow-lg object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-pink-500">
                <FaUser size={28} />
              </div>
            )}

          </div>

          {/* DROPDOWN */}
          {profileMenu && (
            <div className="absolute right-0 top-16 bg-white/95
                  backdrop-blur-xl
                  border
                  border-purple-100
                  rounded-3xl
                  shadow-2xl rounded-2xl w-44 overflow-hidden">

              <Link
                to="/merchant-profile"
                className="block px-5 py-3 text-black font-medium hover:bg-gray-100"
                onClick={() => setProfileMenu(false)}
              >
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left px-5 py-3 text-red-500 font-medium bg-gradient-to-r from-red-50 to-pink-50 border border-red-100 hover:shadow-md"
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