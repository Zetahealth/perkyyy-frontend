// src/merchant/profile/MerchantBusinessProfile.js
import React, { useEffect, useState } from "react";
import {
    Store,
    UploadCloud,
    Globe,
    Users,
    BarChart3,
    CreditCard,
    ChevronsRight,
} from "lucide-react";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService";

import { useToast } from "../../components/Toast/toastContext";
import UserProfileService from "../../services/userService/userProfileService";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import merchantDashboardService from "../../services/merchantService/merchantDashboardService";

const MerchantBusinessProfile = () => {
    const { showToast } = useToast();
    const [branding, setBranding] = useState(null);
    const [business, setBusiness] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [documents, setDocuments] = useState([]);

    const [logoFile, setLogoFile] = useState(null);
    const [uploadingLogo, setUploadingLogo] = useState(false);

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

    // ==============================
    // FETCH BUSINESS DETAILS
    // ==============================
    const fetchBusinessDetails = async () => {
        try {
            setLoading(true);

            const res =
                await merchantBusinessSetupService.getBusinessDetails(businessId);

            const b = res?.business;
            setDocuments(res?.documents || []); // ✅ ADD THIS

            setBusiness(b);

            if (b) {
                setFormData({
                    name: b.name || "",
                    industry_option: b.industry_option || "",
                    business_size: b.business_size || "",
                    country: b.country || "",
                    currency: b.currency || "",
                    time_zone: b.time_zone || "",
                    website: b.website || "",
                });
            }
        } catch (err) {
            console.error(err);
            showToast("Failed to load business", "error");
        } finally {
            setLoading(false);
        }
    };

    // ==============================
    // FETCH PREVIEW
    // ==============================
    const fetchPreview = async () => {
        try {
            const res =
                await merchantBusinessSetupService.getProfilePreview(businessId);

            if (res?.status === "ok") {
                setPreview(res.preview);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (!businessId) return;

        fetchBusinessDetails();
        fetchPreview();
        fetchBranding();
    }, [businessId]);

    // ==============================
    // LOGO UPLOAD
    // ==============================
    const handleLogoUpload = async () => {
        try {
            if (!logoFile) return;

            setUploadingLogo(true);

            await merchantBusinessSetupService.uploadLogo(
                businessId,
                logoFile
            );

            showToast("Logo updated successfully", "success");

            setLogoFile(null);
            fetchPreview();
        } catch (err) {
            console.error(err);
            showToast("Logo upload failed", "error");
        } finally {
            setUploadingLogo(false);
        }
    };

    // ==============================
    // UPDATE PROFILE
    // ==============================
    const handleUpdate = async () => {
        try {
            await merchantBusinessSetupService.updateBusinessProfile(
                businessId,
                {
                    business: formData,
                }
            );

            showToast("Profile updated successfully", "success");

            fetchBusinessDetails();
            fetchPreview();
        } catch (err) {
            console.error(err);
            showToast("Update failed", "error");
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

    const handleBrandingUpload = async () => {
        try {
            if (!logoFile) {
                alert("Please select a logo");
                return;
            }

            const formData = new FormData();

            formData.append("branding[color]", branding?.color || "#FF5733");
            formData.append("branding[logo]", logoFile);

            if (branding) {
                await merchantDashboardService.updateBranding(formData);
                alert("Branding Updated");
            } else {
                await merchantDashboardService.createBranding(formData);
                alert("Branding Created");
            }

            setLogoFile(null);

            await fetchBranding();
            await fetchProfilePreview();

        } catch (err) {
            console.error("Branding Upload Failed:", err);
            alert("Failed to save branding");
        }
    };

    if (loading) return <div className="p-10">Loading...</div>;

    if (!business) return <div>No Business Found</div>;

    // ✅ NOW safe
    const merchant = {
        name: business.name,
        category: business.industry_option,
        logo_url: preview?.logo_url || "/default.jpg",
        rating: 4.5,
        total_reviews: 0,
        distance_km: 0,
        open_hours: business.time_zone,
        is_open: business.status === "approved",
        description: business.progress_message,
        address: business.address,
        phone: business.phone,
        email: business.email,
        total_members: 0,
        total_programs: 0,
    };


    return (
        <div className="p-8 space-y-8 md:mt-32">

            {/* ================= HEADER ================= */}
            <section className="mb-20">

                {/* Cover Image */}
                <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden shadow-lg">
                    <img
                        src={preview?.logo_url || "https://via.placeholder.com/1200x400"}
                        alt="cover"
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40"></div>

                    {/* Logo + Name */}
                    <div className="absolute bottom-12 left-6 flex items-center gap-6">
                        <img
                            src={branding?.logo || preview?.logo_url || "https://via.placeholder.com/150"}
                            alt={merchant.name}
                            className="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-xl"
                        />

                        <div className="text-white">
                            <h1 className="text-4xl font-bold">
                                {merchant.name}
                            </h1>
                            <p className="text-sm opacity-90">
                                {merchant.category}
                            </p>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-6 right-6">
                        <span
                            className={`px-4 py-2 rounded-full text-sm font-semibold ${merchant.is_open
                                ? "bg-green-500 text-white"
                                : "bg-yellow-500 text-white"
                                }`}
                        >
                            {merchant.is_open ? "Active" : "Under Review"}
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-lg p-8 -mt-10 relative z-10">

                    <div className="grid md:grid-cols-3 gap-8">

                        {/* ================= LEFT SIDE ================= */}
                        <div className="md:col-span-2">

                            {/* Top Info */}
                            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-12">

                                <div className="flex items-center">
                                    ⭐ {merchant.rating} ({merchant.total_reviews} reviews)
                                </div>

                                <div className="flex items-center">
                                    📍 {merchant.distance_km} km away
                                </div>

                                <div className="flex items-center">
                                    ⏰ {merchant.open_hours}
                                </div>

                            </div>

                            {/* Description */}
                            <p className="text-gray-700 mb-6">
                                {merchant.description}
                            </p>

                            {/* Contact Info */}
                            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 mb-8">

                                <div>
                                    <p><strong>Address:</strong> {merchant.address}</p>
                                    <p><strong>Phone:</strong> {merchant.phone}</p>
                                    <p><strong>Email:</strong> {merchant.email}</p>
                                </div>

                                <div>
                                    <p><strong>Website:</strong> {business.website}</p>
                                    <p><strong>Business Size:</strong> {business.business_size}</p>
                                    <p><strong>Timezone:</strong> {business.time_zone}</p>
                                </div>

                            </div>

                            {/* ACTION BUTTONS */}
                            <div className="flex gap-4 flex-wrap">

                                <label className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white px-6 py-3 rounded-full cursor-pointer">
                                    Select Logo
                                    <input
                                        type="file"
                                        hidden
                                        accept="image/*"
                                        onChange={(e) => setLogoFile(e.target.files[0])}
                                    />
                                </label>

                                {logoFile && (
                                    <button
                                        onClick={handleBrandingUpload}
                                        className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                                    >
                                        {branding ? "Update Logo" : "Create Logo"}
                                    </button>
                                )}

                            </div>
                        </div>

                        {/* ================= RIGHT SIDE ================= */}
                        <div className="flex flex-col items-center justify-center border-l pl-6">

                            {business.qr_url ? (
                                <>
                                    <h3 className="font-semibold mb-4 text-gray-700">
                                        Business QR
                                    </h3>

                                    <img
                                        src={business.qr_url}
                                        alt="QR Code"
                                        className="w-60 h-60 object-contain"
                                    />
                                </>
                            ) : (
                                <p className="text-gray-400 text-sm">No QR Available</p>
                            )}

                        </div>

                    </div>

                </div>
            </section>

            {/* ================= EXTRA BUSINESS DETAILS ================= */}
            <div
                className="
                                            bg-gradient-to-br
                                            from-pink-500
                                            via-purple-700
                                            to-blue-600
                                            p-[1px]
                                            rounded-3xl
                                            shadow-2xl
                                            mb-8
                                            "
            >
                <div
                    className="
                                                bg-white/95
                                                backdrop-blur-xl
                                                rounded-3xl
                                                p-8
                                                "
                >

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Business Details
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-700">

                        <div>
                            <p><strong>Owner Name:</strong> {business.owner_name}</p>
                            <p><strong>GSTIN:</strong> {business.gstin}</p>
                            <p><strong>Referral Token:</strong> {business.referral_token}</p>
                        </div>

                        <div>
                            <p><strong>Points Per Referral:</strong> {business.points_per_referral}</p>
                            <p><strong>Verification Mode:</strong> {business.verification_mode}</p>
                            <p><strong>Status:</strong> {business.status}</p>
                        </div>

                        <div>
                            <p><strong>Country:</strong> {business.country}</p>
                            <p><strong>Currency:</strong> {business.currency}</p>
                            <p><strong>Timezone:</strong> {business.time_zone}</p>
                        </div>

                    </div>
                    <div className=" py-6 ">
                        <h3 className="font-semibold mb-3 text-gray-800">
                            Verification Progress
                        </h3>

                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-pink-500 to-orange-400 h-4 rounded-full transition-all duration-500"
                                style={{
                                    width: `${Number(business?.onboarding_progress) || 0}%`
                                }}
                            />
                        </div>

                        {/* Percentage */}
                        <p className="text-sm mt-2 text-gray-700 font-medium">
                            {Number(business?.onboarding_progress) || 0}% Completed
                        </p>

                        {/* Message */}
                        <p className="text-sm mt-1 text-gray-500">
                            {business?.progress_message || "No progress message available"}
                        </p>
                    </div>
                </div>
            </div>

            {/* ================= DOCUMENTS ================= */}
            <div
                className="
                                            bg-gradient-to-br
                                            from-pink-500
                                            via-purple-700
                                            to-blue-600
                                            p-[1px]
                                            rounded-3xl
                                            shadow-2xl
                                            mb-8
                                            "
            >
                <div
                    className="
                                                bg-white/95
                                                backdrop-blur-xl
                                                rounded-3xl
                                                p-8
                                                "
                >

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Documents
                    </h2>

                    {documents.length === 0 ? (
                        <p className="text-gray-500">No documents available</p>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-6">

                            {documents.map((doc, index) => (
                                <div
                                    key={index}
                                    className="
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-3xl
p-5
shadow-lg
hover:shadow-xl
transition
"
                                >

                                    <h3 className="font-semibold capitalize text-black">
                                        {doc.doc_type.replace("_", " ")}
                                    </h3>

                                    {/* STATUS */}
                                    <span
                                        className={`text-xs px-3 py-1 rounded-full w-fit ${doc.status === "uploaded"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {doc.status}
                                    </span>

                                    {/* FILE */}
                                    {doc.file_url ? (
                                        <a
                                            href={doc.file_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-500 text-sm underline"
                                        >
                                            View Document
                                        </a>
                                    ) : (
                                        <p className="text-gray-400 text-sm">
                                            Not Uploaded
                                        </p>
                                    )}

                                </div>
                            ))}

                        </div>
                    )}

                </div>
            </div>

        </div>
    );
};

export default MerchantBusinessProfile;