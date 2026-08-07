// src/pages/MerchantDashboard.jsx
import React, { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  Settings,
  BarChart3,
  Edit,
  Shuffle,
  Grid,
  Sliders,
  Bell,
  Move,
  Tag,
  Star,
  Upload,
  Gift,
  Pencil,
  ArrowRight,
  ChevronRight,
  ChevronsRight,
  QrCode,
  Settings2,
} from "lucide-react";
import Topbar from "./layout/Topbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { useNavigate } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import MerchantDashboardService from "../services/merchantService/merchantDashboardService";
import notificationService from "../services/merchantNotificationService";
import { BsUiChecks } from "react-icons/bs";
import FeedbackService from "../services/feedbackService";

const memberData = [
  { name: "Jan", value: 200 },
  { name: "Feb", value: 500 },
  { name: "Mar", value: 700 },
  { name: "Apr", value: 800 },
  { name: "May", value: 1100 },
  { name: "Jun", value: 800 },
  { name: "July", value: 1234 },
  { name: "Aug", value: 1500 },
];


const cardData = [
  { name: "Coffee", value: 70 },
  { name: "Others", value: 30 },
];
const COLORS = ["#EC3186", "#2A2220"];

const Dashboard = () => {
  const navigate = useNavigate();



  // ==========================
  // API STATES
  // ==========================
  const [dashboard, setDashboard] = useState(null);
  const [members, setMembers] = useState([]);
  const [loyaltyCards, setLoyaltyCards] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [redemptions, setRedemptions] = useState([]);
  // const [notifications, setNotifications] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [programSettings, setProgramSettings] = useState(null);
  const [branding, setBranding] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [avgRating, setAvgRating] = useState(0);
  const [totalFeedbacks, setTotalFeedbacks] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [brandingId, setBrandingId] = useState(null);
  const [brandingColor, setBrandingColor] = useState("#FF5733");
  const [brandingLogo, setBrandingLogo] = useState(null);
  const [previewLogo, setPreviewLogo] = useState("");
  const [totalNotifications, setTotalNotifications] = useState(0);


  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userData = JSON.parse(localStorage.getItem("currentUser"));

  if (!userData || !userData.id || !userData.business_id) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        User or Business not found. Please login again.
      </div>
    );
  }

  const userId = userData.id;
  const businessId = userData.business_id; // 👈 ADD THIS

  useEffect(() => {
    const loadMerchantDashboard = async () => {
      try {
        setLoading(true);

        // ✅ GET USER FROM LOCALSTORAGE
        const userData = JSON.parse(localStorage.getItem("currentUser"));

        console.log("🔍 Dashboard - currentUser:", userData);

        if (!userData || !userData.id) {
          console.error("❌ No user ID found in localStorage");
          setError("User not found. Please login again.");
          return;
        }

        const userId = userData.id;

        console.log("✅ Dashboard - userId:", userId);


        const dashboardRes = await MerchantDashboardService.getDashboard(userId);
        console.log("dashboard", dashboardRes);

        const membersRes = await MerchantDashboardService.getMembers(businessId);
        console.log("members", membersRes);

        const loyaltyCardsRes = await MerchantDashboardService.getLoyaltyCards(businessId);
        console.log("loyalty", loyaltyCardsRes);

        const rewardsRes = await MerchantDashboardService.getRewards(businessId);
        console.log("rewards", rewardsRes);

        const redemptionsRes = await MerchantDashboardService.getRedemptions();
        console.log("redemptions", redemptionsRes);

        const notificationsRes = await MerchantDashboardService.getNotifications();
        console.log("notifications", notificationsRes);

        const analyticsRes = await MerchantDashboardService.getAnalytics();
        console.log("analytics", analyticsRes);

        const programSettingsRes = await MerchantDashboardService.getProgramSettings();
        console.log("programSettings", programSettingsRes);

        const qrCodeRes = await MerchantDashboardService.getQrCode(businessId);
        console.log("qrCode", qrCodeRes);

        // const [
        //   dashboardRes,
        //   membersRes,
        //   loyaltyCardsRes,
        //   rewardsRes,
        //   redemptionsRes,
        //   notificationsRes,
        //   analyticsRes,
        //   programSettingsRes,
        //   qrCodeRes,
        // ] = await Promise.all([
        //   MerchantDashboardService.getDashboard(userId),
        //   MerchantDashboardService.getMembers(businessId),        // ✅ updated
        //   MerchantDashboardService.getLoyaltyCards(businessId),   // ✅ updated
        //   MerchantDashboardService.getRewards(businessId),
        //   MerchantDashboardService.getRedemptions(),
        //   MerchantDashboardService.getNotifications(),
        //   MerchantDashboardService.getAnalytics(),
        //   MerchantDashboardService.getProgramSettings(),

        //   MerchantDashboardService.getQrCode(),
        // ]);


        setDashboard(dashboardRes);
        setMembers(membersRes);
        setLoyaltyCards(loyaltyCardsRes);
        setRewards(rewardsRes);
        setRedemptions(redemptionsRes);
        setNotifications(notificationsRes);
        setAnalytics(analyticsRes);
        setProgramSettings(programSettingsRes);
        setQrCode(qrCodeRes);

        let brandingRes = null;

        try {
          brandingRes = await MerchantDashboardService.getBranding();
        } catch (err) {
          console.log("Branding not found.");
          brandingRes = null;
        }

        if (brandingRes) {
          const data = brandingRes.data || brandingRes;

          setBranding(data);
          setBrandingId(data.id);

          setBrandingColor(data.color || "#FF5733");
          setPreviewLogo(data.logo_url || data.logo || "");
        } else {
          setBranding(null);
          setBrandingId(null);
          setBrandingColor("#FF5733");
          setPreviewLogo("");
        }
      } catch (err) {
        console.error("❌ Merchant Dashboard Load Failed");
        console.error(err);
        console.error(err.response);
        console.error(err.message);

        setError(err.message || "Failed to load merchant dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadMerchantDashboard();
  }, []);


  const handleCreateBranding = async () => {
    try {
      const formData = new FormData();

      formData.append("branding[color]", brandingColor);

      if (brandingLogo) {
        formData.append("branding[logo]", brandingLogo);
      }

      await MerchantDashboardService.createBranding(formData);

      await refreshBranding();

      alert("Branding Created");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateBranding = async () => {
    try {
      const formData = new FormData();

      formData.append("branding[color]", brandingColor);

      if (brandingLogo) {
        formData.append("branding[logo]", brandingLogo);
      }

      await MerchantDashboardService.updateBranding(formData);

      await refreshBranding();

      alert("Branding Updated");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBranding = async () => {
    try {
      await MerchantDashboardService.deleteBranding();

      await refreshBranding();

      alert("Branding Deleted");
    } catch (err) {
      console.error(err);
    }
  };

  const refreshBranding = async () => {
    try {
      const brandingRes = await MerchantDashboardService.getBranding();

      if (brandingRes) {
        const data = brandingRes.data || brandingRes;

        setBranding(data);
        setBrandingId(data.id);
        setBrandingColor(data.color || "#FF5733");
        setPreviewLogo(data.logo_url || data.logo || "");
      } else {
        setBranding(null);
        setBrandingId(null);
        setBrandingColor("#FF5733");
        setPreviewLogo("");
      }
    } catch (err) {
      console.log("Branding not found.");

      setBranding(null);
      setBrandingId(null);
      setBrandingColor("#FF5733");
      setPreviewLogo("");
    }
  };

  useEffect(() => {
    const loadFeedbacks = async () => {
      try {
        const res = await FeedbackService.getBusinessFeedbacks(businessId);

        console.log("⭐ Feedback API:", res);

        if (res?.success) {
          setFeedbacks(res.feedbacks || []);
          setAvgRating(res.average_rating || 0);
          setTotalFeedbacks(res.total_feedbacks || 0);
        }
      } catch (err) {
        console.error("❌ Failed to load feedbacks:", err);
      }
    };

    if (businessId) {
      loadFeedbacks();
    }
  }, [businessId]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const userData = JSON.parse(localStorage.getItem("currentUser"));
        const businessId = userData?.business_id;

        if (!businessId) return;

        const res = await notificationService.getAllNotifications(businessId);
        const data = res?.data || res;

        setNotifications(data?.notifications || []);
        setTotalNotifications(data?.total_notifications || 0);

      } catch (err) {
        console.error("❌ Notification error:", err);
      }
    };

    fetchNotifications();
  }, []);


  const memberGrowthData = analytics?.members_growth
    ? Object.entries(analytics.members_growth).map(([key, value]) => ({
      name: key,
      value,
    }))
    : [];

  const redemptionChartData = analytics?.redemptions_chart
    ? Object.entries(analytics.redemptions_chart).map(([key, value]) => ({
      name: key,
      value,
    }))
    : [];

  const feedbackChartData = [...feedbacks]
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    .map((item) => ({
      name: new Date(item.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
      value: item.rating,
    }));

  // ✅ NEW CHART DATA FROM DASHBOARD API
  // ✅ Generate full month data (1st → today)
  const generateChartData = (data = {}) => {
    return Object.entries(data)
      .sort((a, b) => new Date(a[0]) - new Date(b[0]))
      .map(([date, value]) => ({
        name: new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
        }),
        value,
      }));
  };

  // ✅ APPLY TO BOTH CHARTS
  const joinedUsersChart = generateChartData(
    dashboard?.charts?.joined_users_by_date
  );

  const redeemedUsersChart = generateChartData(
    dashboard?.charts?.redeemed_users_by_date
  );

  const collectionsChartData = dashboard?.charts?.collections_by_date
    ? Object.entries(dashboard.charts.collections_by_date)
      .sort((a, b) => new Date(a[0]) - new Date(b[0]))
      .map(([date, value]) => ({
        date: new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
        }),
        value,
      }))
    : [];
  const totalCollections = collectionsChartData.reduce(
    (sum, item) => sum + item.value,
    0
  );
  // ✅ PIE DATA FROM API
  const dynamicCardData = [
    {
      name: "Joined",
      value: dashboard?.joined_users_count || 0,
    },
    {
      name: "Redeemed",
      value: dashboard?.redeemed_users_count || 0,
    },
  ];

  const CustomTooltip = ({ active, payload, label, title }) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-white shadow-xl border border-purple-200 rounded-xl px-4 py-3">
        <p className="text-[#1e1b4b] font-semibold">
          {title}: {payload[0].value}
        </p>

        <p className="text-gray-500 text-sm">
          Date: {label}
        </p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl text-white">
        Loading Merchant Dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-2xl">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f5ff] text-white font-sans pt-24 relative overflow-hidden">

      {/* Deep Purple Glow Backgrounds */}
      <div className="absolute top-[-120px] left-[-100px] w-[420px] h-[420px] bg-purple-700/30 blur-[140px] rounded-full"></div>

      <div className="absolute top-[30%] right-[-120px] w-[350px] h-[350px] bg-fuchsia-600/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] left-[35%] w-[400px] h-[400px] bg-indigo-700/20 blur-[130px] rounded-full"></div>


      {/* Dashboard Content */}
      <main className="px-12 py-6 space-y-8 relative z-10">
        {/* Title */}
        <div className="pt-6 flex items-center justify-between">
          {/* Left side text */}
          <div>
            <h2 className="text-5xl text-black font-bold mb-2">Merchant Dashboard</h2>

            <p className="text-gray-600 text-xl">
              Manage your loyalty program and engage with your customers.
            </p>
          </div>

          <div className="hidden md:block">
            <NeonGradientButton
              label="QR Code"
              onClick={() => navigate("/merchant-dashboard")}
              customColors={{
                from: "#7c3aed", // deep purple
                via: "#EC3186",
                to: "#2563eb", // blue
                shadow: "#7c3aed",
              }}
              icon={<QrCode size={24} />}
              className="py-4 px-6 text-xl shadow-2xl"
            />
          </div>
        </div>


        {/* Summary Analytics */}
        {/* <div className="">
          <h2 className="text-5xl text-gray-600 font-bold mb-2">Summary Analytics</h2>
        </div> */}
        <section className="grid md:grid-cols-3 gap-6">

          {/* Members */}
          <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 
                  p-[1px] rounded-3xl shadow-2xl">

            <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">

              <div className="flex justify-between items-center">
                <span className="text-[#1e1b4b] text-xl font-bold">
                  Members
                </span>

                <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-3 rounded-2xl shadow-lg">
                  <Users className="text-white" />
                </div>
              </div>

              <h3 className="text-3xl text-[#1e1b4b] font-bold mt-4">
                {dashboard?.joined_users_count ?? 0}
              </h3>

              <div className="h-64 mt-4 
                      bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50
                      border border-purple-100
                      rounded-2xl p-3">

                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={joinedUsersChart}>
                    <CartesianGrid
                      stroke="#c4b5fd"
                      strokeDasharray="3 3"
                    />

                    <XAxis dataKey="name" hide />
                    <YAxis hide />

                    <Tooltip
                      content={<CustomTooltip title="Members" />}
                    />

                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#7c3aed" // deep purple
                      strokeWidth={4}
                      dot={false}
                      activeDot={{
                        r: 7,
                        fill: "#ec4899",
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>

              </div>

            </div>
          </div>

          {/* Redemptions */}
          <div className="bg-gradient-to-br from-blue-500 via-purple-700 to-pink-500 
                  p-[1px] rounded-3xl shadow-2xl">

            <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">

              <div className="flex justify-between items-center">
                <span className="text-[#1e1b4b] text-xl font-bold">
                  Redemptions
                </span>

                <div className="bg-gradient-to-br from-blue-500 to-purple-700 p-3 rounded-2xl shadow-lg">
                  <Gift className="text-white" />
                </div>
              </div>

              <h3 className="text-3xl text-[#1e1b4b] font-bold mt-4">
                {dashboard?.total_redemptions_count ?? 0}
              </h3>

              <div className="h-64 mt-4 
                      bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50
                      border border-blue-100
                      rounded-2xl p-3">

                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={redeemedUsersChart}>

                    <CartesianGrid
                      stroke="#c4b5fd"
                      strokeDasharray="3 3"
                    />

                    <XAxis dataKey="name" hide />
                    <YAxis hide />

                    <Tooltip
                      content={<CustomTooltip title="Redemptions" />}
                    />

                    <Bar
                      dataKey="value"
                      fill="#2563eb" // blue
                      radius={[8, 8, 0, 0]}
                    />

                  </BarChart>
                </ResponsiveContainer>

              </div>

            </div>
          </div>

          {/* Top Cards */}
          <div className="bg-gradient-to-br from-purple-700 via-pink-500 to-blue-500 p-[1px] rounded-3xl shadow-2xl">
            <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">

              <div className="flex justify-between items-center">
                <span className="text-[#1e1b4b] text-xl font-bold">
                  Collections
                </span>

                <div className="bg-gradient-to-br from-purple-700 to-pink-500 p-3 rounded-2xl shadow-lg">
                  <BarChart3 className="text-white" />
                </div>
              </div>

              <h3 className="text-3xl text-[#1e1b4b] font-bold mt-4">
                {totalCollections}
              </h3>

              <div className="h-64 mt-4 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border border-purple-100 rounded-2xl p-3">

                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={collectionsChartData}>
                    <defs>
                      <linearGradient id="collectionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.9} />
                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#c4b5fd" strokeDasharray="3 3" />

                    <XAxis dataKey="date" hide />
                    <YAxis hide />


                    <Tooltip
                      content={<CustomTooltip title="Collections" />}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#7c3aed"
                      strokeWidth={3}
                      fill="url(#collectionGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

            </div>
          </div>

        </section>

        {/* Loyalty Card Management + Program Controls */}
        <section className="grid md:grid-cols-[65%_35%] gap-6 pr-4">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">

            {/* Loyalty Card Management */}
            <div>

              <h3 className="text-4xl font-bold mb-8 text-[#1e1b4b]">
                Loyalty Card Management
              </h3>

              <div className="grid grid-cols-3 gap-5">

                {/* Create Programs */}
                <div
                  onClick={() => navigate("/create-program")}
                  className="group relative overflow-hidden rounded-[40px] 
                     bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600
                     p-[1px] cursor-pointer shadow-2xl hover:scale-105 transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl h-full rounded-[40px] 
                          p-10 flex flex-col items-center justify-center">

                    <div className="bg-gradient-to-br from-pink-500 to-purple-700 
                            p-6 rounded-3xl shadow-xl group-hover:rotate-6 transition-all duration-300">
                      <Pencil className="w-16 h-16 text-white" />
                    </div>

                    <span className="text-2xl font-bold text-[#1e1b4b] mt-6">
                      Create Programs
                    </span>

                  </div>
                </div>

                {/* Redeems */}
                <div
                  onClick={() => navigate("/Redeem-dashboard")}
                  className="group relative overflow-hidden rounded-[40px] 
                     bg-gradient-to-br from-blue-500 via-purple-700 to-pink-500
                     p-[1px] cursor-pointer shadow-2xl hover:scale-105 transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl h-full rounded-[40px] 
                          p-10 flex flex-col items-center justify-center">

                    <div className="bg-gradient-to-br from-blue-500 to-purple-700 
                            p-6 rounded-3xl shadow-xl group-hover:rotate-6 transition-all duration-300">
                      <Shuffle className="w-16 h-16 text-white" />
                    </div>

                    <span className="text-2xl font-bold text-[#1e1b4b] mt-6">
                      Redeems
                    </span>

                  </div>
                </div>

                {/* Rewards */}
                <div
                  onClick={() => navigate("/create-rewards")}
                  className="group relative overflow-hidden rounded-[40px] 
                     bg-gradient-to-br from-purple-700 via-pink-500 to-blue-500
                     p-[1px] cursor-pointer shadow-2xl hover:scale-105 transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl h-full rounded-[40px] 
                          p-10 flex flex-col items-center justify-center">

                    <div className="bg-gradient-to-br from-purple-700 to-pink-500 
                            p-6 rounded-3xl shadow-xl group-hover:rotate-6 transition-all duration-300">
                      <Grid className="w-16 h-16 text-white" />
                    </div>

                    <span className="text-2xl font-bold text-[#1e1b4b] mt-6">
                      Rewards
                    </span>

                  </div>
                </div>

              </div>
            </div>

            {/* Feedback and Optimization (moved up under loyalty cards) */}
            {/* Feedback and Optimization */}
            <div>

              <h3 className="text-4xl font-bold mb-8 text-[#1e1b4b]">
                Feedback & Optimization
              </h3>

              {/* Customer Feedback */}
              <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 
                      p-[1px] rounded-3xl shadow-2xl mb-5">

                <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl flex items-center gap-5">

                  <div className="h-36 w-1/3 
                          bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50
                          border border-purple-100
                          rounded-2xl p-3">


                    {feedbackChartData.length ? (
                      <ResponsiveContainer width="80%" height="100%">
                        <BarChart data={feedbackChartData}>
                          <CartesianGrid
                            stroke="#d1d5db"
                            strokeDasharray="3 3"
                          />

                          <XAxis dataKey="name" hide />
                          <YAxis hide />

                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#fff",
                              borderRadius: "8px",
                              border: "1px solid #e5e7eb",
                            }}
                          />

                          <Bar
                            dataKey="value"
                            fill="#ec4899" // pink
                            radius={[6, 6, 0, 0]}
                            isAnimationActive
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="text-gray-500 text-center text-lg">
                        No feedback received yet
                      </div>
                    )}
                  </div>

                  <div className="w-1/2">

                    <h4 className="font-bold text-2xl mb-2 text-[#1e1b4b]">
                      Customer Feedback ⭐ {avgRating}
                    </h4>

                    <p className="text-lg text-gray-600">
                      {totalFeedbacks} reviews from customers.
                    </p>

                  </div>

                </div>
              </div>

              {/* Optimization Suggestions */}
              {/* Optimization */}
              <div className="bg-gradient-to-br from-blue-500 via-purple-700 to-pink-500 
                      p-[1px] rounded-3xl shadow-2xl">

                <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl flex items-center gap-5">

                  <div className="h-36 w-1/3 
                          bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50
                          border border-purple-100
                          rounded-2xl p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={memberData}>
                        <CartesianGrid
                          stroke="#d1d5db"
                          strokeDasharray="3 3"
                        />

                        <XAxis dataKey="name" hide />
                        <YAxis hide />

                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#fff",
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb",
                          }}
                        />

                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#3b82f6" // blue
                          strokeWidth={3}
                          dot={{ fill: "#ec4899", r: 4 }} // pink dots
                          activeDot={{ r: 6, fill: "#ec4899" }}
                          isAnimationActive={true}
                          animationDuration={1200}
                          animationEasing="ease-in-out"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="w-1/2">

                    <h4 className="font-bold text-2xl mb-2 text-[#1e1b4b]">
                      Optimization Suggestions
                    </h4>

                    <p className="text-lg text-gray-600">
                      Improve loyalty performance using insights.
                    </p>

                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Program Controls + Branding */}
          <div className="flex flex-col gap-6">

            {/* Program Controls */}
            <div>

              <h3 className="text-4xl font-bold mb-8 text-[#1e1b4b]">
                Program Controls
              </h3>

              <div className="space-y-4">

                {/* BUTTON */}
                <button
                  onClick={() => navigate("/stamp-rules")}
                  className="group w-full rounded-3xl 
                     bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600
                     p-[1px] shadow-xl hover:scale-[1.02] transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl 
                          rounded-3xl p-5 flex justify-between items-center">

                    <span className="flex items-center gap-4">

                      <span className="bg-gradient-to-br from-pink-500 to-purple-700 
                               p-3 rounded-2xl">
                        <Sliders className="text-white w-7 h-7" />
                      </span>

                      <span className="text-[#1e1b4b] text-xl font-semibold">
                        Generated Programs
                      </span>

                    </span>

                    <ChevronRight className="text-purple-700 w-8 h-8" />

                  </div>
                </button>


                <button
                  onClick={() => navigate("/notifications")}
                  className="group w-full rounded-3xl 
                     bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600
                     p-[1px] shadow-xl hover:scale-[1.02] transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl 
                          rounded-3xl p-5 flex justify-between items-center">

                    <span className="flex items-center gap-4">

                      <span className="bg-gradient-to-br from-pink-500 to-purple-700 
                               p-3 rounded-2xl">
                        <Bell className="text-white w-7 h-7" />
                      </span>

                      <span className="text-[#1e1b4b] text-xl font-semibold">
                        Send Notifications</span>
                    </span>

                    <ChevronRight className="text-purple-700 w-8 h-8" />

                  </div>
                </button>

                <button
                  onClick={() => navigate("/business-profile")}
                  className="group w-full rounded-3xl 
                     bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600
                     p-[1px] shadow-xl hover:scale-[1.02] transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl 
                          rounded-3xl p-5 flex justify-between items-center">

                    <span className="flex items-center gap-4">

                      <span className="bg-gradient-to-br from-pink-500 to-purple-700 
                               p-3 rounded-2xl">
                        <Settings2 className="text-white w-7 h-7" />
                      </span>

                      <span className="text-[#1e1b4b] text-xl font-semibold">
                        Profile Settings
                      </span>
                    </span>

                    <ChevronRight className="text-purple-700 w-8 h-8" />

                  </div>
                </button>

                <button
                  onClick={() => navigate("/campaignAnalytics")}
                  className="group w-full rounded-3xl 
                     bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600
                     p-[1px] shadow-xl hover:scale-[1.02] transition-all duration-300"
                >

                  <div className="bg-white/95 backdrop-blur-xl 
                          rounded-3xl p-5 flex justify-between items-center">

                    <span className="flex items-center gap-4">

                      <span className="bg-gradient-to-br from-pink-500 to-purple-700 
                               p-3 rounded-2xl">
                        <BsUiChecks className="text-white w-7 h-7" />
                      </span>

                      <span className="text-[#1e1b4b] text-xl font-semibold">
                        Campaign Analytics</span>
                    </span>

                    <ChevronRight className="text-purple-700 w-8 h-8" />

                  </div>
                </button>
                {/* Send Notifications */}
                {/* <button
                  onClick={() => navigate("/notifications")}
                  className="flex justify-between items-center w-full bg-white p-4 rounded-2xl hover:bg-gray-50 transition"
                >
                  <span className="flex items-center gap-3">
                    <span className="bg-[#223355] p-2 rounded-lg">
                      <Bell className="text-[#EC3186] w-8 h-8" />
                    </span>
                    <span className="text-[#001e5a] text-xl font-medium">Send Notifications</span>
                  </span>
                  <ChevronRight className="text-[#EC3186] w-8 h-8" />
                </button> */}

                {/* Drag-and-Drop */}
                {/* <div className="flex justify-between items-center w-full bg-white rounded-2xl">
                  <button
                    onClick={() => navigate("/business-profile")}
                    className="flex justify-between items-center w-full bg-white p-4 rounded-2xl hover:bg-gray-50 transition"
                  >
                    <span className="flex items-center gap-3">
                      <span className="bg-[#223355] p-2 rounded-lg">
                        <Settings2 className="text-[#EC3186] w-8 h-8" />
                      </span>
                      <span className="text-[#001e5a] text-xl font-medium">
                        Profile Settings
                      </span>
                    </span>

                    <ChevronRight className="text-[#EC3186] w-8 h-8" />
                  </button>
                </div> */}

                {/* Tags */}
                {/* <div className="flex justify-between items-center w-full bg-white   rounded-2xl">
                  <button
                    onClick={() => navigate("/merchant-business")}
                    className="flex justify-between items-center w-full bg-white p-4 rounded-2xl hover:bg-gray-50 transition"
                  >
                    <span className="flex items-center gap-3">
                      <span className="bg-[#223355] p-2 rounded-lg ">
                        <BsUiChecks className="text-[#EC3186] w-8 h-8" />
                      </span>
                      <span className="text-[#001e5a] text-xl font-medium ">Business</span>
                    </span>
                    <ChevronRight className="text-[#EC3186] w-8 h-8" />
                  </button>
                </div> */}

                {/* <div className="flex justify-between items-center w-full bg-white rounded-2xl">
                  <button
                    onClick={() => navigate("/campaignAnalytics")}
                    className="flex justify-between items-center w-full bg-white p-4 rounded-2xl hover:bg-gray-50 transition"
                  >
                    <span className="flex items-center gap-3">
                      <span className="bg-[#223355] p-2 rounded-lg">
                        <Settings2 className="text-[#EC3186] w-8 h-8" />
                      </span>
                      <span className="text-[#001e5a] text-xl font-medium">
                        Campaign Analytics
                      </span>
                    </span>

                    <ChevronRight className="text-[#EC3186] w-8 h-8" />
                  </button>
                </div> */}

                {/* Favorite Pinning */}
                {/* <div className="flex justify-between items-center w-full bg-white p-4  rounded-2xl">
                  <span className="flex items-center gap-3">
                    <span className="bg-[#223355] p-2 rounded-lg">
                      <Star className="text-[#EC3186] w-8 h-8" />
                    </span>
                    <span className="text-[#001e5aff] text-xl ">Favorite Pinning</span>
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-500 
                    after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                    after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                    after:transition-all peer-checked:after:translate-x-full">
                    </div>
                  </label>
                </div> */}
              </div>

            </div>


            {/* Notifications */}
            <div className="bg-gradient-to-br from-purple-700 via-pink-500 to-blue-500 
                    p-[1px] rounded-3xl shadow-2xl">

              <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-5">

                <div className="flex items-center justify-between mb-4">

                  <div>
                    <span className="text-[#1e1b4b] text-2xl font-bold">
                      Notifications
                    </span>

                    <p className="text-gray-500 text-sm mt-1">
                      {totalNotifications} notifications
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-pink-500 to-purple-700 
                          p-3 rounded-2xl">
                    <Bell className="text-white w-6 h-6" />
                  </div>

                </div>

                <div className="space-y-3">

                  {notifications.length === 0 ? (
                    <p className="text-gray-400 text-sm">
                      No notifications found
                    </p>
                  ) : (
                    notifications.slice(0, 3).map((n, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50
                           border border-purple-100
                           rounded-2xl p-4"
                      >

                        <p className="text-[#1e1b4b] font-semibold">
                          {n.card_title || "No Title"}
                        </p>

                        <p className="text-gray-600 text-sm mt-1">
                          {n.message || "No Message"}
                        </p>

                      </div>
                    ))
                  )}

                </div>

              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 p-[1px] rounded-3xl shadow-2xl">

              <div className="bg-white rounded-3xl p-6">

                <h3 className="text-3xl font-bold text-[#1e1b4b] mb-6">
                  Branding
                </h3>

                <div className="space-y-5">

                  <div>
                    <label className="font-semibold text-gray-700">
                      Business Identity Color
                    </label>

                    <input
                      type="color"
                      value={brandingColor}
                      onChange={(e) =>
                        setBrandingColor(e.target.value)
                      }
                      className="w-20 h-12 mt-2"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700">
                      Upload Logo
                    </label>

                    <input
                      type="file"
                      accept="image/*"
                      className="mt-2"
                      onChange={(e) => {
                        const file = e.target.files[0];

                        setBrandingLogo(file);

                        if (file) {
                          setPreviewLogo(
                            URL.createObjectURL(file)
                          );
                        }
                      }}
                    />
                  </div>

                  {previewLogo && (
                    <img
                      src={previewLogo}
                      className="h-28 object-contain rounded-xl"
                    />
                  )}

                  <div className="flex gap-3">

                    <button
                      onClick={
                        branding
                          ? handleUpdateBranding
                          : handleCreateBranding
                      }
                      className="bg-purple-600 text-white px-5 py-3 rounded-xl"
                    >
                      {branding
                        ? "Update Branding"
                        : "Create Branding"}
                    </button>

                    {branding && (
                      <button
                        onClick={handleDeleteBranding}
                        className="bg-red-600 text-white px-5 py-3 rounded-xl"
                      >
                        Delete
                      </button>
                    )}

                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
