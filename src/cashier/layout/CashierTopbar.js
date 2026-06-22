import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  QrCode,
  Gift,
  History,
  User,
  Menu,
  X
} from "lucide-react";
import Logo from "../../assets/image-removebg-preview.png";
import { AuthContext } from "../../context/AuthContext";
import CashierDashboardService from "../../services/cashireService/cashireDashboardService";

const CashierTopbar = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useContext(AuthContext);

  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);
  const [isOnShift, setIsOnShift] = useState(false);
  const [loadingShift, setLoadingShift] = useState(false);
  const [shiftTime, setShiftTime] = useState("00:00:00");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  function getCurrentUserId() {
    try {
      const raw = localStorage.getItem("currentUser");
      if (!raw) return null;

      const user = JSON.parse(raw);
      return user?.id || user?.user_id || null;
    } catch (e) {
      console.error("Invalid user in localStorage", e);
      return null;
    }
  }


const cashierId = getCurrentUserId();

/* =============================
   🔄 TOGGLE SHIFT
============================= */
const handleToggleShift = async () => {
  if (loadingShift) return;

  const cashierId = getCurrentUserId();
  if (!cashierId) return;

  try {
    setLoadingShift(true);

    if (!isOnShift) {
      const res = await CashierDashboardService.startShift({
        cashier_id: cashierId,
      });

      if (res?.message === "Shift started") {
        setIsOnShift(true);

        // ✅ store both
        localStorage.setItem("isOnShift", "true");
        localStorage.setItem("shift_start_time", new Date().toISOString());
      }

    } else {
      const res = await CashierDashboardService.endShift({
        cashier_id: cashierId,
      });

      if (res?.message === "Shift ended") {
        setIsOnShift(false);

        localStorage.removeItem("isOnShift");
        localStorage.removeItem("shift_start_time");
      }
    }

  } catch (err) {
    console.error(err);
  } finally {
    setLoadingShift(false);
  }
};


useEffect(() => {
  const checkActiveShift = async () => {
    try {
      const cashierId = getCurrentUserId();
      if (!cashierId) return;

      const res = await CashierDashboardService.getShiftDetails({
        cashier_id: cashierId,
      });

      console.log("Shift details:", res);

      if (res?.active_shift) {
        setIsOnShift(true);

        localStorage.setItem("isOnShift", "true");
        localStorage.setItem("shift_start_time", res.login_time);

      } else {
        setIsOnShift(false);

        localStorage.removeItem("isOnShift");
        localStorage.removeItem("shift_start_time");
      }

    } catch (err) {
      console.error("Shift check failed", err);

      // fallback only if API fails
      const stored = localStorage.getItem("isOnShift");
      if (stored === "true") {
        setIsOnShift(true);
      }
    }
  };

  checkActiveShift();
}, []);

useEffect(() => {
  let interval;

  if (isOnShift) {
    interval = setInterval(() => {
      const start = localStorage.getItem("shift_start_time");
      if (!start) return;

      const diff = Date.now() - new Date(start).getTime();

      const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");

      setShiftTime(`${hours}:${minutes}:${seconds}`);
    }, 1000);
  }

  return () => clearInterval(interval);
}, [isOnShift]);

  useEffect(() => {
    const start = localStorage.getItem("shift_start_time");
    if (start) {
      setIsOnShift(true);
    }
  }, []);


  const links = [
    { name: "Dashboard", path: "/cashier/dashboard", icon: <LayoutDashboard size={26} /> },
    { name: "Scan", path: "/cashier/scan", icon: <QrCode size={26} /> },
    // { name: "Redeem", path: "/cashier/redeem", icon: <Gift size={26} /> },
    { name: "History", path: "/cashier/history", icon: <History size={26} /> },
    { name: "Profile", path: "/cashier/profile", icon: <User size={26} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">

      {/* ================= MOBILE TOPBAR ================= */}
    <div className="lg:hidden flex items-center justify-between bg-white px-4 py-3 border-b shadow-sm">

      <img
  src={Logo}
  alt="logo"
  className="w-12 h-12"
/>

        <button onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X className="text-[#EC3186]" /> : <Menu className="text-[#EC3186]" />}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`lg:hidden bg-white/95 backdrop-blur-xl border-b transition-all duration-300 overflow-hidden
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
              {currentUser?.full_name || "Cashier"}
            </span>

          </div>

          {/* LINKS */}
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenu(false)}
              className={`flex items-center gap-3 text-lg font-semibold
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

      {/* ================= DESKTOP TOPBAR ================= */}
   <header className="hidden lg:flex fixed top-8 left-0 right-0 mx-auto w-[96%] max-w-8xl z-50 bg-white/90 backdrop-blur-lg rounded-2xl border border-white/40 px-6 py-2 items-center justify-between">

        {/* Logo */}
        <Link to="/">
        <img
  src={Logo}
  alt="Perkyyy Logo"
  className="w-26 h-20 ml-2"
/>
        </Link>

        {/* NAV LINKS */}
      <nav className="flex gap-6 text-2xl font-bold text-[#EC3186] items-center">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-2 hover:opacity-80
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
            {/* SHIFT TOGGLE */}
          <div
  className="
  flex items-center gap-4
  px-4 py-2
  rounded-2xl
  bg-gray-100
  border border-gray-200
  shadow-sm
"
>

              {/* LEFT SIDE (STATUS + TIMER) */}
              <div className="flex flex-col leading-tight">

                {/* STATUS */}
                <div className="flex items-center gap-2">
                  {isOnShift && (
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  )}

                  <span className={`text-xs font-semibold tracking-wide
        ${isOnShift ? "text-green-300" : "text-gray-300"}`}>
                    {isOnShift ? "ON SHIFT" : "OFF SHIFT"}
                  </span>
                </div>

                {/* TIMER */}
                {isOnShift && (
                  <span className="text-sm font-mono text-[#093A66]">
                    {shiftTime}
                  </span>
                )}
              </div>

              {/* RIGHT SIDE (TOGGLE SWITCH) */}
              <button
                onClick={handleToggleShift}
                disabled={loadingShift}
                className={`relative w-14 h-7 rounded-full transition-all duration-500
    ${isOnShift
                    ? "bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.7)]"
                    : "bg-gray-400"}
    ${loadingShift ? "opacity-50 cursor-not-allowed" : ""}`}
              >

                {/* TOGGLE DOT */}
                <div
                  className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-lg 
      transition-all duration-500
      ${isOnShift ? "translate-x-7" : "translate-x-0"}`}
                />

              </button>

            </div>
            {currentUser?.profile_picture ? (
              <img
                src={currentUser.profile_picture}
                className="w-10 h-10 rounded-full object-cover"
                alt="profile"
              />
            ) : (
             <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white">
                <User size={26} />
              </div>
            )}

         <span className="font-semibold text-[#093A66] text-2xl">
              {currentUser?.full_name || "Cashier"}
            </span>
          </div>

          {/* DROPDOWN */}
          {profileMenu && (
           <div className="absolute right-0 top-14 font-semibold bg-white shadow-lg rounded-xl w-40 py-2 text-lg">
              <Link
                to="/cashier/profile"
                className="block px-4 py-2 hover:bg-gray-100 text-[#EC3186]"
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

export default CashierTopbar;