import React, { useState } from "react";
import { ChevronsRight } from "lucide-react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import Logo from "../assets/image-removebg-preview.png";
import authService from "../services/authService";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  // 🔹 States for both forms
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const getPasswordValidationStep = () => {
    if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Add at least one lowercase letter";
    if (!/[@$!%*?&]/.test(password))
      return "Add at least one special character (@$!%*?&)";
    if (!/\d/.test(password)) return "Add at least one number";
    if (password.length < 8)
      return "Password must be at least 8 characters long";

    return "Strong password ✅";
  };

  // 🔹 Handle Forgot Password
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      setToast("❌ Please enter your registered email");
      setTimeout(() => setToast(""), 3000);
      return;
    }

    try {
      setLoading(true);
      const res = await authService.forgotPassword(email);
      setEmailSent(true);
    } catch (error) {
      setToast(`❌ ${error.message || "Failed to send reset link"}`);
      setTimeout(() => setToast(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Handle Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be 8+ chars, include uppercase, lowercase, number & special character";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      const res = await authService.resetPassword(token, password, confirmPassword);
      setToast(`✅ ${res.message || "Password reset successfully"}`);
      setTimeout(() => {
        setToast("");
        navigate("/login");
      }, 2500);
    } catch (error) {
      setToast(`❌ ${error.message || "Failed to reset password"}`);
      setTimeout(() => setToast(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen bg-[#feed8dff] overflow-hidden">
      <div className="relative z-10 bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">
        <img src={Logo} alt="Perkyyy Logo" className="w-52 h-52 mx-auto mb-12" />

        {toast && (
          <p className="text-center mb-4 text-[#FF6748] font-medium">{toast}</p>
        )}

        {!token && !emailSent ? (
          // 🔹 Forgot Password Form
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div className="flex flex-col">
              <label className="text-gray-600 font-medium text-xl mb-1">
                Registered Email
              </label>
              <input
                type="email"
                placeholder="Enter your registered email"
                className="w-full border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <NeonGradientButton
              type="submit"
              label={loading ? "Sending..." : "Send Reset Link"}
              disabled={loading}
              customColors={{
                from: "#ff7cb7ff",
                via: "#EC3186",
                to: "#ff7cb7ff",
                shadow: "#EC3186",
              }}
              icon={<ChevronsRight size={24} />}
              className="py-4 sm:py-4 text-2xl"
            />
          </form>
        ) : !token && emailSent ? (
          // ✅ Success Message UI
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-green-600">
              Check Your Email 📩
            </h2>
            <p className="text-gray-600 mb-4">
              We’ve sent a password reset link to your email.
            </p>
            <Link to="/login" className="text-[#EC3186] underline">
              Back to Login
            </Link>
          </div>
        ) : (
          // 🔐 Reset Password Form
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="flex flex-col">
              <label className="text-gray-600 font-medium text-xl mb-1">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  className={`w-full border-2 rounded-lg p-3 pr-10 focus:outline-none focus:ring-2 
        ${errors.password ? "border-red-500" : "border-[#EC3186] focus:ring-[#FF6748]"}`}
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
                />

                {/* 👁 Eye Icon */}
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </span>
              </div>

              {errors.password && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.password}
                </span>
              )}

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


            <div className="flex flex-col">
              <label className="text-gray-600 font-medium text-xl mb-1">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  className={`w-full border-2 rounded-lg p-3 pr-10 focus:outline-none focus:ring-2 
        ${errors.confirmPassword ? "border-red-500" : "border-[#EC3186] focus:ring-[#FF6748]"}`}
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
                />

                {/* 👁 Eye Icon */}
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? (
                    <FiEyeOff size={20} />
                  ) : (
                    <FiEye size={20} />
                  )}
                </span>
              </div>

              {errors.confirmPassword && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            <NeonGradientButton
              type="submit"
              label={loading ? "Resetting..." : "Reset Password"}
              disabled={loading}
              customColors={{
                from: "#ff7cb7ff",
                via: "#EC3186",
                to: "#ff7cb7ff",
                shadow: "#EC3186",
              }}
              icon={<ChevronsRight size={24} />}
              className="py-4 sm:py-4 text-2xl"
            />
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
