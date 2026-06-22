/* -------- Wizard Modal (Create & Edit) — fixed (no render-time state updates) -------- */
import React, { useState, useEffect } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiCheckCircle,
  FiLoader,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

export default function WizardModal({
  mode = "create",
  open,
  onClose,
  form,
  setForm,
  businesses,
  onSubmitFinal,
  loading,
}) {
  const [step, setStep] = useState(1);
  const brand = "#EC3186";

  // Field-level error state (only updated on validation attempts)
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const safeBusinesses = businesses || [];

  useEffect(() => {
    if (open) {
      setStep(1);
      setErrors({});
    }
  }, [open]);

  if (!open) return null;

  /* ---------------------------
     Pure validators (NO state changes) — can be safely used in render
     --------------------------- */
  const isEmailValid = (v) => /\S+@\S+\.\S+/.test(v);
  const isPhoneValid = (v) => /^[0-9]{10}$/.test(v);

  const isStep1ValidPure = () =>
    form.full_name?.trim() !== "" &&
    form.email?.trim() !== "" &&
    isEmailValid(form.email) &&
    form.phone?.trim() !== "" &&
    isPhoneValid(form.phone) &&
    form.password?.trim() !== "";

  const isStep2ValidPure = () => !!form.merchantId && form.merchantId !== "";

  /* ---------------------------
     Stateful validators — call these only inside next() (on user action)
     --------------------------- */
  const validateStep1SetErrors = () => {
    const newErrors = {};
    if (!form.full_name?.trim()) newErrors.full_name = "Full name is required.";
    if (!form.email?.trim()) newErrors.email = "Email is required.";
    else if (!isEmailValid(form.email)) newErrors.email = "Enter a valid email address.";
    if (!form.phone?.trim()) newErrors.phone = "Phone number is required.";
    else if (!isPhoneValid(form.phone)) newErrors.phone = "Phone must be 10 digits.";
    if (!form.password?.trim()) {
      newErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2SetErrors = () => {
    const newErrors = {};
   if (!form.merchantId) newErrors.merchantId = "Select a business.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ---------------------------
     Utility: shake animation (on invalid)
     --------------------------- */
  const shake = () => {
    const box = document.getElementById("wizardStepBox");
    if (!box) return;
    box.classList.add("animate-shake");
    setTimeout(() => box.classList.remove("animate-shake"), 500);
  };

  /* ---------------------------
     Phone auto-format (simple)
     --------------------------- */
  const formatPhone = (val) => val.replace(/\D/g, "").slice(0, 10);

  /* ---------------------------
     Navigation
     --------------------------- */
  const next = () => {
    // validate before moving forward
    if (step === 1) {
      const ok = validateStep1SetErrors();
      if (!ok) {
        shake();
        return;
      }
    }
    if (step === 2) {
      const ok = validateStep2SetErrors();
      if (!ok) {
        shake();
        return;
      }
    }
    setErrors({});
    setStep((s) => Math.min(3, s + 1));
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  /* ---------------------------
     Render
     --------------------------- */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl p-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="p-5 border-b flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                {mode === "create" ? "Create Cashier" : "Edit Cashier"}
              </h3>
              <p className="text-sm text-gray-500">
                A guided flow to {mode === "create" ? "create a new cashier" : "update cashier details"}.
              </p>
            </div>
            <button onClick={onClose} className="text-sm px-3 py-1 rounded hover:bg-gray-50">
              Close
            </button>
          </div>

          {/* Stepper */}
          <div className="p-4">
            <div className="flex items-center gap-3">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-full text-white font-medium shadow-sm ${step >= s ? "" : "opacity-50"
                      }`}
                    style={{ background: step >= s ? brand : "#E6E6EA" }}
                  >
                    {s}
                  </div>
                  <span className={`hidden sm:block text-sm ${step === s ? "font-semibold" : "text-gray-500"}`}>
                    {s === 1 ? "Details" : s === 2 ? "Assign" : "Confirm"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Body */}
          <div id="wizardStepBox" className="p-6 transition-all">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <div className="relative mt-1">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EC3186]" />
                    <input
                      value={form.full_name || ""}
                      onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
                      className={`w-full pl-10 pr-3 py-3 rounded-lg border ${errors.full_name ? "border-red-500" : "border-gray-300"
                        } focus:border-[#EC3186] focus:ring-2 focus:ring-[#EC3186]/20`}
                      placeholder="Full name"
                    />
                  </div>
                  {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="relative mt-1">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EC3186]" />
                    <input
                      value={form.email || ""}
                      type="email"
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className={`w-full pl-10 pr-3 py-3 rounded-lg border ${errors.email ? "border-red-500" : "border-gray-300"
                        } focus:border-[#EC3186] focus:ring-2 focus:ring-[#EC3186]/20`}
                      placeholder="Email"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <div className="relative mt-1">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EC3186]" />
                    <input
                      value={form.phone || ""}
                      onChange={(e) => setForm((p) => ({ ...p, phone: formatPhone(e.target.value) }))}
                      className={`w-full pl-10 pr-3 py-3 rounded-lg border ${errors.phone ? "border-red-500" : "border-gray-300"
                        } focus:border-[#EC3186] focus:ring-2 focus:ring-[#EC3186]/20`}
                      placeholder="10-digit number"
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-medium text-gray-700">Password</label>
                  <div className="relative mt-1">

                    {/* Lock icon (optional replace FiUser if you want lock) */}
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EC3186]" />

                    <input
                      value={form.password || ""}
                      type={showPassword ? "text" : "password"}
                      onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                      className={`w-full pl-10 pr-10 py-3 rounded-lg border ${errors.password ? "border-red-500" : "border-gray-300"
                        } focus:border-[#EC3186] focus:ring-2 focus:ring-[#EC3186]/20`}
                      placeholder="Enter password"
                    />

                    {/* 👁️ Eye Toggle */}
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-[#fff0f6]">
                    <FiBriefcase className="w-5 h-5 text-[#EC3186]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Assign Business</p>
                    <p className="text-xs text-gray-500">Choose which Business this cashier will be linked to.</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-700">Business</label>
                  <select
                    value={form.merchantId || ""}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, merchantId: Number(e.target.value) }))
                    }
                    disabled={safeBusinesses.length === 0}
                    className={`w-full px-3 py-3 rounded-lg border ${errors.merchantId ? "border-red-500" : "border-gray-300"
                      } focus:ring-2 focus:ring-[#EC3186]/30`}
                  >
                    <option value="">
                      {safeBusinesses.length === 0
                        ? "No businesses available"
                        : "— Select Business —"}
                    </option>

                    {businesses
                      .filter((b) => !b.status || ["active", "pending"].includes(b.status))
                      .map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.business_name || b.email || `Business #${b.id}`}
                        </option>
                      ))}
                  </select>

                  {errors.merchantId && <p className="text-red-500 text-xs mt-1">{errors.merchantId}</p>}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold">Confirm details</h4>
                    <p className="text-sm text-gray-500">Review before finalizing.</p>
                  </div>
                  <FiCheckCircle className="w-6 h-6 text-[#EC3186]" />
                </div>

                <div className="bg-gray-50 p-4 rounded-lg grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Full Name</p>
                    <p className="font-medium">{form.full_name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-medium">{form.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="font-medium">{form.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Merchant</p>
                    <p className="font-medium">
                     {businesses.find((b) => String(b.id) === String(form.merchantId))?.business_name || "Unassigned"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t flex items-center justify-between">
            <div>
              {step > 1 && (
                <button onClick={back} className="px-4 py-2 rounded border hover:bg-gray-50">
                  Back
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button onClick={onClose} className="px-4 py-2 rounded border hover:bg-gray-50">Cancel</button>

              {step < 3 ? (
                <button
                  onClick={next}
                  className={`px-4 py-2 rounded-md text-white shadow ${(step === 1 && !isStep1ValidPure()) || (step === 2 && !isStep2ValidPure())
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-[#EC3186] hover:opacity-95"
                    }`}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={onSubmitFinal}
                  className="px-4 py-2 bg-[#EC3186] text-white rounded-md shadow flex items-center gap-2"
                >
                  {loading ? (<><FiLoader className="animate-spin" /> Processing</>) : (mode === "create" ? "Create & Confirm" : "Save Changes")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SHAKE ANIMATION */}
      <style>{`
        .animate-shake { animation: shake 0.35s ease-in-out; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          50% { transform: translateX(6px); }
          75% { transform: translateX(-6px); }
        }
      `}</style>
    </div>
  );
} 