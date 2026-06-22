import React, { useEffect, useState } from "react";
import {
    User,
    Phone,
    Mail,
    MapPin,
    Clock,
    Activity,
    Gift,
    Users,
    AlertTriangle,
    Edit,
    Trash2
} from "lucide-react";
import cashierProfileService from "../../services/cashireService/cashierProfileService";
import { useToast } from "../../components/Toast/toastContext";

import { useParams } from "react-router-dom";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    LineChart,
    Line
} from "recharts";

const CashierDetails = () => {

    const { id } = useParams();
    const { showToast } = useToast();
    const [cashier, setCashier] = useState({
        name: "",
        email: "",
        phone: "",
        branch: "",
        status: "",
        joinDate: "",
        lastActive: "",
        avatar: "",
    });

    const [metrics, setMetrics] = useState({});
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    const [stampsTrend, setStampTrend] = useState([]);
    const [redeemsTrend, setRedeemTrend] = useState([]);
    const [shifts, setShifts] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [fraud, setFraud] = useState(null);


    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [showResetModal, setShowResetModal] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [resetting, setResetting] = useState(false);

    const [showEditModal, setShowEditModal] = useState(false);

    const [editForm, setEditForm] = useState({
        full_name: "",
        email: "",
    });

    const [avatarFile, setAvatarFile] = useState(null);

    const [updatingProfile, setUpdatingProfile] = useState(false);


    useEffect(() => {
        const fetchCashierDetails = async () => {
            try {
                setLoading(true);

                const [
                    profileRes,
                    metricsRes,
                    detailsRes,
                    fraudRes,
                    shiftRes,
                    reviewsRes,
                    stampTrendRes,
                    redeemTrendRes,
                    activityRes
                ] = await Promise.all([
                    cashierProfileService.getCashierProfileNew(id),
                    cashierProfileService.getCashierMetrics(id),
                    cashierProfileService.getCashierDetails(id),
                    cashierProfileService.getFraudAlert(id),
                    cashierProfileService.getShiftDetails(id),
                    cashierProfileService.getCashierReviews(id),
                    cashierProfileService.getStampTrend(id),
                    cashierProfileService.getRedeemTrend(id),
                    cashierProfileService.getActivitySummary24h(id),
                ]);

                console.log("👤 Profile:", profileRes);
                console.log("📊 Metrics:", metricsRes);
                console.log("🏢 Details:", detailsRes);
                console.log("⚠ Fraud:", fraudRes);

                /* ============================
                   PROFILE
                ============================ */
                const profile = profileRes?.profile || {};

                setCashier({
                    id,
                    name: profile.full_name || "",
                    email: profile.email || "",
                    phone: profile.phone_number || "",
                    branch: profile.branch_name || detailsRes?.address || "",
                    status: profile.active ? "Active" : "Inactive",
                    joinDate: profile.join_date || "",
                    lastActive: profile.last_active
                        ? new Date(profile.last_active).toLocaleString()
                        : "—",
                    avatar: profile.avatar_url || "https://i.pravatar.cc/150?img=12"
                });
                /* ============================
                   METRICS
                ============================ */
                setMetrics({
                    stampsToday: metricsRes?.stamps_today || 0,
                    cardsCompleted: metricsRes?.cards_completed || 0,
                    redeemsToday: metricsRes?.redeems_today || 0,
                    customers: metricsRes?.customers_served || 0,
                });

                /* ============================
                   ACTIVITY
                ============================ */
                setActivities(
                    (activityRes?.activities || []).map((a, i) => ({
                        id: a.transaction_id || i,
                        type: a.type || "stamp",
                        customer: a.customer_name || "User",
                        reward: a.reward_name || "",
                        stamps: a.stamps || 0,
                        program: a.program_name || "",
                        branch: a.branch_name || "—",
                        time: a.time || "",
                    }))
                );

                /* ============================
                   CHARTS
                ============================ */
                setStampTrend(stampTrendRes?.stamp_trend || []);
                console.log("Stamp Trend:", stampTrendRes);
                setRedeemTrend(redeemTrendRes?.redeem_trend || []);

                /* ============================
                   SHIFT + REVIEWS + FRAUD
                ============================ */
                if (shiftRes) {
                    const formattedShift = [
                        {
                            date: new Date(shiftRes.login_time).toLocaleDateString(),
                            login: new Date(shiftRes.login_time).toLocaleTimeString(),
                            logout: shiftRes.logout_time
                                ? new Date(shiftRes.logout_time).toLocaleTimeString()
                                : "Active",
                            hours: shiftRes.active_shift
                                ? "Currently Active"
                                : `${shiftRes.worked_hours} hrs`,
                        },
                    ];

                    setShifts(formattedShift);
                }
                setReviews(reviewsRes?.reviews || []);
                setFraud(fraudRes || null);

            } catch (err) {
                console.error("❌ Failed to load cashier details:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCashierDetails();
    }, [id]);

    const handleDeleteCashier = async () => {
        try {
            setDeleting(true);

            await cashierProfileService.deleteCashier(id);

            showToast("Cashier deleted successfully", "success");

            // redirect after delete
            window.location.href = "/cashiers";

        } catch (error) {
            console.error("❌ Delete failed:", error);
            showToast("Failed to delete cashier", "error");
        } finally {
            setDeleting(false);
            setShowDeleteModal(false);
        }
    };

    const [updatingStatus, setUpdatingStatus] = useState(false);

    const handleToggleCashierStatus = async () => {
        try {
            setUpdatingStatus(true);

            if (cashier.status === "Active") {
                // 👉 Deactivate
                await cashierProfileService.deactivateCashier(id);
                showToast("Cashier deactivated successfully", "success");

                setCashier((prev) => ({
                    ...prev,
                    status: "Inactive"
                }));

            } else {
                // 👉 Activate
                await cashierProfileService.activateCashier(id);
                showToast("Cashier activated successfully", "success");

                setCashier((prev) => ({
                    ...prev,
                    status: "Active"
                }));
            }

        } catch (error) {
            console.error("❌ Status update failed:", error);
            showToast("Failed to update cashier status", "error");
        } finally {
            setUpdatingStatus(false);
        }
    };

    const handleResetPassword = async () => {
        try {
            if (!newPassword) {
                showToast("Please enter a password", "error");
                return;
            }

            setResetting(true);

            const res = await cashierProfileService.resetCashierPassword(id, newPassword);

            // ✅ USE BACKEND MESSAGE
            showToast(res?.message || "Password updated successfully", "success");

            setShowResetModal(false);
            setNewPassword("");

        } catch (error) {
            console.error("❌ Reset failed:", error);

            showToast(
                error?.response?.message || "Failed to reset password",
                "error"
            );

        } finally {
            setResetting(false);
        }
    };

    const handleEditProfile = async () => {
        try {

            setUpdatingProfile(true);

            const payload = {
                full_name: editForm.full_name,
                email: editForm.email,
            };

            const response =
                await cashierProfileService.updateCashierPersonalInfo(
                    id,
                    payload,
                    avatarFile
                );

            console.log("✅ Profile Updated:", response);

            showToast(
                response?.message || "Profile updated successfully",
                "success"
            );

            // ✅ Update UI instantly
            setCashier((prev) => ({
                ...prev,
                name: editForm.full_name,
                email: editForm.email,
                avatar: avatarFile
                    ? URL.createObjectURL(avatarFile)
                    : prev.avatar,
            }));

            setShowEditModal(false);

        } catch (error) {

            console.error("❌ Profile update failed:", error);

            showToast(
                error?.response?.message ||
                "Failed to update profile",
                "error"
            );

        } finally {
            setUpdatingProfile(false);
        }
    };

    // ✅ Get latest activity time
    const latestActivityTime =
        activities.length > 0
            ? activities[0]?.time || "—"
            : "—";

    console.log("🕒 Latest Activity:", latestActivityTime);

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (!cashier) return <p className="text-center mt-10">No Data Found</p>;

    return (
        <div className="p-6 space-y-8  mt-8  min-h-screen mx-8 md:pt-20 ">

            {/* HEADER */}

            <div className="flex justify-between items-center pt-6">

                <div className="flex items-center gap-4">

                    <img
                        src={cashier?.avatar}
                        alt={cashier.name}
                        className="
  w-24
  h-24
  rounded-full
  object-cover
  border-1
  border-transparent
  bg-gradient-to-r
  from-pink-500
  via-purple-700
  to-blue-600
  p-1
"
                    />

                    <div>
                        <h1 className="text-5xl font-bold text-[#1e1b4b]">
                            {cashier.name}
                        </h1>

                        <p className="text-gray-600 text-lg mt-1">
                            Cashier ID #{cashier.id}
                        </p>
                    </div>

                </div>

                <div className="flex gap-3">

                    <button
                        onClick={() => {

                            setEditForm({
                                full_name: cashier.name || "",
                                email: cashier.email || "",
                            });

                            setShowEditModal(true);
                        }}
                        className="
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
text-white
px-5
py-3
rounded-2xl
shadow-xl
hover:scale-105
transition-all
duration-300
flex
items-center
gap-2
"
                    >
                        <Edit size={16} />
                        Edit
                    </button>

                    <button
                        onClick={handleToggleCashierStatus}
                        disabled={updatingStatus}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white ${cashier.status === "Active"
                            ? "bg-yellow-500"
                            : "bg-green-600"
                            }`}
                    >
                        {updatingStatus
                            ? "Updating..."
                            : cashier.status === "Active"
                                ? "Disable Cashier"
                                : "Activate Cashier"}
                    </button>

                </div>

            </div>

            {/* PROFILE */}

            <div className="grid md:grid-cols-3 gap-4 text-black">

                <ProfileCard icon={Mail} label="Email" value={cashier.email} />
                <ProfileCard icon={Phone} label="Phone" value={cashier.phone} />
                <ProfileCard icon={MapPin} label="Branch" value={cashier.branch} />
                <ProfileCard icon={User} label="Status" value={cashier.status} />
                <ProfileCard
                    icon={Clock}
                    label="Last Active"
                    value={cashier.lastActive}
                />
                <ProfileCard icon={Clock} label="Join Date" value={cashier.joinDate} />

            </div>


            {/* METRICS */}

            <div className="grid md:grid-cols-4 gap-4">

                <MetricCard title="Stamps Today" value={metrics.stampsToday} icon={Gift} />
                <MetricCard title="Cards Completed" value={metrics.cardsCompleted} icon={Activity} />
                <MetricCard title="Redeems Today" value={metrics.redeemsToday} icon={Gift} />
                <MetricCard title="Customers Served" value={metrics.customers} icon={Users} />

            </div>

            {/* CHARTS */}

            <div className="grid md:grid-cols-2 gap-6">

                <ChartCard title="Stamp Issuing Trend">

                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={stampsTrend}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="stamps" fill="#EC3186" />
                        </BarChart>
                    </ResponsiveContainer>

                </ChartCard>

                <ChartCard title="Redeem Trend">

                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={redeemsTrend}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Line dataKey="redeems" stroke="#EC3186" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>

                </ChartCard>

            </div>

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
      overflow-x-auto
    "
                >
                    <h3 className="text-xl font-semibold text-pink-600 px-4 mb-4">
                        Cashier Shift Tracking
                    </h3>
                    <table className="w-full text-md">
                        <thead className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 text-black align-left">
                            <tr>
                                <th className="py-2 ">Date</th>
                                <th className="">Login</th>
                                <th className="">Logout</th>
                                <th className="">Worked Hours</th>
                            </tr>
                        </thead>

                        <tbody>

                            {shifts.map((shift, i) => (
                               <tr key={cashier.id} className="text-center border-t text-gray-600">

                                    <td className="py-2">{shift.date}</td>
                                    <td>{shift.login}</td>
                                    <td>{shift.logout}</td>
                                    <td className="font-medium">{shift.hours}</td>

                                </tr>
                            ))}

                        </tbody>

                    </table>
                </div>
            </div>

            {/* ACTIVITY */}

            <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
">
                <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">

                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Cashier Activity Timeline
                    </h3>

                    <div className="
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-4
">

                        {activities.map((a, i) => {

                            let icon = "🎯";
                            let message = "";

                            if (a.type === "stamp") {
                                icon = "⭐";
                                message = `Added ${a.stamps} stamp(s)`;
                            }

                            if (a.type === "redeem") {
                                icon = "🎁";
                                message = `Redeemed reward: ${a.reward}`;
                            }

                            if (a.type === "card_completed") {
                                icon = "🏆";
                                message = `Completed loyalty card`;
                            }

                            return (

                                <div key={i} className="flex gap-4 border-b pb-3">

                                    <div className="text-xl">{icon}</div>

                                    <div className="flex-1">

                                        <div className="font-medium text-gray-800">
                                            {message}
                                        </div>

                                        <div className="text-sm text-gray-600">
                                            Customer: {a.customer}
                                        </div>

                                        <div className="text-sm text-gray-600">
                                            Program: {a.program}
                                        </div>

                                        <div className="text-sm text-gray-500">
                                            Branch: {a.branch}
                                        </div>

                                        <div className="text-xs text-gray-400 mt-1">
                                            {a.time} • Transaction #{a.id}
                                        </div>

                                    </div>

                                </div>

                            )

                        })}

                    </div>
                </div>
            </div>


            <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
">
                <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">


                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Cashier Rating
                    </h3>

                    <div className="flex items-center gap-4">

                        <div className="text-4xl font-bold text-yellow-500">
                            4.8
                        </div>

                        <div className="text-gray-500">
                            Based on 32 reviews
                        </div>

                    </div>


                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Customer Reviews
                    </h3>

                    <div
                        className="
bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-4
"
                    >

                        {reviews.map((review, i) => (

                            <div key={i} className="border-b pb-3">

                                <div className="flex justify-between">

                                    <span className="font-medium">{review.name}</span>

                                    <span className="text-yellow-500">
                                        {"⭐".repeat(review.rating)}
                                    </span>

                                </div>

                                <p className="text-gray-600 text-sm mt-1">
                                    {review.comment}
                                </p>

                                <p className="text-xs text-gray-400 mt-1">
                                    {review.date}
                                </p>

                            </div>

                        ))}

                    </div>
                </div>
            </div>
            {/* FRAUD */}

            <div className="
bg-gradient-to-r
from-red-50
via-pink-50
to-purple-50
border
border-red-200
rounded-3xl
p-5
shadow-lg
">


                {fraud?.fraud_alert && (
                    <p className="text-red-600 font-medium">
                        ⚠ Suspicious Activity Detected
                    </p>
                )}


            </div>

           <div className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
">
  <div className="
  bg-white/95
  backdrop-blur-xl
  rounded-3xl
  p-6
  ">

                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Cashier Actions
                </h3>

                <div className="flex flex-wrap gap-4">

                    <button
                        onClick={() => {

                            setEditForm({
                                full_name: cashier.name || "",
                                email: cashier.email || "",
                            });

                            setShowEditModal(true);
                        }}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        <Edit size={16} />
                        Edit Cashier
                    </button>

                    <button
                        onClick={handleToggleCashierStatus}
                        disabled={updatingStatus}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white ${cashier.status === "Active"
                            ? "bg-yellow-500"
                            : "bg-green-600"
                            }`}
                    >
                        {updatingStatus
                            ? "Updating..."
                            : cashier.status === "Active"
                                ? "Disable Cashier"
                                : "Activate Cashier"}
                    </button>

                    <button
                        onClick={() => setShowResetModal(true)}
                        className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
                    >
                        Reset Password
                    </button>
                    {/* 
                    <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg">
                        Transfer Branch
                    </button> */}

                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                        <Trash2 size={16} />
                        Delete Cashier
                    </button>

                </div>
</div>
            </div>
            {showEditModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl">

                        <h2 className="text-2xl font-semibold text-blue-600 mb-4">
                            Edit Cashier Profile
                        </h2>

                        <div className="space-y-4">

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={editForm.full_name}
                                onChange={(e) =>
                                    setEditForm((prev) => ({
                                        ...prev,
                                        full_name: e.target.value,
                                    }))
                                }
                                className="w-full border rounded-lg px-3 py-2 text-black"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                value={editForm.email}
                                onChange={(e) =>
                                    setEditForm((prev) => ({
                                        ...prev,
                                        email: e.target.value,
                                    }))
                                }
                                className="w-full border rounded-lg px-3 py-2 text-black"
                            />

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setAvatarFile(e.target.files[0])
                                }
                                className="w-full border rounded-lg px-3 py-2 text-black"
                            />

                        </div>

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                onClick={() => setShowEditModal(false)}
                                className="px-4 py-2 border rounded-lg text-black"
                                disabled={updatingProfile}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleEditProfile}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                                disabled={updatingProfile}
                            >
                                {updatingProfile
                                    ? "Updating..."
                                    : "Update"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl">

                        <h2 className="text-xl font-semibold mb-3 text-red-600">
                            Delete Cashier
                        </h2>

                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-black">
                                {cashier.name || "this cashier"}
                            </span>?
                            <br />
                            This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">

                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-4 py-2 rounded-lg border text-black"
                                disabled={deleting}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDeleteCashier}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white"
                                disabled={deleting}
                            >
                                {deleting ? "Deleting..." : "Delete"}
                            </button>

                        </div>
                    </div>
                </div>
            )}


            {showResetModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl">

                        <h2 className="text-xl font-semibold mb-3 text-purple-600">
                            Reset Password
                        </h2>

                        <p className="text-gray-600 mb-4">
                            Set new password for{" "}
                            <span className="font-semibold text-black">
                                {cashier.name || "this cashier"}
                            </span>
                        </p>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 mb-4 text-black"
                        />

                        <div className="flex justify-end gap-3">

                            <button
                                onClick={() => setShowResetModal(false)}
                                className="px-4 py-2 rounded-lg border text-black"
                                disabled={resetting}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleResetPassword}
                                className="px-4 py-2 rounded-lg bg-purple-600 text-white"
                                disabled={resetting}
                            >
                                {resetting ? "Resetting..." : "Reset"}
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

/* ----------------------------- */

const ProfileCard = ({ icon: Icon, label, value }) => (
    <div
        className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-3xl
    shadow-xl
    "
    >
        <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl flex gap-4 items-center">

            <div className="
      bg-gradient-to-br
      from-pink-500
      to-purple-700
      p-3
      rounded-2xl">
                <Icon className="text-white" />
            </div>

            <div>
                <p className="text-gray-500 text-sm">{label}</p>
                <p className="font-bold text-[#1e1b4b]">{value}</p>
            </div>

        </div>
    </div>
);
/* ----------------------------- */

const MetricCard = ({ title, value, icon: Icon }) => (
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
        <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl">

            <div className="flex justify-between items-center">

                <span className="text-[#1e1b4b] text-lg font-bold">
                    {title}
                </span>

                <div className="
        bg-gradient-to-br
        from-pink-500
        to-purple-700
        p-3
        rounded-2xl">
                    <Icon className="text-white" />
                </div>

            </div>

            <h3 className="text-4xl font-bold text-[#1e1b4b] mt-4">
                {value}
            </h3>

        </div>
    </div>
);

/* ----------------------------- */

const ChartCard = ({ title, children }) => (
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
        <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-5">
                {title}
            </h3>

            <div
                className="
        h-64
        bg-gradient-to-br
        from-pink-50
        via-purple-50
        to-blue-50
        border
        border-purple-100
        rounded-2xl
        p-3
        "
            >
                {children}
            </div>

        </div>
    </div>
);

export default CashierDetails;