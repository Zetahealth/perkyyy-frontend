import React, { useState, useRef, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Upload,
  LogOut,
  QrCode,
  Printer,
  Shield,
  Building2,
  Eye,
  EyeOff,
  Star,
  Gift,
  Clock,
  CheckCircle2,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import cashierProfileService from "../../services/cashireService/cashierProfileService"
import CashierManageService from "../../services/merchantService/CashierManageService";


const INITIAL_PROFILE = {
  name: "",
  email: "",
  phone: "",
  branch: "N/A",
  address: "N/A",
  role: "Cashier",
  tier: "",
  employeeId: "",
  qrLoginId: "",
  avatarUrl: "",
  stats: {
    totalScans: 0,
    redemptions: 0,
    customersServed: 0,
    avgPerDay: 0,
  },
  activities: [],
  professional: {
    joinDate: "",
    experience: "",
    performance: "",
    salary: "",
  },
};


function getCurrentUserId() {
  try {
    const raw = localStorage.getItem("currentUser");
    if (!raw) return null;

    const user = JSON.parse(raw);
    return user?.id || user?.user_id || null;
  } catch (e) {
    console.error("Invalid user in localStorage", e);
    return null;
  }
}
export default function CashierProfile() {
  const USER_ID = getCurrentUserId();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [editing, setEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState({ old: "", new: "", confirm: "" });
  const [isManager] = useState(profile.role === "Manager");
  const printRef = useRef();

  const onPickAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarFile(file);

    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };


  useEffect(() => {
    if (!USER_ID) {
      console.warn("⚠️ No USER_ID found in localStorage");
      return;
    }

    const fetchCashierData = async () => {
      try {
        console.log("🚀 Loading cashier dashboard for user:", USER_ID);

        // 🔹 Parallel API calls
        const [
          profileRes,

          activitiesRes
        ] = await Promise.all([
          cashierProfileService.getCashierProfile(USER_ID),
          // cashierProfileService.getCashierStats(USER_ID),
          cashierProfileService.getActivitySummary24h(USER_ID),
        ]);

        console.log("🧾 Profile:", profileRes);
        console.log("🕒 Activities:", activitiesRes);

        const { personal_info, professional_info } = profileRes;

        const mappedProfile = {
          name: personal_info.full_name,
          email: personal_info.email,
          phone: personal_info.phone,
          branch: personal_info.branch || "N/A",
          address: personal_info.address || "N/A",
          role: "Cashier",
          tier: professional_info.tier_level,
          employeeId: professional_info.employee_id,
          qrLoginId: personal_info.qr_code,
          avatarUrl: personal_info.avatar_url || "",
          activities: (activitiesRes?.activities || []).map((a, i) => ({
            id: a.transaction_id || i,
            type: a.type || "stamp",
            customer: a.customer_name || "User",
            reward: a.reward_name || "",
            stamps: a.stamps || 0,
            program: a.program_name || "",
            branch: a.branch_name || "—",
            time: a.time || "",
          })),
          professional: {
            joinDate: professional_info.joined_on,
            experience: professional_info.experience,
            performance: professional_info.performance,
            salary: `₹${professional_info.salary}`,
          },
        };

        console.log("✅ Final Dashboard State:", mappedProfile);

        setProfile((prev) => ({
          ...mappedProfile,
          stats: prev.stats,
        }));

      } catch (error) {
        console.error("❌ Cashier dashboard load failed:", error);
      }
    };

    fetchCashierData();
  }, [USER_ID]);

  const fetchCashierInsights = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(
        localStorage.getItem("currentUser")
      );

      const business_id = user?.business_id;
      const currentCashierId =
        user?.id || user?.user_id;

      const res =
        await CashierManageService.getCashiersByBusiness(
          business_id
        );

      console.log("🎯 Final Cashiers Data:", res);

      // ✅ Find only current cashier
      const currentCashier =
        res.cashiers.find(
          (c) => c.id === currentCashierId
        );

      if (!currentCashier) {
        console.warn("Cashier not found");
        return;
      }

      // ✅ Set profile insights
      setProfile((prev) => ({
        ...prev,
        stats: {
          totalScans:
            currentCashier.total_stamps || 0,

          redemptions:
            currentCashier.stamps_today || 0,

          customersServed:
            currentCashier.customers_count || 0,

          avgPerDay:
            currentCashier.customers_count > 0
              ? (
                currentCashier.total_stamps /
                currentCashier.customers_count
              ).toFixed(1)
              : 0,
        },
      }));

    } catch (err) {

      console.error(
        "❌ Failed to load cashier insights:",
        err
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCashierInsights();
  }, []);

  useEffect(() => {
    if (!USER_ID) return;

    const fetchNewProfile = async () => {
      try {

        console.log(
          "📡 Fetching NEW cashier profile:",
          USER_ID
        );

        /* ============================
           NEW PROFILE API
           GET /api/v1/profile
        ============================ */
        const profileRes =
          await cashierProfileService.getCashierProfileNew(
            USER_ID
          );

        console.log("👤 NEW Profile:", profileRes);

        const profileData =
          profileRes?.profile || {};

        setProfile((prev) => ({
          ...prev,

          // ✅ Personal info from NEW API
          name:
            profileData.full_name || prev.name,

          email:
            profileData.email || prev.email,

          phone:
            profileData.phone_number || prev.phone,

          branch:
            profileData.branch_name || prev.branch,

          address:
            profileData.address || prev.address,

          tier:
            profileData.tier_level || prev.tier,

          employeeId:
            profileData.employee_id ||
            prev.employeeId,

          qrLoginId:
            profileData.qr_login_id ||
            profileData.qr_code ||
            prev.qrLoginId,

          avatarUrl:
            profileData.avatar_url ||
            prev.avatarUrl,

          professional: {
            ...prev.professional,

            joinDate:
              profileData.join_date ||
              prev.professional.joinDate,

            experience:
              profileData.experience ||
              prev.professional.experience,

            performance:
              profileData.performance ||
              prev.professional.performance,

            salary:
              profileData.salary
                ? `₹${profileData.salary}`
                : prev.professional.salary,
          },
        }));

        // ✅ Avatar preview
        if (profileData.avatar_url) {
          setAvatarPreview(
            profileData.avatar_url
          );
        }

      } catch (error) {

        console.error(
          "❌ Error fetching NEW cashier profile:",
          error
        );
      }
    };

    fetchNewProfile();

  }, [USER_ID]);

  const handleSaveProfile = async () => {
    try {

      const payload = {
        full_name: profile.name,
        email: profile.email,
      };

      const response =
        await cashierProfileService.updateCashierPersonalInfo(
          USER_ID,
          payload,
          avatarFile
        );

      console.log(
        "✅ Cashier profile updated:",
        response
      );

      alert(
        response?.message ||
        "Profile updated successfully"
      );

      // ✅ Instant UI update
      setProfile((prev) => ({
        ...prev,
        name: profile.name,
        email: profile.email,
        avatarUrl: avatarFile
          ? URL.createObjectURL(avatarFile)
          : prev.avatarUrl,
      }));

      if (avatarFile) {
        setAvatarPreview(
          URL.createObjectURL(avatarFile)
        );
      }

      setEditing(false);

    } catch (error) {

      console.error(
        "❌ Update failed:",
        error
      );

      alert(
        error?.response?.message ||
        "Profile update failed"
      );
    }
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    const htmlContent = `
      <html>
      <head>
        <title>Cashier Profile Summary</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .card { border: 2px solid #EC3186; border-radius: 20px; padding: 24px; width: 320px; text-align: center; margin: 0 auto; }
          h2 { color: #EC3186; margin-bottom: 8px; }
          p { margin: 4px 0; color: #333; }
          .qr { margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="card">
          <h2>${profile.name}</h2>
          <p><strong>Role:</strong> ${profile.role}</p>
          <p><strong>Branch:</strong> ${profile.branch}</p>
          <p><strong>Email:</strong> ${profile.email}</p>
          <p><strong>Phone:</strong> ${profile.phone}</p>
          <div class="qr">
            <img src="${document.getElementById("cashier-qr").toDataURL()}" alt="QR Code"/>
          </div>
          <p style="margin-top:15px;font-size:13px;color:#777;">Scan to log in directly as this cashier</p>
        </div>
      </body>
      </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handlePasswordChange = () => {
    if (!password.old || !password.new || !password.confirm) {
      alert("Please fill all password fields.");
      return;
    }
    if (password.new !== password.confirm) {
      alert("New passwords do not match!");
      return;
    }
    alert("Password updated successfully (mock)");
    setPassword({ old: "", new: "", confirm: "" });
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 md:px-10 lg:px-16 py-6 md:py-10 text-[#093A66]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-4">
          <div className="flex flex-col">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Cashier Profile</h1>
            <p className="text-sm sm:text-base text-gray-600">Manage your profile, insights, and security settings.</p>
          </div>

          <div className="self-end md:self-auto md:ml-auto">
            <button
              onClick={handlePrint}
              className="
                flex
                items-center
                gap-2
                px-6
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
              <Printer size={20} />
              Print Summary
            </button>
          </div>
        </div>

        {/* Profile Overview */}
        <div className="bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[1px]
            rounded-3xl
            shadow-2xl ">
          <div
            className="
            bg-white/95
            backdrop-blur-xl
            rounded-3xl
            p-8
            "
          >
            <div className="flex flex-col md:flex-row gap-10">
              {/* Avatar & QR */}
              <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-8 shadow border border-[#EC3186]/10">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden bg-gradient-to-br
            from-pink-500
            to-purple-700
            shadow-xl flex items-center justify-center">
                  {avatarPreview || profile.avatarUrl ? (
                    <img
                      src={avatarPreview || profile.avatarUrl}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="text-white w-10 h-10" />
                  )}
                </div>
                <label className="cursor-pointer text-sm flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  <span>Change Avatar</span>
                  <input type="file" accept="image/*" onChange={onPickAvatar} className="hidden" />
                </label>

                <div className="text-center mt-6">
                  <QRCodeCanvas
                    id="cashier-qr"
                    value={profile.qrLoginId}
                    size={100}
                    bgColor="#ffffff"
                    fgColor="#EC3186"
                    level="M"
                    includeMargin={true}

                  />
                  <p className="text-xs text-gray-500 mt-2">Scan to Login ({profile.qrLoginId})</p>
                </div>
              </div>

              {/* Profile Fields */}
              <div className="flex-1 space-y-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">Personal Information</h3>
                  <div className="flex gap-2">
                    {editing && (
                      <NeonGradientButton
                        label="Save"
                        onClick={handleSaveProfile}
                        className="px-6 py-2 text-sm"
                      />
                    )}

                    <NeonGradientButton
                      label={editing ? "Cancel" : "Edit"}
                      onClick={() => setEditing(!editing)}
                      className="px-6 py-2 text-sm"
                      icon={editing ? null : <User size={16} />}
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <ProfileField label="Full Name" value={profile.name} editable={editing} onChange={(v) => setProfile({ ...profile, name: v })} />
                  <ProfileField label="Email" value={profile.email} editable={editing} onChange={(v) => setProfile({ ...profile, email: v })} />
                  <ProfileField label="Phone" value={profile.phone} editable={editing} onChange={(v) => setProfile({ ...profile, phone: v })} />
                  <ProfileField label="Branch" value={profile.branch} editable={false} />
                  <ProfileField label="Address" value={profile.address} editable={editing} onChange={(v) => setProfile({ ...profile, address: v })} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Insights Section */}
        <ProfileInsights stats={profile.stats} />

        {/* Professional Information */}
        <ProfessionalInfo profile={profile} isManager={isManager} editing={editing} setProfile={setProfile} />

        {/* Password Section */}
        <div className="bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[1px]
            rounded-3xl
            shadow-2xl ">
          <div
            className="
            bg-white/95
            backdrop-blur-xl
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-xl font-bold mb-4">Change Password</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"> {["old", "new", "confirm"].map((key, i) => (<div key={key}>
              <label className="text-sm text-gray-600 mb-1 block capitalize">
                {key === "old" ? "Current Password" : key === "new" ? "New Password" : "Confirm Password"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password[key]}
                  onChange={(e) => setPassword({ ...password, [key]: e.target.value })}
                  className="w-full p-2 rounded-md border border-gray-300" />
                {i === 2 && (<button type="button"
                  className="absolute right-3 top-2 text-gray-500"
                  onClick={() => setShowPassword(!showPassword)} >
                  {showPassword ?
                    <EyeOff size={18} /> : <Eye size={18} />}
                </button>)} </div> </div>))}
            </div>
            <div
              className="mt-4 flex justify-end self-end md:self-auto md:ml-auto">
              <NeonGradientButton
                label="Update Password"
                customColors={{ from: "#ff7cb7ff", via: "#EC3186", to: "#ff7cb7ff", shadow: "#EC3186", }}
                onClick={handlePasswordChange}
                className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg whitespace-nowrap" />
            </div>
          </div>
        </div>
        {/* Activity Log */}
        <ActivityTimeline activities={profile.activities} />

        {/* Logout */}
        <div className="flex justify-end mt-6">
          <button onClick={() => alert("Logout (mock)")}
            className="
            flex
            items-center
            gap-2
            px-6
            py-3
            rounded-2xl
            border
            border-red-200
            bg-red-50
            text-red-600
            font-semibold
            hover:bg-red-100
            transition
            "
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function ProfileField({ label, value, editable, onChange }) {
  return (
    <div>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      {editable ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 rounded-md border border-gray-300"
        />
      ) : (
        <div className="p-2 bg-gray-50 rounded-md border text-gray-800">{value}</div>
      )}
    </div>
  );
}

function ProfileInsights({
  stats = {
    totalScans: 0,
    redemptions: 0,
    customersServed: 0,
    avgPerDay: 0,
  },
}) {
  const data = [
    { icon: <QrCode />, label: "Total points", value: stats.totalScans },
    { icon: <Gift />, label: "Redemptions", value: stats.redemptions },
    { icon: <User />, label: "Customers Served", value: stats.customersServed },
    { icon: <Clock />, label: "Avg/Day", value: stats.avgPerDay },
  ];

  return (
    <div className="bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              p-[1px]
              rounded-3xl
              shadow-2xl ">
      <div
        className="
              bg-white/95
              backdrop-blur-xl
              rounded-3xl
              p-8
              "
      >
        <h3 className="text-xl font-bold mb-6">Profile Insights</h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {data.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-gradient-to-r
              from-pink-50
              via-purple-50
              to-blue-50
              border
              border-purple-100
              rounded-3xl
              p-5 hover:bg-[#fff6fb] transition">

              <div className="w-14
              h-14
              rounded-2xl
              bg-gradient-to-br
              from-pink-500
              to-purple-700
              text-white flex items-center justify-center rounded-full ">{item.icon}</div>
              <div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">{item.value}</div>
                <div className="text-sm text-gray-600">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfessionalInfo({ profile, isManager, editing, setProfile }) {
  // Prevent crash if professional is missing
  const professional = profile.professional || {
    joinDate: "N/A",
    experience: "N/A",
    performance: "N/A",
    salary: "N/A",
  };

  const fields = [
    { icon: <Shield />, label: "Employee ID", value: profile.employeeId || "N/A" },
    { icon: <Building2 />, label: "Branch", value: profile.branch || "N/A" },
    { icon: <Star />, label: "Tier Level", value: profile.tier || "N/A" },
    { icon: <Clock />, label: "Experience", value: professional.experience },
    { icon: <CheckCircle2 />, label: "Joined On", value: professional.joinDate },
  ];

  return (
    <div className="bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[1px]
            rounded-3xl
            shadow-2xl ">
      <div
        className="
            bg-white/95
            backdrop-blur-xl
            rounded-3xl
            p-8
            "
      >
        <h3 className="text-xl font-bold mb-6">Professional Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {/* Standard fields */}
          {fields.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 bg-gradient-to-r
                          from-pink-50
                          via-purple-50
                          to-blue-50
                          border
                          border-purple-100
                          rounded-3xl
                          p-5 hover:bg-[#fff6fb] transition">

              <div className="w-14
                          h-14
                          rounded-2xl
                          bg-gradient-to-br
                          from-pink-500
                          to-purple-700
                          text-white flex items-center justify-center rounded-full ">
                {f.icon}
              </div>
              <div>
                <div className="text-2xl font-bold">{f.value}</div>
                <div className="text-sm text-gray-600">{f.label}</div>
              </div>
            </div>
          ))}

          {/* Manager-only fields (editable) */}
          {isManager && (
            <>
              {/* Performance Rating */}
              <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-xl border hover:bg-[#fff6fb] transition">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1f7] text-[#EC3186]">
                  <TrendingUp />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600">Performance Rating</div>
                  {editing ? (
                    <input
                      type="text"
                      value={professional.performance}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          professional: { ...professional, performance: e.target.value },
                        })
                      }
                      className="w-full p-2 border rounded-md mt-1"
                    />
                  ) : (
                    <div className="text-2xl font-bold">{professional.performance}</div>
                  )}
                </div>
              </div>

              {/* Salary */}
              <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-xl border hover:bg-[#fff6fb] transition">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1f7] text-[#EC3186]">
                  <DollarSign />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600">Current Salary</div>
                  {editing ? (
                    <input
                      type="text"
                      value={professional.salary}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          professional: { ...professional, salary: e.target.value },
                        })
                      }
                      className="w-full p-2 border rounded-md mt-1"
                    />
                  ) : (
                    <div className="text-2xl font-bold">{professional.salary}</div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ActivityTimeline({ activities }) {
  return (
    <div className="bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-3xl
          shadow-2xl ">
      <div
        className="
          bg-white/95
          backdrop-blur-xl
          rounded-3xl
          p-8
          "
      >
        <h3 className="text-xl font-bold mb-4">
          Recent Activity
        </h3>

        <div className="space-y-4">

          {activities.map((a, i) => {

            let icon = <QrCode size={18} />;
            let message = "";

            if (a.type === "stamp") {
              icon = <QrCode size={18} />;
              message = `Added ${a.stamps} stamp(s)`;
            }

            if (a.type === "redeem") {
              icon = <Gift size={18} />;
              message = `Redeemed reward: ${a.reward}`;
            }

            if (a.type === "card_completed") {
              icon = <Star size={18} />;
              message = "Completed loyalty card";
            }

            return (
              <div
                key={i}
                className="flex items-start gap-3 border-b pb-3"
              >

                <div className="w-10
              h-10
              rounded-2xl
              bg-gradient-to-br
              from-pink-500
              to-purple-700
              text-white flex items-center justify-center rounded-full ">
                  {icon}
                </div>

                <div className="flex-1">

                  <p className="text-gray-800 text-sm font-medium">
                    {message}
                  </p>

                  <p className="text-sm text-gray-600">
                    Customer: {a.customer}
                  </p>

                  <p className="text-sm text-gray-600">
                    Program: {a.program}
                  </p>

                  <p className="text-sm text-gray-500">
                    Branch: {a.branch}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {a.time} • Transaction #{a.id}
                  </p>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}