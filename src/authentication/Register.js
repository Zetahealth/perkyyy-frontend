// src/pages/Register.js
import React, { useState } from "react";
import { ChevronsRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import Logo from "../assets/image-removebg-preview.png";
import authService from "../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("user");
  const [termsChecked, setTermsChecked] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});


  const showToast = (msg) => {
    console.log("🔔 [Toast]", msg);
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };
  const validateForm = () => {
    let newErrors = {};

    // Full Name
    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (fullName.length < 3) {
      newErrors.fullName = "Minimum 3 characters required";
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone Number
    const phoneRegex = /^[6-9]\d{9}$/; // Indian format
    if (!phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!phoneRegex.test(phoneNumber)) {
      newErrors.phoneNumber = "Invalid phone number";
    }

    // Password Strength
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be 8+ chars, include uppercase, lowercase, number & special character";
    }

    // Confirm Password
    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Terms
    if (!termsChecked) {
      newErrors.terms = "You must accept Terms & Conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getPasswordValidationStep = () => {
    if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Add at least one lowercase letter";
    if (!/\d/.test(password)) return "Add at least one number";
    if (!/[@$!%*?&]/.test(password)) return "Add at least one special character (@$!%*?&)";
    if (password.length < 8) return "Password must be at least 8 characters long";

    return "Strong password ✅";
  };
  const getPasswordStrength = () => {
    if (!password) return "";

    if (password.length < 6) return "Weak";
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])/)) return "Medium";
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/))
      return "Strong";

    return "Weak";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast("❌ Please fix validation errors");
      return;
    }
    setLoading(true);

    console.log("🟢 [Register] Form Submitted with Data:", {
      fullName,
      email,
      password,
      confirmPassword,
      phoneNumber,
      role,
      termsChecked,
    });

    // ✅ Frontend validations
    // if (!fullName || !email || !password || !confirmPassword || !phoneNumber) {
    //   return showToast("❌ Please fill all fields");
    // }
    // if (password !== confirmPassword) {
    //   return showToast("❌ Passwords do not match");
    // }
    // if (!termsChecked) {
    //   return showToast("❌ You must agree to the Terms & Conditions");
    // }

    setLoading(true);
    console.log("⏳ [Register] Sending registration request...");

    try {
      const response = await authService.register({
        fullName,
        email,
        password,
        confirmPassword,
        role,
        phoneNumber,
      });

      console.log("✅ [Register] Registration Successful →", response);

      // ✅ Extract and structure backend response
      const userData = response?.user || {};
      const currentUser = {
        id: userData.id || "",
        full_name: userData.full_name || "",
        email: userData.email || "",
        phone_number: userData.phone_number || "",
        role: userData.role || "user",
        qr_code_url: response?.qr_code_url || "",
        apple_wallet_pass_url: response?.apple_wallet_pass_url || "",
        message: response?.message || "User signed up successfully",
      };

      console.log("💾 [Register] Prepared currentUser →", currentUser);
      // 🧹 Remove all previous session-related data
      localStorage.removeItem("currentUser");
      localStorage.removeItem("perkyyy_user");
      localStorage.removeItem("token");
      localStorage.removeItem("businessId");   // ✅ added
      localStorage.removeItem("merchantId");   // (if you use this anywhere)
      localStorage.removeItem("role");         // (optional if stored separately)
      // ✅ Save user details to localStorage
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      localStorage.setItem("perkyyy_user", JSON.stringify(currentUser));

      console.log("✅ [Register] User data saved to localStorage");

      showToast("✅ Registered successfully!");

      // ✅ Redirect based on role
      const backendRole = currentUser.role?.toLowerCase() || "user";
      setTimeout(() => {
        console.log(`➡️ [Redirect] Backend role → ${backendRole}`);

        switch (backendRole) {
          case "user":
            navigate("/qrcode");
            break;
          case "merchant":
            navigate("/merchant-dashboard");
            break;
          case "cashier":
            navigate("/cashier/dashboard");
            break;
          case "admin":
            navigate("/dashboard");
            break;
          default:
            navigate("/");
            break;
        }
      }, 1200);
    } catch (error) {
      console.error("❌ [Register] Registration Error →", error);
      showToast(`❌ ${error.message || "Registration failed"}`);
    } finally {
      console.log("🧹 [Register] Resetting loading state");
      setLoading(false);
    }
  };


  return (
    <div className="relative flex py-12 items-center justify-center min-h-screen   bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50 overflow-hidden">
              {/* <div
            className="
  min-h-screen
  relative
  overflow-hidden
  bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50
  py-8 lg:py-24
  "
        > */}
            {/* Glow Effects */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />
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
    duration-300 rounded-3xl shadow-lg p-6 w-full max-w-4xl">
                      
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

        <img src={Logo} alt="Perkyyy Logo" className="w-52 h-52 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-[#EC3186] text-center mb-4">
          Register
        </h1>

        {toast && (
          <p className="text-center mb-4 text-[#FF6748] font-medium">{toast}</p>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <InputField
            label="Full Name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            error={errors.fullName}
          />

          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            error={errors.email}
          />

          <InputField
            label="Phone Number"
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter your phone number"
            error={errors.phoneNumber}
          />

          <div>

            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => {
                const value = e.target.value;
                setPassword(value);

                setErrors((prev) => ({
                  ...prev,
                  password: "",
                  confirmPassword:
                    confirmPassword && value !== confirmPassword
                      ? "Passwords do not match"
                      : "",
                }));
              }}
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
              placeholder="Enter your password"
              error={errors.password}
            />
            {isPasswordFocused && (
              <p
                className={`text-sm mt-1 ${getPasswordValidationStep() === "Strong password ✅"
                  ? "text-green-500"
                  : "text-red-500"
                  }`}
              >
                {getPasswordValidationStep()}
              </p>
            )}
          </div>
          <InputField
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              const value = e.target.value;
              setConfirmPassword(value);

              setErrors((prev) => ({
                ...prev,
                confirmPassword:
                  password && value !== password
                    ? "Passwords do not match"
                    : "",
              }));
            }}
            placeholder="Confirm your password"
            error={errors.confirmPassword}
          />

          {/* Role selection */}
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
            >
              <option value="user">Customer</option>
              <option value="merchant">Merchant</option>
              {/* <option value="cashier">Cashier</option>
              <option value="admin">Admin</option> */}
            </select>
          </div>

          {/* Terms checkbox */}
          <div className="flex items-center gap-2 md:col-span-2">
            <input
              type="checkbox"
              checked={termsChecked}
              onChange={() => setTermsChecked(!termsChecked)}
              className="w-4 h-4"
            />
            <p>
              I agree to the{" "}
              <Link to="/terms">Terms & Conditions</Link>
            </p>
          </div>

          {errors.terms && (
            <p className="text-red-500 text-sm md:col-span-2">
              {errors.terms}
            </p>
          )}

          {/* Submit button */}
          <div className="md:col-span-2">
            <NeonGradientButton
              type="submit"
              label={loading ? "Registering..." : "Register"}
              disabled={loading}
              customColors={{
                from: "#ff7cb7ff",
                via: "#EC3186",
                to: "#ff7cb7ff",
                shadow: "#EC3186",
              }}
              icon={<ChevronsRight size={20} />}
              className="py-4 sm:py-4 text-2xl w-full"
            />
          </div>
        </form>

        <p className="mt-4 text-center text-md">
          Already have an account?{" "}
          <Link to="/login" className="text-[#EC3186] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
    </div>
  );
};

// ✅ Reusable input component
const InputField = ({
  label,
  type,
  value,
  onChange,
  placeholder,
  error,
  onFocus,
  onBlur,
}) => (
  <div className="flex flex-col">
    <label className="text-gray-600 font-medium mb-1">{label}</label>

    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e)}
      onFocus={onFocus}
      onBlur={onBlur}
      placeholder={placeholder}
      className={`w-full border-2 rounded-lg p-3 focus:outline-none focus:ring-2 
        ${error ? "border-red-500" : "border-[#EC3186] focus:ring-[#FF6748]"}`}
    />

    {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
  </div>
);

export default Register;
