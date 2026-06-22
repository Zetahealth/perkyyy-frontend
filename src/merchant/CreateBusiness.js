import React, { useState, useEffect } from "react";
import {
  ChevronsRight,
  Building2,
  Phone,
  Globe,
  Mail,
  Lock,
  Award,
  User,
} from "lucide-react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import merchantService from "../services/merchantService";
import merchantBusinessSetupService from "../services/merchantService/merchantBusinessSetupService";
import { Link, useNavigate } from "react-router-dom";

const CreateBusiness = () => {
  const [businessData, setBusinessData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    gstin: "",
    owner_name: "",
    website: "",
    password: "",
    points_per_referral: "",

    // ✅ ADD THESE
    time: "",
    description: "",
    categories: "",
  });
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [createdBusiness, setCreatedBusiness] = useState(null); // ✅ Store full response
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const CATEGORY_OPTIONS = [
    "Restaurant",
    "Cafe",
    "Retail",
    "Salon",
    "Gym",
    "Hospital",
    "Pharmacy",
    "Supermarket",
    "Clothing",
    "Electronics",
  ];
  // 🧠 Load current merchant (if already logged in)
  useEffect(() => {
    const saved =
      localStorage.getItem("currentUser") ||
      localStorage.getItem("perkyyy_user");

    if (saved) {
      try {
        const user = JSON.parse(saved);
        setCurrentUser(user);

        // ✅ Prefill ONLY safe fields
        setBusinessData((prev) => ({
          ...prev,
          email: user?.email || "",
          owner_name: user?.full_name || user?.name || "",
        }));

      } catch (err) {
        console.error("Failed to parse stored user:", err);
      }
    }
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleChange = (e) => {
    setBusinessData({ ...businessData, [e.target.name]: e.target.value });
  };

  const handleEdit = () => {
    setBusinessData({
      name: createdBusiness.name || "",
      address: createdBusiness.address || "",
      email: createdBusiness.email || "",
      phone: createdBusiness.phone || "",
      gstin: createdBusiness.gstin || "",
      owner_name: createdBusiness.owner_name || "",
      website: createdBusiness.website || "",
      password: "", // ⚠️ keep empty for safety
      points_per_referral: createdBusiness.points_per_referral || "",
      time: createdBusiness.time || "",
      description: createdBusiness.description || "",
      categories: createdBusiness.categories || "",
    });

    setCreatedBusiness(null);
    setIsEditing(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "name",
      "address",
      "email",
      "phone",
      "gstin",
      "owner_name",
      "website",
      "password",
      "points_per_referral",
      "time",
      "description",
      "categories",
    ];

    for (const field of requiredFields) {

      // ✅ Skip password validation in edit mode
      if (field === "password" && isEditing) {
        continue;
      }

      if (!businessData[field]) {
        return showToast(`❌ Please fill ${field.replace("_", " ")} field`);
      }
    }

    setLoading(true);

    try {
      const businessId = localStorage.getItem("businessId");

      let response;

      // 🔥 MAIN FIX: decide create vs update
      if (isEditing && businessId) {
        console.log("✏️ Updating business...");
        response = await merchantService.updateBusiness(
          businessId,
          businessData
        );
      } else {
        console.log("🆕 Creating business...");
        response = await merchantService.createBusiness(businessData);
      }

      console.log("📦 Response:", response);

      const business = response?.business;

      // ✅ Store ID if new
      if (business?.id) {
        localStorage.setItem("businessId", business.id.toString());
      }

      // ✅ Fetch updated data
      if (business?.id || businessId) {
        const id = business?.id || businessId;

        const res =
          await merchantBusinessSetupService.getBusinessDetails(id);

        const fullBusiness = res?.business;

        setCreatedBusiness(fullBusiness);
        setQrCode(fullBusiness?.qr_url || "");
      }

      showToast(
        isEditing
          ? "✅ Business updated successfully!"
          : "✅ Business created successfully!"
      );

      // ✅ Reset editing state
      setIsEditing(false);

      // ✅ Reset form
      setBusinessData({
        name: "",
        address: "",
        email: "",
        phone: "",
        gstin: "",
        owner_name: "",
        website: "",
        password: "",
        points_per_referral: "",
        time: "",
        description: "",
        categories: "",
      });

    } catch (error) {
      console.error("❌ Error:", error);
      showToast(error.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const businessId = localStorage.getItem("businessId");

        if (!businessId) return;

        console.log("📡 Fetching Business ID:", businessId);

        const res =
          await merchantBusinessSetupService.getBusinessDetails(businessId);

        const business = res?.business;

        setCreatedBusiness(business);
        setQrCode(business?.qr_url || "");

      } catch (error) {
        console.error("❌ Failed to fetch business:", error);
      }
    };

    fetchBusiness();
  }, []);

  // ✅ Handle reset to create another business
  const handleReset = () => {
    setCreatedBusiness(null);
    setQrCode("");
  };

  return (
    <div className="relative flex flex-col mx-6 py-12 pt-24 mt-12 items-center justify-start min-h-screen bg-[#ffd900ff] overflow-hidden px-6 md:px-12">
      {/* 🧾 Merchant Details (Top Section) */}
      {currentUser && (
        <div className="w-full mb-8">
          <h2 className="text-4xl font-bold text-[#EC3186] mb-2">
            {isEditing ? "Edit Business" : "Create Business"} <span>: {currentUser.full_name}</span>
          </h2>
          <p className="text-gray-800 text-lg mb-4">
            Manage your business creation and referrals.
          </p>
        </div>
      )}

      <div className="px-12 relative z-10 bg-white rounded-3xl shadow-lg p-6 w-full">
        {toast && (
          <p className="text-center mb-4 text-[#FF6748] font-medium">{toast}</p>
        )}

        {/* ✅ If business is created, show success card */}
        {createdBusiness ? (
          <div className="flex flex-col items-center text-center py-8">

            {/* 🏢 Name */}
            <h2 className="text-3xl font-bold text-[#EC3186] mb-2">
              {createdBusiness.name}
            </h2>

            {/* 👤 Owner */}
            <p className="text-gray-700 text-lg mb-4">
              Owned by :
              <span className="font-semibold">
                {createdBusiness.owner_name || "Merchant"}
              </span>
            </p>

            {/* 📷 QR */}
            {qrCode && (
              <div className="flex flex-col items-center">
                <img
                  src={qrCode}
                  alt="Business QR Code"
                  className="w-56 h-56 border-4 border-[#EC3186] rounded-2xl shadow-lg"
                />
                <p className="text-gray-600 mt-3 font-medium">
                  Scan this QR to connect with your business
                </p>
              </div>
            )}

            {/* 📊 DETAILS */}
            <div className="mt-6 w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-lg">

              <p className="flex items-center gap-2">
                <Mail className="text-[#EC3186]" size={20} />
                {createdBusiness.email}
              </p>

              <p className="flex items-center gap-2">
                <Phone className="text-[#EC3186]" size={20} />
                {createdBusiness.phone}
              </p>

              <p className="flex items-center gap-2">
                <Globe className="text-[#EC3186]" size={20} />
                {createdBusiness.address}
              </p>

              <p className="flex items-center gap-2">
                <Globe className="text-[#EC3186]" size={20} />
                {createdBusiness.website}
              </p>

              <p className="flex items-center gap-2">
                <Award className="text-[#EC3186]" size={20} />
                GSTIN: <span className="font-semibold">{createdBusiness.gstin}</span>
              </p>

              <p className="flex items-center gap-2">
                <Award className="text-[#EC3186]" size={20} />
                Referral: <span className="font-semibold">{createdBusiness.referral_token}</span>
              </p>

              <p className="flex items-center gap-2">
                <User className="text-[#EC3186]" size={20} />
                Points: <span className="font-semibold">{createdBusiness.points_per_referral}</span>
              </p>

              <p className="flex items-center gap-2">
                <Globe className="text-[#EC3186]" size={20} />
                Country: {createdBusiness.country || "Not set"}
              </p>

              <p className="flex items-center gap-2">
                <Globe className="text-[#EC3186]" size={20} />
                Currency: {createdBusiness.currency || "Not set"}
              </p>

              <p className="flex items-center gap-2">
                <Globe className="text-[#EC3186]" size={20} />
                Timezone: {createdBusiness.time_zone || "Not set"}
              </p>

              <p className="flex items-center gap-2">
                <Award className="text-[#EC3186]" size={20} />
                Status: {createdBusiness.status || "Pending"}
              </p>

              <p className="flex items-center gap-2">
                <Award className="text-[#EC3186]" size={20} />
                Progress: {createdBusiness.onboarding_progress}%
              </p>

              {/* FULL WIDTH ROW */}
              <p className="md:col-span-2 flex items-center gap-2 justify-center">
                <Award className="text-[#EC3186]" size={20} />
                {createdBusiness.progress_message}
              </p>

            </div>

            {/* 🔘 BUTTON */}
            <div className="mt-8 w-full md:w-1/2">
              <NeonGradientButton
                onClick={() => navigate("/business-profile")}
                label=" Business Profile"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                icon={<ChevronsRight size={20} />}
                className="py-4 text-lg w-full"
              />
              <NeonGradientButton
                onClick={() => handleEdit()}
                label=" Edit Business"
                customColors={{
                  from: "#4facfe",
                  via: "#00f2fe",
                  to: "#4facfe",
                  shadow: "#00c6ff",
                }}
                className="py-4 text-lg w-full mt-4"
              />
            </div>

          </div>
        ) : (
          // ✅ Show form only when business not created
          <>
            {/* QR Code Display (if already available) */}
            {qrCode && (
              <div className="flex flex-col items-center mb-4">
                <img
                  src={qrCode}
                  alt="Business QR Code"
                  className="w-48 h-48 border-4 border-[#EC3186] rounded-xl p-2"
                />
                <p className="text-gray-600 mt-2 font-medium">
                  Share this QR with your users
                </p>
              </div>
            )}

            {/* Form Section */}
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black"
            >
              <InputField
                label="Business Name"
                name="name"
                type="text"
                icon={<Building2 className="text-[#EC3186]" />}
                value={businessData.name}
                onChange={handleChange}
                placeholder="Enter business name"
              />

              <InputField
                label="Owner Name"
                name="owner_name"
                type="text"
                icon={<User className="text-[#EC3186]" />}
                value={businessData.owner_name}
                onChange={handleChange}
                placeholder="Enter owner name"
              />
              <div className="flex flex-col">
                <label className="text-gray-600 font-medium mb-1">
                  Categories
                </label>

                <div className="flex items-center border-2 border-[#EC3186] rounded-lg px-3">
                  <Award className="text-[#EC3186] mr-2" />

                  <select
                    name="categories"
                    value={businessData.categories}
                    onChange={handleChange}
                    className="w-full p-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
                  >
                    <option value="">Select Category</option>

                    {CATEGORY_OPTIONS.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <InputField
                label="Email"
                name="email"
                type="email"
                icon={<Mail className="text-[#EC3186]" />}
                value={businessData.email}
                onChange={handleChange}
                placeholder="Enter business email"
              />

              <InputField
                label="Phone"
                name="phone"
                type="text"
                icon={<Phone className="text-[#EC3186]" />}
                value={businessData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />

              <InputField
                label="Address"
                name="address"
                type="text"
                icon={<Globe className="text-[#EC3186]" />}
                value={businessData.address}
                onChange={handleChange}
                placeholder="Enter business address"
              />

              <InputField
                label="GSTIN"
                name="gstin"
                type="text"
                icon={<Award className="text-[#EC3186]" />}
                value={businessData.gstin}
                onChange={handleChange}
                placeholder="Enter GST number"
              />
              <InputField
                label="Business Time"
                name="time"
                type="text"
                icon={<Globe className="text-[#EC3186]" />}
                value={businessData.time}
                onChange={handleChange}
                placeholder="9:00 AM - 10:00 PM"
              />
              <InputField
                label="Website"
                name="website"
                type="text"
                icon={<Globe className="text-[#EC3186]" />}
                value={businessData.website}
                onChange={handleChange}
                placeholder="https://yourwebsite.com"
              />

              <div className="flex flex-col">
                <label className="text-gray-600 font-medium mb-1">
                  Password
                </label>

                <div className="flex items-center border-2 border-[#EC3186] rounded-lg px-3">
                  <Lock className="text-[#EC3186] mr-2" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={businessData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="w-full p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
                  />

                  {/* 👁️ React Icon Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="ml-2 text-gray-500 hover:text-[#EC3186] transition"
                  >
                    {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                  </button>
                </div>
              </div>

              <InputField
                label="Points Per Referral"
                name="points_per_referral"
                type="number"
                icon={<Award className="text-[#EC3186]" />}
                value={businessData.points_per_referral}
                onChange={handleChange}
                placeholder="Enter referral points"
              />
              <div className="flex flex-col md:col-span-2">
                <label className="text-gray-600 font-medium mb-1">
                  Business Description
                </label>
                <textarea
                  name="description"
                  value={businessData.description}
                  onChange={handleChange}
                  placeholder="Enter business description..."
                  rows={4}
                  className="border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
                />
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <NeonGradientButton
                  type="submit"
                  label={
                    loading
                      ? isEditing
                        ? "Updating..."
                        : "Creating..."
                      : isEditing
                        ? "Update Business"
                        : "Create Business"
                  }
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

            <p className="mt-4 text-center text-lg">

              <Link to="/merchant-business" className="text-[#EC3186] hover:underline">
                Go to Business
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

// ✅ Reusable Input Field Component
const InputField = ({ label, icon, name, type, value, onChange, placeholder }) => (
  <div className="flex flex-col">
    <label className="text-gray-600 font-medium mb-1">{label}</label>
    <div className="flex items-center border-2 border-[#EC3186] rounded-lg px-3">
      {icon && <div className="mr-2">{icon}</div>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full p-3 focus:outline-none focus:ring-2 focus:ring-[#FF6748]"
      />
    </div>
  </div>
);

export default CreateBusiness;
