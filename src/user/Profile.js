import React, { useEffect, useState } from "react";
import UserProfileService from "../services/userService/userProfileService";
import { Star, Coffee, Pizza, Rocket, Gift, Download, ListFilter, Eye, Search } from "lucide-react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";

const stamps = [
    { code: "123456", units: 5, redeemable: true, img: "https://via.placeholder.com/150" },
    { code: "789012", units: 3, redeemable: true, img: "https://via.placeholder.com/150" },
    { code: "345678", units: 2, redeemable: false, img: "https://via.placeholder.com/150" },
    { code: "901234", units: 4, redeemable: true, img: "https://via.placeholder.com/150" },
    { code: "567890", units: 1, redeemable: false, img: "https://via.placeholder.com/150" },
];

const Profile = () => {

    const [profile, setProfile] = useState(null);

    let userId = null;

    try {
        const storedUser = localStorage.getItem("currentUser");
        const currentUser = storedUser ? JSON.parse(storedUser) : null;
        userId = currentUser?.id;

        console.log("👤 Current user:", currentUser);

    } catch (error) {
        console.error("❌ Failed to parse currentUser:", error);
    }

    useEffect(() => {

        if (!userId) {
            console.error("❌ User ID not found in localStorage");
            return;
        }

        const fetchProfile = async () => {

            try {

                console.log("🚀 Loading profile...");
                console.log("📡 Fetching profile for user:", userId);

                const response = await UserProfileService.getMyProfile(userId);

                console.log("✅ Profile API Response:", response);

                setProfile(response);

            } catch (error) {

                console.error("❌ Error fetching profile:", error);

            }

        };

        fetchProfile();

    }, [userId]);

    const handleChangePassword = async () => {
  try {

    console.log("🔐 Changing password:", passwordData);

    const response = await UserProfileService.changePassword(userId, passwordData);

    console.log("✅ Password changed:", response);

    alert("Password updated successfully");

    setShowChangePassword(false);

  } catch (error) {

    console.error("❌ Change password failed:", error);

  }
};

const handleSendOtp = async () => {
  try {

    console.log("📡 Sending OTP...");

    const response = await UserProfileService.send2FAOtp(userId);

    console.log("✅ OTP sent:", response);

    setShowOtpBox(true);

  } catch (error) {

    console.error("❌ Failed to send OTP:", error);

  }
};

const handleVerifyOtp = async () => {
  try {

    const payload = { otp };

    console.log("📡 Verifying OTP:", payload);

    const response = await UserProfileService.verify2FAOtp(userId, payload);

    console.log("✅ OTP verified:", response);

    alert("OTP Verified");

    setShowOtpBox(false);

  } catch (error) {

    console.error("❌ OTP verification failed:", error);

  }
};

const handleDeleteAccount = async () => {
  try {

    console.log("🗑 Deleting account...");

    const response = await UserProfileService.deleteAccount(userId);

    console.log("✅ Account deleted:", response);

    alert("Account deleted");

    localStorage.removeItem("currentUser");

    window.location.href = "/";

  } catch (error) {

    console.error("❌ Delete account failed:", error);

  }
};

    return (
        <div className="min-h-screen flex flex-col bg-[#ffee8bff]">


            <div className="pt-24 sm:pt-28 px-4 sm:px-6 lg:px-16 z-10">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-[#EC3186]">
                            Welcome back, {profile?.full_name || "User"}!
                        </h1>
                        <p className="text-sm sm:text-lg text-white">
                            Here's your collection of awesome stamps.
                        </p>
                    </div>
                    {profile?.qr_code_url && (
                        <div className="mt-6">
                            <img
                                src={profile.qr_code_url}
                                alt="User QR Code"
                                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40"
                            />
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 sm:gap-3 lg:mt-0 items-center">
                        <NeonGradientButton
                            label="Download Pass"
                            icon={<Download size={16} />}
                            onClick={() => {
                                if (profile?.apple_wallet_pass_url) {
                                    window.open(profile.apple_wallet_pass_url, "_blank");
                                }
                            }}
                        />
                        <NeonGradientButton
                            label="Sort"
                            icon={<ListFilter size={16} />}
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                           className="py-2 sm:py-3 px-3 sm:px-5 text-xs sm:text-sm"
                        />
                        <NeonGradientButton
                            label="View Details"
                            icon={<Eye size={16} />}
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            className="py-4 px-8 text-sm whitespace-nowrap"
                        />
                    </div>

                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto px-8 lg:px-16 py-8 z-10">
                {/* Stamp Templates */}
                <div className="mb-8 ">
                    <h2 className="font-semibold text-[#ffee8bff] text-2xl lg:text-4xl mb-4">
                        Available Stamp Templates
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Star, label: "Classic Star", color: "text-yellow-500" },
                            { icon: Coffee, label: "Coffee Mug", color: "text-brown-500" },
                            { icon: Pizza, label: "Pizza Slice", color: "text-red-500" },
                            { icon: Rocket, label: "Rocket", color: "text-gray-700" },
                        ].map((template, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FFD4C4] rounded-full flex items-center justify-center border-2 border-gray-400">
                                    <template.icon className={`w-6 h-6 sm:w-10 sm:h-10 ${template.color}`} />
                                </div>
                                <span className="text-lg text-white">{template.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Search + Filters */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 w-full gap-4">
                    {/* Search Input */}
                    <div className="relative w-full lg:w-1/2">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search size={32} className="ml-2" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search by code, brand..."
                           className="w-full border-2 border-[#EC3186] rounded-full pl-12 sm:pl-14 pr-3 py-3 sm:py-4 text-sm sm:text-lg" />
                    </div>

                    {/* Action Buttons */}
                   <div className="flex flex-wrap gap-2 mt-2 lg:mt-0">
                        <NeonGradientButton label="By Type" rounded="full" className="py-4 px-8 text-sm  whitespace-nowrap" />
                        <NeonGradientButton label="By Shape" rounded="full" className="py-4 px-8 text-sm  whitespace-nowrap" />
                        <NeonGradientButton label="By Units" rounded="full" className="py-4 px-8 text-sm  whitespace-nowrap" />
                    </div>
                </div>

                {/* Received Stamps */}
                <div>
                    <h2 className="text-lg lg:text-2xl font-semibold text-[#EC3186] mb-4">Received Stamps</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {stamps.map((stamp, index) => (
                            <div
                                key={index}
                                className="border rounded-2xl shadow-md bg-white flex flex-col justify-between"
                            >
                                <div className="flex-grow flex items-center justify-center overflow-hidden rounded-t-2xl">
                                    <img
                                        src={stamp.img}
                                        alt={`Stamp ${stamp.code}`}
                                     className="object-cover w-full h-48 sm:h-56 lg:h-64"
                                    />
                                </div>
                                <div className="p-3 border-t flex flex-col gap-1">
                                    <p className="text-xs sm:text-sm font-medium text-[#EC3186]">Code: {stamp.code}</p>
                                   <p className="text-xs text-[#EC3186]">Units: {stamp.units}</p>
                                    <NeonGradientButton
                                        label="Redeem"
                                        icon={<Gift size={16} />}
                                        disabled={!stamp.redeemable}
                                        customColors={{
                                            from: "#ff7cb7ff",
                                            via: "#EC3186",
                                            to: "#ff7cb7ff",
                                            shadow: "#EC3186",
                                        }}
                                        className={`w-full mt-2 py-2 text-xs sm:text-sm ${!stamp.redeemable ? "opacity-50 cursor-not-allowed" : ""
                                            }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
