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
    Camera,
    KeyRound,
    CheckCircle2,
    Download,
    Trash2,
    AlertTriangle,
    Gift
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
                return <Monitor className="w-10 h-10 text-blue-500" />;
            case "mobile":
                return <Smartphone className="w-10 h-10 text-green-500" />;
            case "tablet":
                return <Tablet className="w-10 h-10 text-purple-500" />;
            default:
                return <Globe className="w-10 h-10 text-gray-500" />;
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
        <div className="min-h-screen text-white font-sans pt-4 sm:pt-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
            {/* ================= PROFILE HERO ================= */}



            {/* Left Side */}
            <div className="flex items-center gap-6 px-12">


                <div>

                    <h1 className="text-5xl font-bold text-[#1e1b4b]">
                        My Profile
                    </h1>

                    <p className="text-lg text-gray-500 mt-3 max-w-2xl">
                        Manage your personal information, account security, connected cards,
                        rewards history and privacy settings from one place.
                    </p>`

                </div>

            </div>


            <main className="max-w-8xl relative z-10 mx-auto px-2 sm:px-4 md:px-12 py-6 sm:py-10 flex flex-col lg:flex-row gap-6 lg:gap-8">

                {/* LEFT SECTION */}
                <div className="flex-1 flex flex-col gap-6">

                    {/* PERSONAL INFO */}
                    {/* ===================== PERSONAL INFORMATION ===================== */}

                    <section
                        className="
                                        bg-gradient-to-br
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        p-[1px]
                                        rounded-[32px]
                                        shadow-2xl
                                        mt-10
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
                            {/* Background Glow */}

                            <div className="absolute -top-24 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[120px]" />

                            <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

                            {/* Header */}

                            <div className="relative flex flex-col lg:flex-row justify-between items-center gap-6 mb-10">

                                <div>

                                    <h2 className="text-4xl font-bold text-[#1e1b4b]">
                                        Personal Information
                                    </h2>

                                    <p className="text-gray-500 mt-2 text-lg">
                                        Manage your profile information and account details.
                                    </p>

                                </div>

                                {!editing ? (

                                    <button
                                        onClick={() => setEditing(true)}
                                        className="
                                                flex
                                                items-center
                                                gap-3
                                                px-8
                                                py-3.5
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
                                                "
                                    >
                                        <Edit3 size={20} />

                                        Edit Profile

                                    </button>

                                ) : (

                                    <button
                                        onClick={handleSaveProfile}
                                        className="
                                                flex
                                                items-center
                                                gap-3
                                                px-8
                                                py-3.5
                                                rounded-2xl
                                                font-semibold
                                                text-white
                                                bg-gradient-to-r
                                                from-green-500
                                                to-emerald-600
                                                shadow-xl
                                                hover:scale-105
                                                transition-all
                                                "
                                    >
                                        <Save size={20} />

                                        Save Changes

                                    </button>

                                )}

                            </div>

                            {/* Avatar */}

                            <div className="flex justify-center mb-10">

                                <div className="relative">

                                    <div
                                        className="
                                                p-[3px]
                                                rounded-full
                                                bg-gradient-to-br
                                                from-pink-500
                                                via-purple-700
                                                to-blue-600
                                                shadow-2xl
                                                "
                                    >
                                        <img
                                            src={
                                                avatarPreview ||
                                                profile?.avatarUrl ||
                                                "https://ui-avatars.com/api/?name=User"
                                            }
                                            alt="Profile"
                                            className="
                                                    w-40
                                                    h-40
                                                    rounded-full
                                                    object-cover
                                                    bg-white
                                                    "
                                        />
                                    </div>

                                    {editing && (

                                        <>
                                            <label
                                                htmlFor="avatarUpload"
                                                className="
                                                    absolute
                                                    bottom-2
                                                    right-2
                                                    w-14
                                                    h-14
                                                    rounded-full
                                                    bg-gradient-to-r
                                                    from-pink-500
                                                    via-purple-700
                                                    to-blue-600
                                                    flex
                                                    items-center
                                                    justify-center
                                                    shadow-xl
                                                    cursor-pointer
                                                    hover:scale-110
                                                    transition-all
                                                    "
                                            >
                                                <Camera className="text-white w-6 h-6" />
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
                                                    setAvatarPreview(URL.createObjectURL(file));
                                                }}
                                            />

                                        </>

                                    )}

                                </div>

                            </div>

                            {/* Information Grid */}

                            <div className="grid md:grid-cols-2 gap-4">

                                {[
                                    {
                                        label: "Full Name",
                                        key: "name",
                                        type: "text",
                                        value: profile?.name || "",
                                    },
                                    {
                                        label: "Email",
                                        key: "email",
                                        type: "email",
                                        value: profile?.email || "",
                                    },
                                    {
                                        label: "Phone Number",
                                        key: "phone",
                                        type: "text",
                                        value: profile?.phone || "",
                                    },
                                    {
                                        label: "Join Date",
                                        value: profile?.joinDate || "",
                                        readonly: true,
                                    },
                                ].map((field) => (

                                    <div
                                        key={field.label}
                                        className="
                                                bg-gradient-to-r
                                                from-pink-50
                                                via-purple-50
                                                to-blue-50
                                                border
                                                border-purple-100
                                                rounded-3xl
                                                p-3
                                                "
                                    >

                                        <div className="flex justify-between items-center">

                                            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                                                {field.label}
                                            </label>

                                            {editing && (
                                                <span className="px-3 py-1 rounded-full bg-pink-100 text-pink-600 text-xs font-semibold">
                                                    Editable
                                                </span>
                                            )}

                                        </div>
                                        {field.readonly ? (

                                            <p className="mt-3 text-xl font-semibold text-[#1e1b4b]">
                                                {field.value}
                                            </p>

                                        ) : (

                                            <input
                                                type={field.type}
                                                value={field.value}
                                                readOnly={!editing}
                                                onChange={(e) =>
                                                    setProfile((prev) => ({
                                                        ...prev,
                                                        [field.key]: e.target.value,
                                                    }))
                                                }
                                                className={`
                                            mt-3
                                            w-full
                                            rounded-2xl
                                            px-5
                                            py-4
                                            text-xl
                                            font-semibold
                                            transition-all
                                            duration-300

                                            ${editing
                                                        ? `
                                                bg-white
                                                border-2
                                                border-pink-400
                                                shadow-lg
                                                focus:border-purple-600
                                                focus:ring-4
                                                focus:ring-pink-200
                                                text-[#1e1b4b]
                                                cursor-text
                                                `
                                                        : `
                                                bg-transparent
                                                border-2
                                                border-transparent
                                                text-[#1e1b4b]
                                                cursor-default
                                                `
                                                    }

                                            outline-none
                                        `}
                                            />

                                        )}

                                    </div>

                                ))}

                            </div>

                            {/* Bottom Info */}

                            <div className="grid md:grid-cols-2 gap-6 mt-6">

                                <div
                                    className="
                                                bg-gradient-to-r
                                                from-pink-50
                                                via-purple-50
                                                to-blue-50
                                                border
                                                border-purple-100
                                                rounded-3xl
                                                p-6
                                                "
                                >
                                    <p className="text-sm font-semibold text-gray-500 uppercase">
                                        Last Active
                                    </p>

                                    <p className="text-xl font-semibold text-[#1e1b4b] mt-3">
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

                                <div
                                    className="
                                                bg-gradient-to-r
                                                from-pink-50
                                                via-purple-50
                                                to-blue-50
                                                border
                                                border-purple-100
                                                rounded-3xl
                                                p-6
                                                "
                                >
                                    <p className="text-sm font-semibold text-gray-500 uppercase">
                                        Account Status
                                    </p>

                                    <div className="mt-4">

                                        <span
                                            className={`
                                                    inline-flex
                                                    items-center
                                                    px-5
                                                    py-2
                                                    rounded-full
                                                    text-sm
                                                    font-semibold

                                                    ${profile?.active
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-600"
                                                }
                                                    `}
                                        >
                                            {profile?.active ? "Active" : "Inactive"}
                                        </span>

                                    </div>

                                </div>

                            </div>

                        </div>
                    </section>



                    {/* PASSWORD SECURITY */}

                    <section
                        className="
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    p-[1px]
                                    rounded-[32px]
                                    shadow-2xl
                                    mt-10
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

                            <div className="absolute -top-24 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[120px]" />
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

                            {/* Header */}

                            <div className="relative flex items-center gap-5 mb-10">

                                <div>

                                    <h2 className="text-4xl font-bold text-[#1e1b4b]">
                                        Password & Security
                                    </h2>

                                    <p className="text-lg text-gray-500 mt-2">
                                        Update your password to keep your account secure.
                                    </p>

                                </div>

                            </div>

                            {/* Inputs */}

                            <div className="space-y-6 text-black">

                                {/* Current Password */}



                                <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                    Current Password
                                </label>

                                <div className="relative mt-3">

                                    <input
                                        type="password"
                                        placeholder="Enter your current password"
                                        value={passwordData.current_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                current_password: e.target.value
                                            })
                                        }
                                        className="
                                                w-full
                                                bg-white
                                                rounded-2xl
                                                border-2
                                                border-pink-300
                                                px-4
                                                py-3
                                                text-lg
                                                focus:border-purple-600
                                                
                                                outline-none
                                                transition-all
                                                "
                                    />


                                </div>

                                {errors.current_password && (

                                    <p className="text-red-500 text-sm mt-3">
                                        {errors.current_password}
                                    </p>

                                )}



                                {/* New Password */}


                                <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                    New Password
                                </label>

                                <div className="relative mt-3">

                                    <input
                                        type="password"
                                        placeholder="Enter your new password"
                                        value={passwordData.new_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                new_password: e.target.value
                                            })
                                        }
                                        className="
                                                w-full
                                                bg-white
                                                rounded-2xl
                                                border-2
                                                border-pink-300
                                                px-4
                                                py-3
                                                text-lg
                                                focus:border-purple-600
                                            
                                                outline-none
                                                transition-all
                                                "
                                    />



                                </div>

                                {/* Password Strength */}

                                {passwordStrength && (

                                    <div className="mt-5">

                                        <div className="flex justify-between mb-2">

                                            <span className="text-sm font-medium text-gray-600">
                                                Password Strength
                                            </span>

                                            <span
                                                className={`font-semibold
                                                    ${passwordStrength === "Strong"
                                                        ? "text-green-600"
                                                        : passwordStrength === "Medium"
                                                            ? "text-yellow-500"
                                                            : "text-red-500"
                                                    }
                                                    `}
                                            >
                                                {passwordStrength}
                                            </span>

                                        </div>

                                        <div className="w-full bg-gray-200 rounded-full h-3">

                                            <div
                                                className={`
                                                    h-3
                                                    rounded-full
                                                    transition-all

                                                    ${passwordStrength === "Strong"
                                                        ? "w-full bg-green-500"
                                                        : passwordStrength === "Medium"
                                                            ? "w-2/3 bg-yellow-500"
                                                            : "w-1/3 bg-red-500"
                                                    }
                                                    `}
                                            />

                                        </div>

                                    </div>

                                )}

                                {errors.new_password && (

                                    <p className="text-red-500 text-sm mt-3">
                                        {errors.new_password}
                                    </p>

                                )}



                                {/* Confirm Password */}


                                <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                    Confirm Password
                                </label>

                                <div className="relative mt-3">

                                    <input
                                        type="password"
                                        placeholder="Confirm your new password"
                                        value={passwordData.confirm_password}
                                        onChange={(e) =>
                                            setPasswordData({
                                                ...passwordData,
                                                confirm_password: e.target.value
                                            })
                                        }
                                        className="
                                                w-full
                                                bg-white
                                                rounded-2xl
                                                border-2
                                                border-pink-300
                                                px-4
                                                py-3
                                                text-lg
                                                focus:border-purple-600
                                                
                                                outline-none
                                                transition-all
                                                "
                                    />


                                </div>

                                {errors.confirm_password && (

                                    <p className="text-red-500 text-sm mt-3">
                                        {errors.confirm_password}
                                    </p>

                                )}

                            </div>

                            {/* Update Button */}

                            <div className="flex justify-end pt-4">

                                <NeonGradientButton
                                    label="Update Password"
                                    icon={<ChevronsRight size={20} />}
                                    onClick={handlePasswordChange}
                                    className="
                                            px-8
                                            py-4
                                            text-lg
                                            rounded-2xl
                                            "
                                />

                            </div>



                        </div>

                    </section>



                    {/* 2FA SECURITY */}
                    {/* ===================== ACCOUNT SECURITY ===================== */}

                    <section
                        className="
                                bg-gradient-to-br
                                from-pink-500
                                via-purple-700
                                to-blue-600
                                p-[1px]
                                rounded-[32px]
                                shadow-2xl
                                mt-10
                                "
                    >
                        <div
                            className="
                                    relative
                                    bg-white/95
                                    backdrop-blur-xl
                                    rounded-[32px]
                                    p-8
                                    lg:p-10
                                    overflow-hidden
                                    "
                        >

                            {/* Glow */}

                            <div className="absolute -top-20 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[120px]" />
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

                            {/* Header */}

                            <div className="relative flex items-center gap-5 mb-10">


                                <div>

                                    <h2 className="text-4xl font-bold text-[#1e1b4b]">
                                        Account Security
                                    </h2>

                                    <p className="text-lg text-gray-500 mt-2">
                                        Protect your account using advanced security settings.
                                    </p>

                                </div>

                            </div>

                            {/* 2FA Card */}

                            <div
                                className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-3xl
                                    p-6
                                    mb-8
                                    "
                            >

                                <div className="flex justify-between items-center">

                                    <div>

                                        <div className="flex items-center gap-3">

                                            <ShieldCheck className="text-green-600" />

                                            <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                                Two-Factor Authentication
                                            </h3>

                                        </div>

                                        <p className="text-gray-500 mt-2">
                                            Secure your account with OTP verification.
                                        </p>

                                    </div>

                                    {/* Toggle */}

                                    <label className="relative inline-flex items-center cursor-pointer">

                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={twoFAEnabled}
                                            onChange={handleSendOtp}
                                        />

                                        <div
                                            className="
                                            w-16
                                            h-9
                                            bg-gray-300
                                            rounded-full
                                            peer-checked:bg-gradient-to-r
                                            peer-checked:from-pink-500
                                            peer-checked:to-blue-600
                                            transition-all

                                            after:content-['']
                                            after:absolute
                                            after:left-1
                                            after:top-1
                                            after:w-7
                                            after:h-7
                                            after:bg-white
                                            after:rounded-full
                                            after:transition-all

                                            peer-checked:after:translate-x-7
                                            "
                                        />

                                    </label>

                                </div>

                                {/* OTP */}

                                {otpSent && (

                                    <div className="mt-8 flex gap-4">

                                        <input
                                            type="text"
                                            placeholder="Enter OTP"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="
                                            flex-1
                                            bg-white
                                            rounded-2xl
                                            border-2
                                            border-pink-300
                                            px-6
                                            py-4
                                            text-lg
                                            focus:ring-4
                                            focus:ring-pink-200
                                            focus:border-purple-600
                                            outline-none
                                            "
                                        />

                                        <button
                                            onClick={handleVerifyOtp}
                                            className="
                                            px-8
                                            rounded-2xl
                                            text-white
                                            font-semibold
                                            bg-gradient-to-r
                                            from-pink-500
                                            via-purple-700
                                            to-blue-600
                                            shadow-xl
                                            hover:scale-105
                                            transition-all
                                            "
                                        >

                                            Verify OTP

                                        </button>

                                    </div>

                                )}

                            </div>

                            {/* Login Activity */}

                            <div
                                className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-3xl
                                    overflow-hidden
                                    "
                            >

                                {/* Header */}

                                <div
                                    className="
                                        flex
                                        justify-between
                                        items-center
                                        p-6
                                        cursor-pointer
                                        "
                                    onClick={() => {
                                        setShowLoginActivity(!showLoginActivity);

                                        if (!showLoginActivity)
                                            fetchLoginActivity();
                                    }}
                                >

                                    <div>

                                        <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                            Recent Login Activity
                                        </h3>

                                        <p className="text-gray-500 mt-1">
                                            Monitor your recent sign-ins and devices.
                                        </p>

                                    </div>

                                    <ChevronDown
                                        className={`transition-transform duration-300 text-black ${showLoginActivity ? "rotate-180" : ""
                                            }`}
                                    />

                                </div>

                                {/* Timeline */}

                                {showLoginActivity && (

                                    <div className="px-6 pb-6 space-y-5">

                                        {loginActivity.length === 0 ? (

                                            <div className="text-center py-10 text-gray-500">

                                                No login activity available.

                                            </div>

                                        ) : (

                                            loginActivity.map((activity, index) => (

                                                <div
                                                    key={index}
                                                    className="
                                                bg-white
                                                rounded-2xl
                                                shadow-md
                                                p-5
                                                flex
                                                gap-5
                                                hover:shadow-xl
                                                transition-all
                                                "
                                                >

                                                    <div
                                                        className="
                                                
                                                flex
                                                items-center
                                                justify-center
                                                text-white
                                                "
                                                    >

                                                        {getDeviceIcon(activity.device)}

                                                    </div>

                                                    <div className="flex-1">

                                                        <div className="flex justify-between">

                                                            <h4 className="text-xl font-bold text-[#1e1b4b]">
                                                                {activity.device}
                                                            </h4>

                                                            <span className="text-green-600 font-semibold">
                                                                Success
                                                            </span>

                                                        </div>

                                                        <p className="text-gray-500 mt-2">
                                                            {activity.location}
                                                        </p>

                                                        <p className="text-gray-500">
                                                            {activity.ip_address}
                                                        </p>

                                                        <p className="text-sm text-gray-400 mt-3">
                                                            {new Date(activity.login_time).toLocaleString()}
                                                        </p>

                                                    </div>

                                                </div>

                                            ))

                                        )}

                                    </div>

                                )}

                            </div>

                        </div>

                    </section>



                    {/* DELETE ACCOUNT */}
                    {/* ===================== DATA PRIVACY ===================== */}

                    <section
                        className="
                                        bg-gradient-to-br
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        p-[1px]
                                        rounded-[32px]
                                        shadow-2xl
                                        mt-10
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

                            {/* Background Glow */}

                            <div className="absolute -top-20 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[120px]" />
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

                            {/* Header */}

                            <div className="relative flex items-center gap-5 mb-10">

                                <div>

                                    <h2 className="text-4xl font-bold text-[#1e1b4b]">
                                        Data Privacy
                                    </h2>

                                    <p className="text-lg text-gray-500 mt-2">
                                        Manage your personal information, exports and account privacy.
                                    </p>

                                </div>

                            </div>

                            {/* Cards */}

                            <div className="space-y-6">

                                {/* Export Data */}

                                <div
                                    className="
                                                bg-gradient-to-r
                                                from-pink-50
                                                via-purple-50
                                                to-blue-50
                                                border
                                                border-purple-100
                                                rounded-3xl
                                                p-6
                                                flex
                                                flex-col
                                                lg:flex-row
                                                justify-between
                                                items-center
                                                gap-6
                                                "
                                >

                                    <div className="flex items-center gap-5">

                                        <div
                                            className="
                                                    w-16
                                                    h-16
                                                    rounded-2xl
                                                    bg-gradient-to-br
                                                    from-pink-500
                                                    via-purple-700
                                                    to-blue-600
                                                    flex
                                                    items-center
                                                    justify-center
                                                    shadow-lg
                                                    "
                                        >
                                            <Download className="w-8 h-8 text-white" />
                                        </div>

                                        <div>

                                            <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                                Export Your Data
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                Download a secure copy of your account information and activity.
                                            </p>

                                        </div>

                                    </div>

                                    <button
                                        onClick={handleExportCSV}
                                        className="
                                                px-8
                                                py-3.5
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
                                                "
                                    >
                                        Request Export
                                    </button>

                                </div>

                                {/* Delete Account */}

                                <div
                                    className="
                                                bg-gradient-to-r
                                                from-red-50
                                                via-pink-50
                                                to-orange-50
                                                border
                                                border-red-200
                                                rounded-3xl
                                                p-6
                                                flex
                                                flex-col
                                                lg:flex-row
                                                justify-between
                                                items-center
                                                gap-6
                                                "
                                >

                                    <div className="flex items-center gap-5">

                                        <div
                                            className="
                                                    w-16
                                                    h-16
                                                    rounded-2xl
                                                    bg-gradient-to-r
                                                    from-red-500
                                                    to-red-700
                                                    flex
                                                    items-center
                                                    justify-center
                                                    shadow-lg
                                                    "
                                        >
                                            <Trash2 className="w-8 h-8 text-white" />
                                        </div>

                                        <div>

                                            <h3 className="text-2xl font-bold text-red-600">
                                                Delete Your Account
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                Permanently remove your account and all associated data.
                                            </p>

                                            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm font-semibold">
                                                This action cannot be undone
                                            </div>

                                        </div>

                                    </div>

                                    <button
                                        onClick={() => setShowDeleteModal(true)}
                                        className="
                                                px-8
                                                py-3.5
                                                rounded-2xl
                                                font-semibold
                                                text-white
                                                bg-gradient-to-r
                                                from-red-500
                                                to-red-700
                                                shadow-xl
                                                hover:scale-105
                                                transition-all
                                                "
                                    >
                                        Request Deletion
                                    </button>

                                </div>

                            </div>

                        </div>

                    </section>


                </div>

                {showDeleteModal && (
                    <div
                        className="
                    fixed
                    inset-0
                    z-110
                    flex
                    items-center
                    justify-center
                    bg-black/60
                    backdrop-blur-md
                    p-3
                    pt-24
                    "
                    >
                        <div
                            className="
                    bg-gradient-to-br
                    from-red-500
                    via-pink-600
                    to-purple-700
                    p-[1px]
                    rounded-[32px]
                    shadow-2xl
                    w-full
                    max-w-lg
                    animate-in
                    fade-in
                    zoom-in-95
                    duration-300
                    "
                        >
                            <div
                                className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                        overflow-hidden
                        p-4
                        "
                            >


                                {/* Warning Icon */}

                                <div className="relative flex justify-center">

                                    <div
                                        className="
                            w-16
                            h-16
                            rounded-full
                            bg-gradient-to-r
                            from-red-500
                            to-red-700
                            flex
                            items-center
                            justify-center
                            shadow-2xl
                            "
                                    >
                                        <Trash2 className="w-8 h-8 text-white" />
                                    </div>

                                </div>

                                {/* Title */}

                                <div className="relative text-center mt-6">

                                    <h2 className="text-4xl font-bold text-[#1e1b4b]">
                                        Delete Account
                                    </h2>

                                    <p className="text-gray-500 text-lg mt-4 leading-8">
                                        This will permanently remove your account,
                                        rewards, stamp cards, profile information,
                                        and all associated data.
                                    </p>

                                </div>

                                {/* Warning Box */}

                                <div
                                    className="
                        mt-8
                        bg-gradient-to-r
                        from-red-50
                        via-pink-50
                        to-orange-50
                        border
                        border-red-200
                        rounded-3xl
                        p-5
                        "
                                >
                                    <div className="flex items-start gap-4">

                                        <AlertTriangle className="w-7 h-7 text-red-500 mt-1" />

                                        <div>

                                            <h3 className="font-bold text-red-600">
                                                Warning
                                            </h3>

                                            <p className="text-gray-600 mt-2">
                                                This action is permanent and cannot be undone.
                                                Please make sure you have exported your data before continuing.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                {/* Buttons */}

                                <div className="flex gap-4 mt-10">

                                    <button
                                        onClick={() => setShowDeleteModal(false)}
                                        className="
                            flex-1
                            py-4
                            rounded-2xl
                            border
                            border-purple-100
                            bg-white
                            font-semibold
                            text-[#1e1b4b]
                            shadow-lg
                            hover:bg-gray-50
                            transition-all
                            "
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={() => {
                                            setShowDeleteModal(false);
                                            handleDeleteAccount();
                                        }}
                                        className="
                            flex-1
                            py-4
                            rounded-2xl
                            font-semibold
                            text-white
                            bg-gradient-to-r
                            from-red-500
                            to-red-700
                            shadow-xl
                            hover:scale-105
                            transition-all
                            "
                                    >
                                        Delete Account
                                    </button>

                                </div>

                            </div>
                        </div>
                    </div>
                )}

                {/* RIGHT SIDEBAR */}
                <aside className="w-full lg:w-[380px] xl:w-[450px] flex flex-col gap-8">

                    {/* ================= POINTS & REWARDS ================= */}

                    <section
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
                                "
                        >

                            {/* Glow */}

                            <div className="absolute -top-16 right-0 w-56 h-56 bg-pink-500/10 rounded-full blur-[100px]" />

                            <div className="absolute -bottom-16 left-0 w-56 h-56 bg-blue-500/10 rounded-full blur-[100px]" />

                            {/* Header */}

                            <div className="relative flex items-center gap-4 mb-8">

                                <div
                                    className="
                                    w-16
                                    h-16
                                    rounded-2xl
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    flex
                                    items-center
                                    justify-center
                                    shadow-xl
                                    "
                                >
                                    <Gift className="w-8 h-8 text-white" />
                                </div>

                                <div>

                                    <h2 className="text-3xl font-bold text-[#1e1b4b]">
                                        Points & Rewards
                                    </h2>

                                    <p className="text-gray-500">
                                        Rewards activity overview
                                    </p>

                                </div>

                            </div>

                            {/* Tabs */}

                            <div
                                className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    p-2
                                    rounded-2xl
                                    flex
                                    mb-8
                                    "
                            >

                                <button
                                    onClick={() => setActiveTab("history")}
                                    className={`flex-1 py-4 rounded-xl font-semibold transition-all ${activeTab === "history"
                                        ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-xl"
                                        : "text-gray-600"
                                        }`}
                                >
                                    Points
                                </button>

                                <button
                                    onClick={() => setActiveTab("rewards")}
                                    className={`flex-1 py-4 rounded-xl font-semibold transition-all ${activeTab === "rewards"
                                        ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-xl"
                                        : "text-gray-600"
                                        }`}
                                >
                                    Rewards
                                </button>

                            </div>

                            {/* Content */}

                            <div className="space-y-4">

                                {activeTab === "history"
                                    ? history.map((item, i) => (

                                        <div
                                            key={i}
                                            className="
                                            bg-gradient-to-r
                                            from-pink-50
                                            via-purple-50
                                            to-blue-50
                                            border
                                            border-purple-100
                                            rounded-2xl
                                            p-5
                                            "
                                        >

                                            <div className="flex justify-between">

                                                <span className="text-gray-500">
                                                    {item.date}
                                                </span>

                                                <span className={`font-bold ${item.color}`}>
                                                    {item.points}
                                                </span>

                                            </div>

                                            <p className="mt-2 text-[#1e1b4b] font-medium">
                                                {item.desc}
                                            </p>

                                        </div>

                                    ))
                                    : rewards.map((item, i) => (

                                        <div
                                            key={i}
                                            className="
                                            bg-gradient-to-r
                                            from-pink-50
                                            via-purple-50
                                            to-blue-50
                                            border
                                            border-purple-100
                                            rounded-2xl
                                            p-5
                                            "
                                        >

                                            <span className="text-gray-500">
                                                {item.date}
                                            </span>

                                            <p className="mt-2 text-[#1e1b4b] font-medium">
                                                {item.desc}
                                            </p>

                                        </div>

                                    ))}

                            </div>

                        </div>
                    </section>

                    {/* ================= CONNECTED CARDS ================= */}

                    <section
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
                                "
                        >

                            {/* Glow */}

                            <div className="absolute -top-16 right-0 w-56 h-56 bg-purple-500/10 rounded-full blur-[100px]" />

                            {/* Header */}

                            <div className="flex items-center gap-4 mb-8">

                                <div
                                    className="
                                    w-16
                                    h-16
                                    rounded-2xl
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    flex
                                    items-center
                                    justify-center
                                    shadow-xl
                                    "
                                >
                                    <CreditCard className="w-8 h-8 text-white" />
                                </div>

                                <div>

                                    <h2 className="text-3xl font-bold text-[#1e1b4b]">
                                        Connected Cards
                                    </h2>

                                    <p className="text-gray-500">
                                        Manage your linked loyalty cards
                                    </p>

                                </div>

                            </div>

                            {/* Cards */}

                            <div className="space-y-4">

                                {cards.map((card, index) => (

                                    <div
                                        key={index}
                                        className="
                                        bg-gradient-to-r
                                        from-pink-50
                                        via-purple-50
                                        to-blue-50
                                        border
                                        border-purple-100
                                        rounded-2xl
                                        p-5
                                        flex
                                        justify-between
                                        items-center
                                        "
                                    >

                                        <div className="flex items-center gap-4">

                                            <img
                                                src={card.logo}
                                                alt={card.name}
                                                className="w-14 h-14 rounded-2xl shadow"
                                            />

                                            <div>

                                                <h3 className="font-bold text-[#1e1b4b]">
                                                    {card.name}
                                                </h3>

                                                <span className="inline-flex mt-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                                                    Active
                                                </span>

                                            </div>

                                        </div>

                                        <button
                                            className="
                                        text-red-500
                                        font-semibold
                                        hover:text-red-700
                                        transition
                                        "
                                        >
                                            Disconnect
                                        </button>

                                    </div>

                                ))}

                            </div>

                            {/* Connect */}

                            <button
                                className="
                                    mt-8
                                    w-full
                                    py-4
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
                                    "
                            >
                                + Connect New Card
                            </button>

                        </div>

                    </section>

                </aside>
            </main >
        </div >
    );
};

export default UserProfile;
