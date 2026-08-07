import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ChevronsRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import Logo from "../assets/image-removebg-preview.png";
import authService from "../services/authService";
import { GoogleLogin } from "@react-oauth/google";

// ✅ Load from .env
const BACKEND_URL = process.env.REACT_APP_API_URL || "";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");

  // 🔹 Add dummy cashier once
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const cashierExists = users.some((u) => u.role === "cashier");

    if (!cashierExists) {
      const dummyCashier = {
        name: "Cashier User",
        email: "cashier@perkyyy.com",
        password: "cashier123",
        role: "cashier",
      };
      users.push(dummyCashier);
      localStorage.setItem("users", JSON.stringify(users));
      console.log("✅ Dummy cashier added to localStorage");
    }
  }, []);

  // 🔹 Auto redirect if logged in
  // useEffect(() => {
  //   const savedUser = JSON.parse(localStorage.getItem("currentUser"));
  //   if (savedUser) {
  //     onLogin(savedUser);
  //     if (savedUser.role === "user") navigate("/qrcode");
  //     else if (savedUser.role === "merchant") navigate("/merchant-dashboard");
  //     else if (savedUser.role === "admin") navigate("/admin-dashboard");
  //     else if (savedUser.role === "cashier") navigate("/cashier-dashboard");
  //   }
  // }, []);

  // 🔹 Normal Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setToast("❌ Please fill all fields");
      setTimeout(() => setToast(""), 3000);
      return;
    }

    // Dummy cashier
    if (email === "cashier@perkyyy.com" && password === "cashier123") {
      const cashierUser = { name: "Cashier User", email, role: "cashier" };
      localStorage.setItem("currentUser", JSON.stringify(cashierUser));
      login(cashierUser);
      navigate("/cashier-dashboard");
      return;
    }

    try {
      const res = await authService.login({ email, password });
      console.log("✅ Login Response:", res);

      if (!res?.user) {
        throw new Error("Invalid login response");
      }

      // Merge backend extras
      const mergedUser = {
        ...res.user,
        business_id: res.user.business_id,
        qr_code_url: res.qr_code_url,
        apple_wallet_pass_url: res.apple_wallet_pass_url,
      };

      // 🔥 Clear previous user data
      localStorage.clear();

      // Save new user
      localStorage.setItem("currentUser", JSON.stringify(mergedUser));
      localStorage.setItem("perkyyy_user", JSON.stringify(res));

      // Store businessId separately
      if (mergedUser?.business_id) {
        localStorage.setItem("businessId", mergedUser.business_id);
      }

      // ✅ FIX: store businessId separately
      if (mergedUser?.business_id) {
        localStorage.setItem("businessId", mergedUser.business_id);
      }

      login(mergedUser);
      setToast(`✅ Logged in successfully as ${mergedUser.role}`);

      setTimeout(() => {
        setToast("");

        switch (mergedUser.role) {
          case "user":
            if (!mergedUser.active) {
              navigate("/");
            } else {
              navigate("/user/dashboard");
            }
            break;
          case "merchant":
            navigate("/merchant-dashboard");
            break;
          case "admin":
            navigate("/admin-dashboard");
            break;
          case "cashier":
            navigate("/cashier/dashboard");
            break;
          default:
            navigate("/");
        }
      }, 800);

    } catch (err) {
      console.error("❌ Login API Error:", err);
      setToast(`❌ ${err.message || "Login failed"}`);
      setTimeout(() => setToast(""), 3000);
    }
  };


  const handleGoogleSuccess = async (credentialResponse) => {
    console.log("🔹 Google Login Success:", credentialResponse);

    try {
      const idToken = credentialResponse?.credential;

      if (!idToken) {
        console.error("🚨 No Google ID token found in credentialResponse");
        setToast("❌ Failed to retrieve Google token. Please try again.");
        return;
      }

      console.log("📤 Sending Google ID token to backend →", idToken);

      // Call backend API to verify token
      const res = await authService.googleLogin(idToken);
      console.log("✅ Backend Google Login Response →", res);

      const user = res?.user;
      if (user) {
        console.log("👤 Logged in user:", user);
        localStorage.setItem("currentUser", JSON.stringify(user));
        localStorage.setItem("googleLogin", "true"); // optional flag
        login(user);
        setToast(`✅ Logged in with Google as ${user.full_name || user.email}`);
        setTimeout(() => navigate("/profile"), 1000);
      } else {
        console.error("🚨 Backend did not return user object:", res);
        throw new Error("User data missing from backend response");
      }
    } catch (err) {
      console.error("❌ Google Login Error →", err);
      setToast(`❌ ${err.message || "Google login failed"}`);
      setTimeout(() => setToast(""), 3000);
    }
  };


  const handleGoogleError = (err) => {
    console.error("❌ Google Login Failed:", err);
    setToast("❌ Google login failed");
    setTimeout(() => setToast(""), 3000);
  };

  // 🌐 Facebook login redirect
  const handleFacebookLogin = () => {
    if (!BACKEND_URL) {
      alert("Backend URL not set in .env (REACT_APP_API_URL)");
      return;
    }
    console.log("🌍 Redirecting to Facebook OAuth:", `${BACKEND_URL}/auth/facebook`);
    window.location.href = `${BACKEND_URL}/auth/facebook`;
  };

  return (
    <div className="relative flex py-12 items-center justify-center min-h-screen   bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50 overflow-hidden">
          <div className="relative z-10 bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[32px]
    shadow-2xl
    hover:shadow-purple-300/40
    hover:scale-[1.02]
    transition-all
    duration-300 rounded-3xl shadow-lg p-6 w-full max-w-lg">
                      
              <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[32px]
        overflow-hidden
        h-full
        p-6
        "
    >
        <img
          src={Logo}
          alt="Perkyyy Logo"
          className="w-52 h-52 mx-auto  object-contain mb-12 "
        />

        {toast && (
          <p className="text-center mb-4 text-[#FF6748] font-medium">{toast}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium text-xl mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-600 font-medium text-xl mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <NeonGradientButton
              type="submit"
              label="Login"
              customColors={{
                from: "#ff7cb7ff",
                via: "#EC3186",
                to: "#ff7cb7ff",
                shadow: "#EC3186",
              }}
              icon={<ChevronsRight size={24} />}
              className="py-4 sm:py-4 text-2xl w-full"
            />
          </div>
        </form>

        {/* 🔹 OAuth Buttons Section */}
        {/* <div className="flex flex-col space-y-3 mt-6">
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
            />
          </div>

          <button
            onClick={handleFacebookLogin}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg p-3 hover:bg-gray-100 transition"
          >
            <img
              src="https://www.svgrepo.com/show/157818/facebook.svg"
              alt="Facebook"
              className="w-5 h-5"
            />
            <span className="text-gray-700 font-medium">
              Continue with Facebook
            </span>
          </button>
        </div> */}

        <div className="flex justify-between mt-4 text-md">
          <Link to="/forgot-password" className="text-[#EC3186] hover:underline">
            Forgot Password?
          </Link>
          <Link to="/register" className="text-[#EC3186] hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Login;