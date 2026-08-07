import React, { useState, useEffect } from "react";
import {
    UploadCloud,
    Store,
    Globe,
    Users,
    BarChart3,
    CreditCard,
    Eye,
    ChevronsRight,
} from "lucide-react";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService";
import UserProfileService from "../../services/userService/userProfileService";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import merchantDashboardService from "../../services/merchantService/merchantDashboardService";
const BusinessProfileSetup = () => {
    const [businessSize, setBusinessSize] = useState("Solo");
    const [business, setBusiness] = useState(null);
    const [loading, setLoading] = useState(true);
    const [logoFile, setLogoFile] = useState(null);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [preview, setPreview] = useState(null);
    const [branding, setBranding] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        industry_option: "",
        business_size: "",
        country: "",
        currency: "",
        time_zone: "",
        website: "",
    });
    const businessId = Number(localStorage.getItem("businessId"));

    const fetchBusinessDetails = async () => {
        try {
            setLoading(true);

            const res =
                await merchantBusinessSetupService.getBusinessDetails(
                    businessId
                );

            console.log("📦 Business Details:", res);

            setBusiness(res?.business || null);

            if (res?.business) {
                const b = res.business;

                setFormData({
                    name: b.name || "",
                    industry_option: b.industry_option || "",
                    business_size: b.business_size || "",
                    country: b.country || "",
                    currency: b.currency || "",
                    time_zone: b.time_zone || "",
                    website: b.website || "",
                });

                setBusinessSize(b.business_size || "Solo");
            }
            if (res?.business?.business_size) {
                setBusinessSize(res.business.business_size);
            }

        } catch (err) {
            console.error("Failed to fetch business details", err);
        } finally {
            setLoading(false);
        }
    };
    const fetchBranding = async () => {
        try {
            console.log("🚀 Fetching Branding...");

            const res = await merchantDashboardService.getBranding();

            console.log("✅ Branding API Response:", res);

            const data = res.data || res;

            setBranding(data);

        } catch (err) {

            setBranding(null);
        }
    };
    useEffect(() => {
        if (!businessId) return;

        fetchBusinessDetails();
        fetchProfilePreview();
        fetchBranding();
    }, [businessId]);


    // ==========================================
    // 👀 GET Profile Preview
    // ==========================================
    const fetchProfilePreview = async () => {
        try {
            if (!businessId) return;

            const res =
                await merchantBusinessSetupService.getProfilePreview(businessId);

            console.log("👀 Profile Preview:", res);

            if (res?.status === "ok") {
                setPreview(res.preview);
            }

        } catch (err) {
            console.error("Failed to fetch preview", err);
        }
    };


    // ==========================================
    // 🖼 Upload Logo
    // ==========================================
    const handleLogoUpload = async () => {
        try {
            if (!logoFile) return;

            setUploadingLogo(true);

            await merchantBusinessSetupService.uploadLogo(
                businessId,
                logoFile
            );

            alert("Logo uploaded successfully!");

            setLogoFile(null);

            await fetchProfilePreview(); // 🔥 refresh preview

        } catch (err) {
            console.error("Logo upload failed", err);
            alert("Logo upload failed");
        } finally {
            setUploadingLogo(false);
        }
    };

    // ==========================================
    // ✏️ Update Business Profile
    // ==========================================
    const handleUpdateProfile = async (complete = false) => {
        try {
            const payload = {
                business: {
                    ...formData,
                },
                complete_setup: complete,
            };

            console.log("Updating profile with:", payload);

            await merchantBusinessSetupService.updateBusinessProfile(
                businessId,
                payload
            );

            alert("Profile updated successfully!");

            await fetchBusinessDetails();
            await fetchProfilePreview();

        } catch (err) {
            console.error("Update failed", err);
            alert("Failed to update profile");
        }
    };


    const [errors, setErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState("");

    const checkPasswordStrength = (password) => {
        if (password.length < 6) return "Weak";

        const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/;

        if (strongRegex.test(password)) return "Strong";

        return "Medium";
    };

    const [passwordData, setPasswordData] = useState({
        current_password: "",
        new_password: "",
        confirm_password: ""
    });



    useEffect(() => {
        if (passwordData.new_password) {
            setPasswordStrength(checkPasswordStrength(passwordData.new_password));
        } else {
            setPasswordStrength("");
        }
    }, [passwordData.new_password]);

    const validatePasswords = () => {

        const newErrors = {};

        if (!passwordData.current_password) {
            newErrors.current_password = "Current password is required";
        }

        if (!passwordData.new_password) {
            newErrors.new_password = "New password is required";
        }

        if (!passwordData.confirm_password) {
            newErrors.confirm_password = "Confirm password is required";
        }

        if (passwordData.current_password === passwordData.new_password) {
            newErrors.new_password = "New password must be different from current password";
        }

        if (passwordData.new_password !== passwordData.confirm_password) {
            newErrors.confirm_password = "Passwords do not match";
        }

        if (passwordData.new_password.length < 6) {
            newErrors.new_password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    let userId = null;

    try {
        const storedUser = localStorage.getItem("currentUser");
        const currentUser = storedUser ? JSON.parse(storedUser) : null;
        userId = currentUser?.id;
        console.log("👤 Current user:", currentUser);
    } catch (error) {
        console.error("❌ Failed to parse currentUser:", error);
    }

    const handlePasswordChange = async () => {

        if (!validatePasswords()) return;

        try {

            console.log("🔐 Updating password:", passwordData);

            const response = await UserProfileService.changePassword(userId, passwordData);

            console.log("✅ Password updated:", response);

            showToast(response?.message || "Password updated successfully", "success");

            setPasswordData({
                current_password: "",
                new_password: "",
                confirm_password: ""
            });

            setPasswordStrength("");

        } catch (error) {

            console.error("❌ Password update failed:", error);

            showToast("Failed to update password", "error");

        }

    };

    if (loading) {
        return <div className="p-10 text-gray-500">Loading business profile...</div>;
    }

    return (
        <div className="px-8">
            {/* Title */}
            <div>
                <h1 className="text-5xl font-bold text-[#093A66] mb-2">
                    Business Profile setup
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    Tell us about your business to personalize your experience
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* LEFT SIDE */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Upload Logo */}
                    <div
                        className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
"
                    >
                        <div
                            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-8
text-center
"
                        >
                            <div
                                className="
w-20
h-20
mx-auto
rounded-3xl
bg-gradient-to-br
from-pink-500
to-purple-700
flex
items-center
justify-center
shadow-xl
mb-4
"
                            >
                                <UploadCloud className="text-white w-10 h-10" />
                            </div>
                            <input
                                type="file"
                                hidden
                                id="logoUpload"
                                onChange={(e) => setLogoFile(e.target.files[0])}
                            />

                            <label
                                htmlFor="logoUpload"
                                className="bg-pink-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-pink-700 transition cursor-pointer"
                            >
                                Select Branding
                            </label>
                            <p className="text-md text-gray-600 pt-4">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-md text-gray-400">
                                SVG, PNG, JPG (max. 800×400px)
                            </p>
                            {logoFile && (
                                <button
                                    onClick={handleLogoUpload}
                                    disabled={uploadingLogo}
                                    className="mt-3 bg-green-600 text-white px-4 py-2 rounded-md text-sm"
                                >
                                    {uploadingLogo ? "Uploading..." : "Upload Logo"}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Business Details */}
                    <div
                        className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
"
                    >
                        <div
                            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-8
text-center
">
                            <h2 className="text-2xl font-semibold text-[#093A66] mb-6">
                                Business Details
                            </h2>

                            {/* Name + Industry */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Business Name */}
                                <div>
                                    <label className="block text-md font-medium text-gray-700 mb-1">
                                        Business Name
                                    </label>
                                    <input
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>

                                {/* Industry */}
                                <div>
                                    <label className="block text-md font-medium text-gray-700 mb-1">
                                        Business Type / Industry
                                    </label>
                                    <input
                                        value={formData.industry_option}
                                        onChange={(e) =>
                                            setFormData({ ...formData, industry_option: e.target.value })
                                        }
                                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                            </div>

                            {/* Business Size */}
                            <div className="mt-6">
                                <label className="block text-md font-semibold text-gray-700 mb-2">
                                    Business Size
                                </label>

                                <div
                                    className="
grid
grid-cols-2
md:grid-cols-4
gap-3
"
                                >
                                    {["Solo", "Small Team", "Growing", "Enterprise"].map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => {
                                                setBusinessSize(size);
                                                setFormData({ ...formData, business_size: size });
                                            }}
                                            className={`flex-1 py-2 rounded-md font-medium transition
            ${formData.business_size === size
                                                    ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-xl"
                                                    : "bg-white border border-purple-100 text-[#1e1b4b] hover:bg-purple-50"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Country + Currency + Timezone */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                                {/* Country */}
                                <div>
                                    <label className="block text-md font-medium text-gray-700 mb-1">
                                        Country
                                    </label>
                                    <input
                                        value={formData.country}
                                        onChange={(e) =>
                                            setFormData({ ...formData, country: e.target.value })
                                        }
                                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>

                                {/* Currency */}
                                <div>
                                    <label className="block text-md font-medium text-gray-700 mb-1">
                                        Currency
                                    </label>
                                    <input
                                        value={formData.currency}
                                        onChange={(e) =>
                                            setFormData({ ...formData, currency: e.target.value })
                                        }
                                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>

                                {/* Time Zone */}
                                <div>
                                    <label className="block text-md font-medium text-gray-700 mb-1">
                                        Time Zone
                                    </label>
                                    <input
                                        value={formData.time_zone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, time_zone: e.target.value })
                                        }
                                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                            </div>

                            {/* Website */}
                            <div className="mt-6">
                                <label className="block text-md font-medium text-gray-700 mb-1">
                                    Website / App URL <span className="text-gray-400">(Optional)</span>
                                </label>
                                <input
                                    value={formData.website}
                                    onChange={(e) =>
                                        setFormData({ ...formData, website: e.target.value })
                                    }
                                    className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                        </div>
                    </div>
                    {/* <div
                        className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
"
                    >
                        <div
                            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-8
text-center
"> */}
                    {/* Read Only Business Information */}
                    <div className="
                                bg-gradient-to-br
                                from-pink-500
                                via-purple-700
                                to-blue-600
                                p-[1px]
                                rounded-3xl
                                shadow-2xl
                                rounded-2xl p-6 mt-8">
                        <div
                            className="
                                bg-white/95
                                backdrop-blur-xl
                                rounded-3xl
                                p-6

                                ">
                            <h2 className="text-xl font-semibold text-[#093A66] mb-4">
                                Additional Business Information
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

                                <div>
                                    <span className="text-gray-500">Owner Name:</span>
                                    <p className="font-medium">{business?.owner_name}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Email:</span>
                                    <p className="font-medium">{business?.email}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Phone:</span>
                                    <p className="font-medium">{business?.phone}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">GSTIN:</span>
                                    <p className="font-medium">{business?.gstin}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Address:</span>
                                    <p className="font-medium">{business?.address}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Verification Mode:</span>
                                    <p className="font-medium capitalize">{business?.verification_mode}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Status:</span>
                                    <p className="font-medium capitalize">{business?.status}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Onboarding Progress:</span>
                                    <p className="font-medium">{business?.onboarding_progress}%</p>
                                </div>

                                <div className="md:col-span-2">
                                    <span className="text-gray-500">Progress Message:</span>
                                    <p className="font-medium">{business?.progress_message}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Referral Token:</span>
                                    <p className="font-medium">{business?.referral_token}</p>
                                </div>

                                <div>
                                    <span className="text-gray-500">Points per Referral:</span>
                                    <p className="font-medium">{business?.points_per_referral}</p>
                                </div>

                                <div className="md:col-span-2">
                                    <span className="text-gray-500">QR Code:</span>
                                    {business?.qr_url && (
                                        <div className="mt-2">
                                            <img
                                                src={business.qr_url}
                                                alt="QR Code"
                                                className="w-32 h-32 object-contain border rounded-md"
                                            />
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>
                    {/* Actions */}
                    {/* Actions */}
                    <div className="flex justify-end gap-4">
                        {/* <button
                            onClick={() => handleUpdateProfile(false)}
                            className="px-6 py-2 border border-gray-400 rounded-md text-gray-700 hover:bg-gray-100 transition"
                        >
                            Save Draft
                        </button> */}

                        <button
                            onClick={() => handleUpdateProfile(true)}
                            className="
px-8
py-3
rounded-2xl
font-semibold
text-white
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
shadow-xl
hover:scale-105
transition-all
duration-300
"
                        >
                            Complete Setup
                        </button>
                    </div>

                </div>

                {/* RIGHT SIDE – PROFILE PREVIEW */}
                <div className="self-start">

                    {/* Section Title */}
                    <p className="flex items-center text-2xl font-bold text-[#1e1b4b]">
                        <Eye className="w-8 h-8 mr-2" />
                        Profile Preview
                    </p>

                    {/* Preview Card */}
                    <div
                        className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
overflow-hidden
"
                    >
                        <div
                            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
overflow-hidden
"
                        >
                            <div
                                className="
    relative
    h-56
    bg-gradient-to-r
    from-pink-500
    via-purple-700
    to-blue-600
  "
                            >

                                {/* Cover Image */}
                                <img
                                    src={
                                        branding?.logo_url ||
                                        preview?.logo_url ||
                                        "https://via.placeholder.com/1200x400"
                                    }
                                    alt="Cover"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-black/35"></div>

                                {/* Profile Card */}
                                <div
                                    className="
      absolute
      left-1/2
      bottom-0
      -translate-x-1/2
      translate-y-1/2
      z-20
    "
                                >
                                    <div
                                        className="
        bg-white
        rounded-3xl
        shadow-2xl

        flex
        flex-col
        items-center
      "
                                    >
                                        <img
                                            src={
                                                branding?.logo ||
                                                preview?.logo_url ||
                                                "https://via.placeholder.com/150"
                                            }
                                            alt="Logo"
                                            className="
          w-28
          h-28
          rounded-2xl
          object-cover
          border-4
          border-white
          shadow-xl
        "
                                        />


                                    </div>
                                    {/* <h2 className="mt-4 text-2xl font-bold text-[#1e1b4b] text-center">
                                            {business?.name}
                                        </h2>

                                        <p className="text-gray-500 text-center">
                                            {business?.industry_option}
                                        </p> */}
                                </div>

                            </div>

                            {/* Body */}
                            <div className=" pt-4  text-center">
                                <h2 className="mt-12 text-2xl font-bold text-[#1e1b4b] text-center">
                                    {business?.name}
                                </h2>

                                <p className="text-gray-500 text-center">
                                    {business?.industry_option}
                                </p>

                                {/* Info Rows */}
                                <div className="space-y-4 text-sm text-gray-700 text-left px-6">
                                    <div className="flex justify-between bg-gray-50 rounded-md px-3 py-3">
                                        <span className="uppercase text-xl text-gray-500">Region</span>
                                        <span className="text-md font-medium">{business?.country} ({business?.currency})
                                        </span>
                                    </div>

                                    <div className="flex justify-between bg-gray-50 rounded-md px-3 py-3">
                                        <span className="uppercase text-xl text-gray-500">Scale</span>
                                        <span className="text-md font-medium">{businessSize} Entrepreneur</span>
                                    </div>

                                    <div className="flex justify-between bg-gray-50 rounded-md px-3 py-3">
                                        <span className="uppercase text-xl text-gray-500">Timezone</span>
                                        <span className="text-md font-medium">{business?.time_zone || "Timezone"}
                                        </span>
                                    </div>
                                </div>

                                {/* Feature Icons */}
                                <div className="flex justify-center gap-4 mt-6 text-pink-600 pt-4">
                                    <div className="flex flex-col items-center text-xl font-semibold text-gray-900">
                                        <div
                                            className="
bg-gradient-to-br
from-pink-500
to-purple-700
p-3
rounded-2xl
shadow-lg
"
                                        >
                                            <CreditCard className="text-white w-8 h-8" />
                                        </div>
                                        Payments
                                    </div>
                                    <div className="flex flex-col items-center text-xl font-semibold text-gray-900">
                                        <div
                                            className="
bg-gradient-to-br
from-pink-500
to-purple-700
p-3
rounded-2xl
shadow-lg
"
                                        >
                                            <BarChart3 className="text-white w-8 h-8" />
                                        </div>
                                        Analytics
                                    </div>
                                    <div className="flex flex-col items-center text-xl font-semibold text-gray-900">
                                        <div
                                            className="
bg-gradient-to-br
from-pink-500
to-purple-700
p-3
rounded-2xl
shadow-lg
"
                                        >
                                            <Users className="text-white w-8 h-8" />
                                        </div>
                                        Customers
                                    </div>
                                </div>
                                <div className="bg-gray-100 mt-4">
                                    <p className="text-sm text-gray-500 py-4">
                                        This is a preview of your public business profile.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* PASSWORD SECURITY */}
                    <section
                        className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
mt-8
"
                    >
                        <div
                            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
                        >

                            <div className="flex flex-col gap-5">

                                {/* Current Password */}
                                <div className="flex flex-col">
                                    <label className="text-gray-700 text-xl font-medium mb-2 pl-4">
                                        Current Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Enter your current password"
                                        className="border border-[#EC3186] rounded-full p-3 text-black w-full"
                                        value={passwordData.current_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                current_password: e.target.value
                                            })
                                        }
                                    />

                                    {errors.current_password && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.current_password}
                                        </p>
                                    )}
                                </div>


                                {/* New Password */}
                                <div className="flex flex-col">
                                    <label className="text-gray-700 text-xl font-medium mb-2 pl-4">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Enter a new password"
                                        className="border border-[#EC3186] rounded-full p-3 text-black w-full"
                                        value={passwordData.new_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                new_password: e.target.value
                                            })
                                        }
                                    />

                                    {/* Password Strength */}
                                    {passwordStrength && (
                                        <p
                                            className={`text-sm mt-1 ${passwordStrength === "Strong"
                                                ? "text-green-600"
                                                : passwordStrength === "Medium"
                                                    ? "text-yellow-500"
                                                    : "text-red-500"
                                                }`}
                                        >
                                            Strength: {passwordStrength}
                                        </p>
                                    )}

                                    {errors.new_password && (
                                        <p className="text-red-500 text-sm">
                                            {errors.new_password}
                                        </p>
                                    )}
                                </div>


                                {/* Confirm Password */}
                                <div className="flex flex-col">
                                    <label className="text-gray-700 text-xl font-medium mb-2 pl-4">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Confirm your new password"
                                        className="border border-[#EC3186] rounded-full p-3 text-black w-full"
                                        value={passwordData.confirm_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                confirm_password: e.target.value
                                            })
                                        }
                                    />

                                    {errors.confirm_password && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.confirm_password}
                                        </p>
                                    )}
                                </div>


                                {/* Update Button */}
                                <div className="flex justify-end">
                                    <NeonGradientButton
                                        label="Update Password"
                                        icon={<ChevronsRight size={20} />}
                                        onClick={handlePasswordChange}
                                        className="py-2 sm:py-3 px-4 sm:px-6 text-sm"
                                    />
                                </div>

                            </div>
                        </div>
                    </section>
                </div>


            </div>
        </div>
    );
};

export default BusinessProfileSetup;
