// src/components/UserProfile.js
import React, { useState, useEffect } from "react";
import UserProfileService from "../services/userService/userProfileService";
import {
    Mail,
    Phone,
    Facebook,
    Twitter,
    Linkedin,
    Lock,
    Eye,
    LogOut,
    CreditCard,
    ShieldCheck,
    ChevronsRight,
    ChevronDown,
    Save,
    Monitor,
    Smartphone,
    Tablet,
    Globe,
    Edit3,
    Camera
} from "lucide-react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import { useToast } from "../components/Toast/toastContext";
import cashierProfileService from "../services/cashireService/cashierProfileService";


const cards = [
    {
        logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/4/45/Starbucks_Coffee_Logo.svg/2048px-Starbucks_Coffee_Logo.svg.png",
        name: "Brand One",
    },
    {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Target_logo.svg/2048px-Target_logo.svg.png",
        name: "Brand Two",
    },
    {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Black_circle.svg/2048px-Black_circle.svg.png",
        name: "Brand Three",
    },
];

const UserProfile = () => {

    const [activeTab, setActiveTab] = useState("history");
    const { showToast } = useToast();

    // const [profile, setProfile] = useState(null);
    const [errors, setErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        branch: "",
        active: false,
        joinDate: "",
        lastActive: "",
        avatarUrl: "",
    });

    const [editing, setEditing] = useState(false);
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState("");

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

    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [twoFAEnabled, setTwoFAEnabled] = useState(false);
    const [showLoginActivity, setShowLoginActivity] = useState(false);
    const [loginActivity, setLoginActivity] = useState([]);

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
    /* ==========================================
       GET PROFILE API
    ========================================== */
    useEffect(() => {
        if (!userId) {
            console.error("❌ User ID not found in localStorage");
            return;
        }

        const fetchProfile = async () => {
            try {
                console.log("📡 Fetching NEW profile:", userId);

                const profileRes =
                    await cashierProfileService.getCashierProfileNew(
                        userId
                    );

                console.log("👤 NEW Profile:", profileRes);

                const profileData =
                    profileRes?.profile || {};

                setProfile({
                    name:
                        profileData.full_name || "",

                    email:
                        profileData.email || "",

                    phone:
                        profileData.phone_number || "",

                    branch:
                        profileData.branch_name || "",

                    active:
                        profileData.active || false,

                    joinDate:
                        profileData.join_date || "",

                    lastActive:
                        profileData.last_active || "",

                    avatarUrl:
                        profileData.avatar_url || "",
                });

                if (profileData.avatar_url) {
                    setAvatarPreview(
                        profileData.avatar_url
                    );
                }

            } catch (error) {

                console.error(
                    "❌ Error fetching NEW profile:",
                    error
                );

            }
        };

        fetchProfile();

    }, [userId]);

    const handleSaveProfile = async () => {
        try {

            const payload = {
                full_name: profile.name,
                email: profile.email,
                phone_number: profile.phone,
            };

            const response =
                await cashierProfileService.updateCashierPersonalInfo(
                    userId,
                    payload,
                    avatarFile
                );

            console.log(
                "✅ Profile updated:",
                response
            );

            showToast(
                response?.message ||
                "Profile updated successfully",
                "success"
            );

            setEditing(false);

        } catch (error) {

            console.error(
                "❌ Update failed:",
                error
            );

            showToast(
                "Profile update failed",
                "error"
            );
        }
    };



    /* ==========================================
       CHANGE PASSWORD API
    ========================================== */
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

    /* ==========================================
       SEND OTP API
    ========================================== */
    const handleSendOtp = async () => {

        try {

            console.log("📡 Sending OTP...");

            const response = await UserProfileService.send2FAOtp(userId);

            console.log("✅ OTP sent:", response);

            showToast(response?.message || "OTP sent to your email", "success");

            setOtpSent(true);

        } catch (error) {

            console.error("❌ OTP send failed:", error);

            showToast("Failed to send OTP", "error");

        }

    };


    /* ==========================================
       VERIFY OTP API
    ========================================== */
    const handleVerifyOtp = async () => {

        try {

            console.log("🔍 Verifying OTP:", otp);

            const response = await UserProfileService.verify2FAOtp(userId, { otp });

            console.log("✅ OTP verified:", response);

            showToast(response?.message || "2FA enabled successfully", "success");

            setTwoFAEnabled(true);
            setOtpSent(false);
            setOtp("");

        } catch (error) {

            console.error("❌ OTP verification failed:", error);

            showToast("Invalid OTP", "error");

        }

    };



    const getDeviceIcon = (device) => {
        switch (device?.toLowerCase()) {
            case "desktop":
                return <Monitor className="w-5 h-5 text-blue-500" />;
            case "mobile":
                return <Smartphone className="w-5 h-5 text-green-500" />;
            case "tablet":
                return <Tablet className="w-5 h-5 text-purple-500" />;
            default:
                return <Globe className="w-5 h-5 text-gray-500" />;
        }
    };

    const fetchLoginActivity = async () => {
        try {

            const storedUser = JSON.parse(localStorage.getItem("currentUser"));
            const userId = storedUser?.id;

            if (!userId) return;

            console.log("📡 Fetching login activity...");

            const response = await UserProfileService.getRecentLoginActivity(userId);

            console.log("✅ Login activity:", response);

            setLoginActivity(response.recent_logins || []);

        } catch (error) {

            console.error("❌ Failed to fetch login activity:", error);

        }
    };



    /* ==========================================
       DELETE ACCOUNT API
    ========================================== */
    const handleDeleteAccount = async () => {

        const confirmDelete = window.confirm("Are you sure you want to delete your account?");

        if (!confirmDelete) return;

        try {

            console.log("🗑 Deleting account...");

            const response = await UserProfileService.deleteAccount(userId);

            console.log("✅ Account deleted:", response);

            localStorage.clear();
            showToast("Account deleted successfully", "success");

            window.location.href = "/";

        } catch (error) {

            console.error("❌ Delete account failed:", error);

        }

    };

    // const handleExport = () => {
    //     if (!profile) {
    //         alert("No data available to export");
    //         return;
    //     }

    //     const dataStr = JSON.stringify(profile, null, 2);
    //     const blob = new Blob([dataStr], { type: "application/json" });
    //     const url = window.URL.createObjectURL(blob);

    //     const a = document.createElement("a");
    //     a.href = url;
    //     a.download = "user_data.json";
    //     a.click();

    //     window.URL.revokeObjectURL(url);
    // };


    const convertToCSV = (obj) => {
        return Object.entries(obj)
            .map(([key, value]) => `${key},${value}`)
            .join("\n");
    };

    const handleExportCSV = () => {
        if (!profile) return;

        const csv = convertToCSV(profile);
        const blob = new Blob([csv], { type: "text/csv" });

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "user_data.csv";
        a.click();

        window.URL.revokeObjectURL(url);
    };


    const history = [
        {
            date: "Oct 25, 2023",
            points: "+150 points",
            color: "text-green-600",
            desc: 'Purchase at "Coffee Corner"',
        },
        {
            date: "Oct 22, 2023",
            points: "-500 points",
            color: "text-red-500",
            desc: "Redeemed: Free Muffin",
        },
        {
            date: "Oct 20, 2023",
            points: "+50 points",
            color: "text-green-600",
            desc: "Bonus: Birthday points!",
        },
    ];

    const rewards = [
        {
            date: "Oct 15, 2023",
            desc: "Reward: Free Coffee Coupon",
        },
        {
            date: "Oct 10, 2023",
            desc: "Reward: 20% Off Voucher",
        },
    ];



    return (
        <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-4 sm:pt-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
            <div className="relative z-10 mx-auto px-4 md:px-8 ">
                <h1 className="text-3xl sm:text-3xl lg:text-5xl font-bold mb-2">My Profile</h1>
                <p className="text-gray-600 text-sm sm:text-lg lg:text-xl">
                    View, edit, or delete your saved stamp designs.
                </p>
            </div>

            <main className="max-w-7xl relative z-10 mx-auto px-2 sm:px-4 md:px-6 py-6 sm:py-10 flex flex-col lg:flex-row gap-6 lg:gap-8">

                {/* LEFT SECTION */}
                <div className="flex-1 flex flex-col gap-6">

                    {/* PERSONAL INFO */}
                    <section className="bg-white p-4 sm:p-6 lg:p-10 rounded-2xl sm:rounded-3xl shadow-md">

                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-4xl font-semibold text-gray-800">
                                Personal Information
                            </h2>

                            {!editing ? (
                                <button
                                    onClick={() => setEditing(true)}
                                    className="flex items-center gap-2 bg-[#EC3186] text-white px-5 py-3 rounded-full"
                                >
                                    <Edit3 className="w-5 h-5" />
                                    Edit Profile
                                </button>
                            ) : (
                                <button
                                    onClick={handleSaveProfile}
                                    className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-full"
                                >
                                    <Save className="w-5 h-5" />
                                    Save Changes
                                </button>
                            )}
                        </div>
                        <div className="flex justify-center mb-8">
                            <div className="relative">

                                <img
                                    src={
                                        avatarPreview ||
                                        profile?.avatarUrl ||
                                        "https://ui-avatars.com/api/?name=User"
                                    }
                                    alt="Profile"
                                    className="w-36 h-36 rounded-full object-cover border-4 border-[#EC3186]"
                                />

                                {editing && (
                                    <>
                                        <label
                                            htmlFor="avatarUpload"
                                            className="absolute bottom-0 right-0 bg-[#EC3186] p-3 rounded-full cursor-pointer shadow-lg"
                                        >
                                            <Camera className="w-5 h-5 text-white" />
                                        </label>

                                        <input
                                            id="avatarUpload"
                                            type="file"
                                            hidden
                                            accept="image/*"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];

                                                if (!file) return;

                                                setAvatarFile(file);
                                                setAvatarPreview(
                                                    URL.createObjectURL(file)
                                                );
                                            }}
                                        />
                                    </>
                                )}

                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 text-gray-600">

                            {/* Full Name */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full"
                                    value={profile?.name || ""}
                                    readOnly={!editing}
                                    onChange={(e) =>
                                        setProfile((prev) => ({
                                            ...prev,
                                            name: e.target.value,
                                        }))
                                    }
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1">Email</label>
                                <input
                                    type="email"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full"
                                    value={profile?.email || ""}
                                    readOnly={!editing}
                                    onChange={(e) =>
                                        setProfile((prev) => ({
                                            ...prev,
                                            email: e.target.value,
                                        }))
                                    }
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1">Phone Number</label>
                                {/* <input
                                    type="text"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full"
                                    value={profile?.phone_number || ""}
                                    readOnly
                                /> */}
                                <input
                                    type="text"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full"
                                    value={profile?.phone || ""}
                                    readOnly={!editing}
                                    onChange={(e) =>
                                        setProfile((prev) => ({
                                            ...prev,
                                            phone: e.target.value,
                                        }))
                                    }
                                />
                            </div>



                            {/* Join Date */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1">
                                    Join Date
                                </label>

                                <input
                                    type="text"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full bg-gray-50"
                                    value={profile?.joinDate || ""}
                                    readOnly
                                />
                            </div>

                            {/* Last Active */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1">
                                    Last Active
                                </label>

                                {/* <input
                                    type="text"
                                    className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full bg-gray-50"
                                    value={
                                        profile?.lastActive
                                            ? new Date(profile.lastActive).toLocaleString()
                                            : ""
                                    }
                                    readOnly
                                /> */}
                                <p className="w-full border border-[#EC3186] px-8 py-4 text-xl rounded-full bg-gray-50">

                                   
                                    {new Date(profile.lastActive).toLocaleString("en-IN", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                        hour: "numeric",
                                        minute: "2-digit",
                                        hour12: true,
                                    })}
                                </p>
                            </div>
                            {/* Active */}
                            <div className="flex flex-col">
                                <label className="text-xl px-4 font-medium mb-1 text-gray-700">Active</label>
                                <span
                                    className={`px-6 py-2 w-fit rounded-full text-lg font-medium ${profile?.active
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-600"
                                        }`}
                                >
                                    {profile?.active ? "Active" : "Inactive"}
                                </span>
                            </div>


                        </div>

                    </section>



                    {/* PASSWORD SECURITY */}
                    <section className="bg-white p-6 rounded-xl shadow-sm">

                        <div className="flex flex-col gap-5">

                            {/* Current Password */}
                            <div className="flex flex-col">
                                <label className="text-gray-700 text-xl font-medium mb-2 pl-4">
                                    Current Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Enter your current password"
                                    className="border border-[#EC3186] rounded-full p-5 text-black w-full"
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
                                    className="border border-[#EC3186] rounded-full p-5 text-black w-full"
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
                                    className="border border-[#EC3186] rounded-full p-5 text-black w-full"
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
                    </section>



                    {/* 2FA SECURITY */}
                    <section className="bg-white p-6 rounded-xl shadow-sm">

                        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                            Account Security
                        </h2>

                        {/* Two-Factor Authentication */}
                        <div className="flex items-center justify-between py-3">

                            <div>
                                <p className="text-gray-800 font-medium">
                                    Two-Factor Authentication (2FA)
                                </p>
                                <p className="text-sm text-gray-500">
                                    Add an extra layer of security to your account.
                                </p>
                            </div>

                            {/* Toggle Switch */}
                            <label className="relative inline-flex items-center cursor-pointer">

                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={twoFAEnabled}
                                    onChange={handleSendOtp}
                                />

                                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[#EC3186]
                after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-white after:border-gray-300 after:border after:rounded-full
                after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full">
                                </div>

                            </label>
                        </div>


                        {/* OTP Verification */}
                        {otpSent && (
                            <div className="flex gap-3 mt-4">

                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="border border-[#EC3186] rounded-full p-3 sm:p-4 lg:p-5 text-black w-full text-sm sm:text-base"
                                />

                                <button
                                    onClick={handleVerifyOtp}
                                    className="bg-[#EC3186] text-white px-5 py-2 rounded-lg hover:bg-pink-600"
                                >
                                    Verify
                                </button>

                            </div>
                        )}


                        {/* Recent Login Activity */}
                        {/* Recent Login Activity */}
                        <div
                            className="flex items-center justify-between py-3 mt-3 cursor-pointer"
                            onClick={() => {
                                setShowLoginActivity(!showLoginActivity);
                                if (!showLoginActivity) fetchLoginActivity();
                            }}
                        >

                            <div>
                                <p className="text-gray-800 font-medium">
                                    Recent Login Activity
                                </p>
                                <p className="text-sm text-gray-500">
                                    View recent sign-ins to your account.
                                </p>
                            </div>

                            <ChevronDown
                                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${showLoginActivity ? "rotate-180" : ""
                                    }`}
                            />

                        </div>


                        {showLoginActivity && (
                            <div className="mt-4 space-y-3 border-t pt-4">

                                {loginActivity.length === 0 ? (

                                    <p className="text-sm text-gray-500">
                                        No recent login activity found.
                                    </p>

                                ) : (

                                    loginActivity.map((activity, index) => (

                                        <div
                                            key={index}
                                            className="border rounded-lg p-3 sm:p-4 flex items-center gap-3 sm:gap-4 hover:bg-gray-50 transition"
                                        >

                                            {/* Device Icon */}
                                            <div>
                                                {getDeviceIcon(activity.device)}
                                            </div>

                                            {/* Activity Info */}
                                            <div className="flex-1">

                                                <p className="text-sm font-medium text-gray-800">
                                                    {activity.device}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    IP: {activity.ip_address}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {activity.location}
                                                </p>

                                                <p className="text-xs text-gray-400">
                                                    {new Date(activity.login_time).toLocaleString()}
                                                </p>

                                            </div>

                                        </div>

                                    ))

                                )}

                            </div>
                        )}

                    </section>



                    {/* DELETE ACCOUNT */}
                    <section className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-lg font-semibold mb-4 text-gray-800">
                            Data Privacy
                        </h2>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between border rounded-3xl px-6 py-3">
                                <div className="flex items-center gap-6">
                                    {/* <Linkedin className="w-10 h-10 text-blue-500" /> */}
                                    <div>
                                        <h2 className="text-2xl font-semibold  text-gray-800">
                                            Export your Data
                                        </h2>
                                        <p className="text-gray-500 text-lg">
                                            Download a copy of your Personal data
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={handleExportCSV}
                                    className="text-[#EC3186] border border-[#EC3186] rounded-full px-8 py-3 text-lg font-medium hover:text-white hover:bg-[#EC3186]"
                                >
                                    Request Export
                                </button>
                            </div>
                            <div className="flex items-center justify-between border rounded-3xl px-6 py-3">

                                <div>

                                    <h2 className="text-xl md:text-2xl font-semibold text-red-500">
                                        Delete Your Account
                                    </h2>

                                </div>

                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="text-white border border-[#EC3186] rounded-full px-4 py-3 text-lg md:text-xl bg-red-600 hover:bg-red-700"
                                >
                                    Request Deletion
                                </button>

                            </div>
                        </div>

                    </section>


                </div>
                {showDeleteModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">

                        <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-md p-4 sm:p-6">

                            <h2 className="text-2xl font-semibold text-red-600 mb-4">
                                Confirm Account Deletion
                            </h2>

                            <p className="text-gray-600 mb-6">
                                Are you sure you want to delete your account?
                                This action is <span className="font-semibold text-red-500">permanent</span> and cannot be undone.
                            </p>

                            <div className="flex justify-end gap-4">

                                {/* Cancel */}
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="px-6 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>

                                {/* Confirm Delete */}
                                <button
                                    onClick={() => {
                                        setShowDeleteModal(false);
                                        handleDeleteAccount();
                                    }}
                                    className="px-6 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                                >
                                    Delete Account
                                </button>

                            </div>

                        </div>

                    </div>
                )}

                {/* RIGHT SIDEBAR */}
                <aside className="w-full lg:w-[380px] xl:w-[450px] flex flex-col gap-6">
                    {/* Points & Rewards */}
                    <div className="bg-white px-4 sm:px-6 lg:px-10 py-4 sm:py-6 rounded-2xl shadow-sm">
                        {/* Header */}
                        <h2 className="text-4xl font-semibold text-gray-800 mb-4">
                            Points & Rewards
                        </h2>

                        {/* Tabs */}
                        <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                            <button
                                onClick={() => setActiveTab("history")}
                                className={`flex-1 py-4 text-xl font-medium rounded-md ${activeTab === "history"
                                    ? "bg-[#FF6A95] text-white"
                                    : "text-gray-600"
                                    }`}
                            >
                                Points History
                            </button>
                            <button
                                onClick={() => setActiveTab("rewards")}
                                className={`flex-1 py-2 text-xl font-medium rounded-md ${activeTab === "rewards"
                                    ? "bg-[#FFE7DE] text-gray-800"
                                    : "text-gray-600"
                                    }`}
                            >
                                Rewards Log
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex flex-col gap-4 text-sm text-gray-700">
                            {activeTab === "history"
                                ? history.map((item, i) => (
                                    <div key={i} className="border-b last:border-none pb-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-2xl">{item.date}</span>
                                            <span className={`font-medium text-lg ${item.color}`}>
                                                {item.points}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-lg mt-1">{item.desc}</p>
                                    </div>
                                ))
                                : rewards.map((item, i) => (
                                    <div key={i} className="border-b last:border-none pb-2">
                                        <span className="text-gray-500">{item.date}</span>
                                        <p className="text-gray-700 text-xs mt-1">{item.desc}</p>
                                    </div>
                                ))}
                        </div>
                    </div>

                    {/* Connected Cards */}
                    <div className="bg-white px-12 py-6 rounded-2xl shadow-sm ">
                        {/* Header */}
                        <h2 className="text-4xl font-semibold text-gray-800 mb-8">
                            Connected Cards
                        </h2>

                        {/* Card list */}
                        <ul className="flex flex-col gap-4 text-2xl">
                            {cards.map((card, index) => (
                                <li key={index} className="flex items-center justify-between gap-3 flex-wrap">
                                    {/* Left: logo + brand name + active status */}
                                    <div className="flex items-center gap-6">
                                        <img
                                            src={card.logo}
                                            alt={card.name}
                                            className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg"
                                        />
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-800">{card.name}</span>
                                            <span className="text-green-600 text-lg">Active</span>
                                        </div>
                                    </div>

                                    {/* Disconnect button */}
                                    <button className="text-xl text-red-500 font-medium">
                                        Disconnect
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Connect new card */}
                        <button className="w-full mt-5 border-2 border-dashed rounded-lg px-4 py-3 text-xl text-[#EC3186] font-medium hover:text-white hover:bg-[#EC3186]">
                            Connect New Card
                        </button>
                    </div>
                </aside>
            </main >
        </div >
    );
};

export default UserProfile;
