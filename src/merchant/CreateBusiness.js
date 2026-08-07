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
    <div className="relative flex flex-col mx-6 py-12 pt-24 mt-12 items-center justify-start min-h-screen overflow-hidden px-6 md:px-12">
      {/* 🧾 Merchant Details (Top Section) */}
      {currentUser && (
        <div className="w-full mb-8">
          <h2 className="text-4xl font-bold text-[#1e1b4b] mb-2">
            {isEditing ? "Edit Business" : "Create Business"} <span>: {currentUser.full_name}</span>
          </h2>
          <p className="text-gray-500 text-lg mb-4">
            Manage your business creation and referrals.
          </p>
        </div>
      )}

      <div className=" relative z-10 bg-white rounded-3xl shadow-lg  w-full bg-gradient-to-br
                      from-pink-500
                      via-purple-700
                      to-blue-600
                      p-[1px]
                      rounded-[32px]
                      shadow-2xl
                      hover:shadow-purple-300/40
                      transition-all
                      duration-300
                    ">
                                    <div
                className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                   
                        overflow-hidden
                        text-center
                      "
              >
        {toast && (
          <p className="text-center mb-4 text-[#FF6748] font-medium">{toast}</p>
        )}

        {/* ✅ If business is created, show success card */}
        {createdBusiness ? (
<div
  className="
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  p-[1px]
  rounded-[32px]
  shadow-2xl
"
>
  <div
    className="
    relative
    bg-white/95
    backdrop-blur-xl
    rounded-[32px]
    overflow-hidden
    p-8
    lg:p-10
    "
  >
    {/* Glow */}
    <div className="absolute -top-16 right-0 w-72 h-72 bg-pink-400/10 rounded-full blur-[120px]" />
    <div className="absolute bottom-0 -left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-[120px]" />

    <div className="relative">

      {/* Badge */}
      {/* <div className="flex  mb-5">
        <span className="inline-flex px-5 py-2 rounded-full bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 text-[#EC3186] font-semibold">
          Business Profile
        </span>
      </div> */}

      {/* Business Name */}
      <h2 className="text-4xl font-bold text-[#1e1b4b] text-center">
        {createdBusiness.name}
      </h2>

      <p className="text-gray-500 text-lg text-center mt-2">
        Owned by
        <span className=" text-xl font-semibold text-[#1e1b4b] ml-2">
          {createdBusiness.owner_name || "Merchant"}
        </span>
      </p>

      {/* QR */}
      {qrCode && (
        <div className="flex justify-center mt-4">
          <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 border border-purple-100 rounded-[28px] p-6 shadow-lg">
            <img
              src={qrCode}
              alt="Business QR Code"
              className="w-56 h-56 bg-white rounded-2xl  shadow"
            />

          </div>
        </div>
      )}

      {/* Details */}

      <div className="grid md:grid-cols-2 gap-5 mt-10">

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Mail className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-lg text-gray-500">Email: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b] break-all">
            {createdBusiness.email}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Phone className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Phone: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.phone}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Globe className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Address: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.address}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Globe className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Website: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b] break-all">
            {createdBusiness.website}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Award className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">GSTIN: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.gstin}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Award className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Referral Code: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.referral_token}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <User className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Referral Points: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.points_per_referral}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Globe className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Country: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.country || "Not set"}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Globe className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Currency: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.currency || "Not set"}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Globe className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Timezone: {" "}</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.time_zone || "Not set"}
          </p>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Award className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Status</p>

          <span className="inline-flex px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
            {createdBusiness.status || "Pending"}
          </span>
        </div>

        <div className=" flex gap-1 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-5">
          <Award className="text-[#EC3186] mb-3 w-8 h-8" />
          <p className="text-xl text-gray-500">Onboarding Progress</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.onboarding_progress}%
          </p>
        </div>

        <div className="md:col-span-2 bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-6 text-center">
          <p className="text-gray-500 mb-2">Progress Message</p>
          <p className=" text-xl font-semibold text-[#1e1b4b]">
            {createdBusiness.progress_message}
          </p>
        </div>

      </div>

      {/* Buttons */}

      <div className="flex flex-col md:flex-row gap-5 mt-10">

        <NeonGradientButton
          onClick={() => navigate("/business-profile")}
          label="Business Profile"
          icon={<ChevronsRight size={20} />}
          className="flex-1 py-4 text-lg"
        />

        <NeonGradientButton
          onClick={handleEdit}
          label="Edit Business"
          customColors={{
            from: "#4facfe",
            via: "#00c6fe",
            to: "#4facfe",
            shadow: "#00c6fe",
          }}
          className="flex-1 py-4 text-lg"
        />

      </div>

    </div>

  </div>
</div>
        ) : (
          // ✅ Show form only when business not created
          <>
            {/* QR Code Display (if already available) */}
           {qrCode && (
  <div className="flex flex-col items-center mb-4 pt-6 ">

    <div className=" border-2 border-purple-100 rounded-[28px] shadow-lg">

      <img
        src={qrCode}
        alt="Business QR Code"
        className="w-56 h-56 rounded-2xl bg-white p-2 shadow-md"
      />

    </div>

    <p className="text-gray-500 mt-5 text-lg">
      Share this QR code with your customers
    </p>

  </div>
)}

            {/* Form Section */}
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black px-8 items-left"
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
                    className="w-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                  className="border-2 border-[#EC3186] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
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

            <p className="mt-4 text-center text-lg pb-4">

              <Link to="/merchant-business" className="text-[#EC3186] hover:underline">
                Go to Business
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
    </div>
  );
};

// ✅ Reusable Input Field Component
const InputField = ({ label, icon, name, type, value, onChange, placeholder }) => (
  <div className="flex flex-col">
    <label className="text-gray-600 font-medium mb-1">{label}</label>
    <div className="flex items-center border-2 border-[#EC3186] rounded-lg pl-3">
      {icon && <div className="mr-2">{icon}</div>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg"
      />
    </div>
  </div>
);

export default CreateBusiness;
