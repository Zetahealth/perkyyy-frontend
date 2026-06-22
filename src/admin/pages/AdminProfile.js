import React, { useState, useEffect } from "react";
import {
  User,
  Lock,
  ShieldCheck,
  Bell,
  Monitor,
  Activity,
  Palette,
  LogOut
} from "lucide-react";
import adminProfileService from "../../services/adminProfileService";
import { useToast } from "../../components/Toast/toastContext";

function AdminProfile() {

  const [activeTab, setActiveTab] = useState("profile");
  const admin = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const adminId = admin?.id;
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState("");
  const [profileErrors, setProfileErrors] = useState({});
  const { showToast } = useToast();

  const [profileData, setProfileData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    role: "",   // ✅ ADD THIS
  });

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  

  useEffect(() => {
    if (!adminId) return;

    const fetchProfile = async () => {
      try {
        const response = await adminProfileService.getAdminProfile(adminId);

        console.log("📥 Profile API Response:", response);

        const adminData = response?.data; // 👈 important

        setProfileData({
          full_name: adminData?.full_name || "",
          email: adminData?.email || "",
          phone_number: adminData?.phone_number || "",
          role: adminData?.role || "",
        });

      } catch (error) {
        console.error("Failed to load profile", error);
      }
    };

    fetchProfile();
  }, [adminId]);


const handleProfileUpdate = async () => {
  if (!validateProfile()) return;

  try {
    const payload = {
      user: {
        full_name: profileData.full_name,
        phone_number: profileData.phone_number,
      },
    };

    const response = await adminProfileService.updateAdminProfile(adminId, payload);

    showToast(
      response?.data?.message || "Profile updated successfully",
      "success"
    );

  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to update profile";

    showToast(message, "error");
  }
};

    const checkPasswordStrength = (password) => {
    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;

    if (!password) return "";
    if (strongRegex.test(password)) return "Strong";
    if (password.length >= 6) return "Medium";
    return "Weak";
  };

  const validateProfile = () => {
    const errors = {};

    if (!profileData.full_name.trim()) {
      errors.full_name = "Full name is required";
    }

    if (!profileData.phone_number.trim()) {
      errors.phone_number = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(profileData.phone_number)) {
      errors.phone_number = "Phone number must be 10 digits";
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isPasswordValid =
  Object.keys(passwordErrors).length === 0 &&
  passwordData.current_password &&
  passwordData.new_password &&
  passwordData.confirm_password;
  
  useEffect(() => {
    const errors = {};

    if (!passwordData.current_password) {
      errors.current_password = "Current password is required";
    }

    if (!passwordData.new_password) {
      errors.new_password = "New password is required";
    } else {
      if (passwordData.new_password === passwordData.current_password) {
        errors.new_password = "New password cannot be same as current password";
      }

      const strength = checkPasswordStrength(passwordData.new_password);
      setPasswordStrength(strength);

      if (strength !== "Strong") {
        errors.new_password = "Password must be strong (8+ chars, uppercase, lowercase, number, special char)";
      }
    }

    if (passwordData.confirm_password !== passwordData.new_password) {
      errors.confirm_password = "Passwords do not match";
    }

    setPasswordErrors(errors);
  }, [passwordData]);



const handlePasswordChange = async () => {
  try {
    const response = await adminProfileService.changePassword(adminId, passwordData);

    showToast(
      response?.data?.message || "Password updated successfully",
      "success"
    );

    setPasswordData({
      current_password: "",
      new_password: "",
      confirm_password: "",
    });

  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to update password";

    showToast(message, "error");
  }
};

const handleToggle2FA = async () => {
  try {
    const response = await adminProfileService.toggle2FA(adminId);

    showToast(
      response?.data?.message || "2FA status updated",
      "success"
    );

  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to toggle 2FA";

    showToast(message, "error");
  }
};


  const tabs = [
    { key: "profile", label: "Profile Info", icon: User },
    { key: "security", label: "Security", icon: Lock },
    { key: "sessions", label: "Sessions", icon: Monitor },
    { key: "notifications", label: "Notifications", icon: Bell },
    { key: "appearance", label: "Appearance", icon: Palette },
    { key: "activity", label: "Activity", icon: Activity },
  ];

  return (
    <div className="p-8  min-h-screen">
      <div className="max-w-7xl mx-auto bg-white shadow rounded-2xl overflow-hidden flex">

        {/* LEFT SIDEBAR */}
        <div className="w-64 border-r bg-gray-50 p-6">
          <h2 className="text-xl font-bold mb-6">Admin Settings</h2>

          <div className="space-y-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === tab.key
                    ? "bg-pink-600 text-white"
                    : "text-gray-600 hover:bg-gray-200"
                    }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 p-10">

          {/* ================= PROFILE INFO ================= */}
          {activeTab === "profile" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Profile Information</h3>

              <div className="grid grid-cols-2 gap-6">

                <div>
                  <label className="block text-md font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileData.full_name}
                    onChange={(e) =>
                      setProfileData({ ...profileData, full_name: e.target.value })
                    }
                    className="w-full text-md border rounded-lg px-4 py-2"
                  />
                  {profileErrors.full_name && (
                    <p className="text-red-500 text-sm mt-1">
                      {profileErrors.full_name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-md font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    disabled
                    className="w-full text-md border rounded-lg px-4 py-2"
                  />
                  {profileErrors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {profileErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-md font-medium text-gray-700 mb-1">
                    Phone</label>
                  <input
                    type="text"
                    value={profileData.phone_number}
                    onChange={(e) =>
                      setProfileData({ ...profileData, phone_number: e.target.value })
                    }
                    className=" w-full text-md border rounded-lg px-4 py-2"
                  />
                  {profileErrors.phone_number && (
                    <p className="text-red-500 text-sm mt-1">
                      {profileErrors.phone_number}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-md text-gray-500">Role</label>
                  <input
                    type="text"
                    value={profileData.role}
                    readOnly
                    className="mt-1 w-full text-md border rounded-lg px-4 py-2"
                  />
                </div>
              </div>

              <button
                onClick={handleProfileUpdate}
                className="mt-6 px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700">
                Save Changes
              </button>
            </div>
          )}

          {/* ================= SECURITY ================= */}
          {activeTab === "security" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Security Settings</h3>

              <div className="space-y-6">

                {/* Change Password */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="text-3xl font-semibold mb-4">Change Password</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={passwordData.current_password}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            current_password: e.target.value,
                          })
                        }
                        className="border px-4 py-2 rounded-lg w-full"
                      />
                      {passwordErrors.current_password && (
                        <p className="text-red-500 text-sm mt-1">
                          {passwordErrors.current_password}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        New Password
                      </label>
                      <input
                        type="password"
                        value={passwordData.new_password}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            new_password: e.target.value,
                          })
                        }
                        className="border px-4 py-2 rounded-lg w-full"
                      />

                      {passwordStrength && (
                        <p
                          className={`text-sm mt-1 ${passwordStrength === "Strong"
                            ? "text-green-600"
                            : passwordStrength === "Medium"
                              ? "text-yellow-600"
                              : "text-red-600"
                            }`}
                        >
                          Strength: {passwordStrength}
                        </p>
                      )}

                      {passwordErrors.new_password && (
                        <p className="text-red-500 text-sm mt-1">
                          {passwordErrors.new_password}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        value={passwordData.confirm_password}
                        onChange={(e) =>
                          setPasswordData({
                            ...passwordData,
                            confirm_password: e.target.value,
                          })
                        }
                        className="border px-4 py-2 rounded-lg w-full"
                      />
                      {passwordErrors.confirm_password && (
                        <p className="text-red-500 text-sm mt-1">
                          {passwordErrors.confirm_password}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handlePasswordChange}
                    disabled={!isPasswordValid}
                    className={`mt-4 px-5 py-2 rounded-lg text-white ${isPasswordValid
                        ? "bg-pink-600 hover:bg-pink-700"
                        : "bg-gray-400 cursor-not-allowed"
                      }`}
                  >
                    Update Password
                  </button>
                </div>

                {/* 2FA */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold mb-4">Two-Factor Authentication</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Protect your account with additional security.
                  </p>
                  <button
                    onClick={handleToggle2FA}
                    className="px-5 py-2 bg-green-600 text-white rounded-lg">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= SESSIONS ================= */}
          {activeTab === "sessions" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Active Sessions</h3>

              <div className="bg-gray-50 p-6 rounded-xl space-y-4">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Chrome on Windows</p>
                    <p className="text-sm text-gray-500">IP: 192.168.1.1</p>
                  </div>
                  <span className="text-green-600 text-sm">Current Session</span>
                </div>

                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Safari on iPhone</p>
                    <p className="text-sm text-gray-500">IP: 203.177.55.12</p>
                  </div>
                  <button className="text-red-600 text-sm">
                    Revoke
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= NOTIFICATIONS ================= */}
          {activeTab === "notifications" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Notification Preferences</h3>

              <div className="space-y-4">
                {["Email Alerts", "SMS Alerts", "Security Alerts", "Weekly Reports"].map((item) => (
                  <div key={item} className="flex justify-between items-center border p-4 rounded-lg">
                    <span>{item}</span>
                    <input type="checkbox" defaultChecked className="h-5 w-5" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= APPEARANCE ================= */}
          {/* {activeTab === "appearance" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Appearance & Preferences</h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center border p-4 rounded-lg">
                  <span>Dark Mode</span>
                  <input type="checkbox" className="h-5 w-5" />
                </div>

                <div className="flex justify-between items-center border p-4 rounded-lg">
                  <span>Sidebar Collapsed by Default</span>
                  <input type="checkbox" />
                </div>
              </div>
            </div>
          )} */}

          {/* ================= ACTIVITY ================= */}
          {activeTab === "activity" && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>

              <div className="bg-gray-50 p-6 rounded-xl space-y-4">
                <div>
                  <p className="font-medium">Updated system settings</p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <div>
                  <p className="font-medium">Approved merchant registration</p>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
