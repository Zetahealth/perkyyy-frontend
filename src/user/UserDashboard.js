import React, { useState, useEffect } from "react";
import { Gift, Star, Users, Bell, Grid, QrCode } from "lucide-react";
// import UserTopbar from "../user/UserTopbar";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import userDashboardService from "../services/userService/userDashboarService";
import NotificationService from "../services/userService/notificationService";

const quickActions = [
  { icon: <Grid className="w-10 h-10 text-white" />, label: "Explore Merchants", route: "/user/merchant" },
  { icon: <Gift className="w-10 h-10 text-white" />, label: "My Rewards", route: "/user/rewards" },
  { icon: <Users className="w-10 h-10 text-white" />, label: "My Stamp Cards", route: "/user/stamps" },
];



const COLORS = ["#EC3186", "#FFD600", "#3B82F6"];

const UserDashboard = () => {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    try {
      const cur = JSON.parse(localStorage.getItem("currentUser") || "null");

      if (!cur || !cur.id) {
        console.error("❌ No logged-in user found");
        navigate("/login", { replace: true });
        return;
      }

      console.log("🟢 Logged-in User ID:", cur.id);

      // Call API with user_id
      fetchDashboard(cur.id);

    } catch (err) {
      console.error("❌ Failed to read currentUser", err);
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const fetchDashboard = async (userId) => {
    try {
      const res = await userDashboardService.getUserInfos({ user_id: userId });
      console.log("🟢 User Dashboard API:", res);
      setDashboard(res);
    } catch (err) {
      console.error("❌ User dashboard failed", err);
    } finally {
      setLoading(false);
    }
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
  useEffect(() => {
    if (!userId) {
      console.error("❌ User ID missing");
      return;
    }

    const fetchNotifications = async () => {
      try {
        console.log("📡 Fetching notifications...");

        const response =
          await NotificationService.getUserNotifications(userId);

        console.log("✅ Notifications API Response:", response);

        const currentUser = JSON.parse(
          localStorage.getItem("currentUser") || "{}"
        );

        const currentUserId = currentUser?.id;

        console.log("👤 Current User:", currentUserId);

        // Backend returning all users notifications
        const userNotifications = (response?.notifications || [])
          .filter(
            (item) =>
              Number(item.user_id) === Number(currentUserId)
          )
          .sort(
            (a, b) =>
              new Date(b.created_at) - new Date(a.created_at)
          )
          .slice(0, 10);

        console.log(
          `🔔 Latest 10 Notifications for User ${currentUserId}:`,
          userNotifications
        );

        setNotifications(userNotifications);

      } catch (error) {
        console.error(
          "❌ Failed to fetch notifications:",
          error
        );
        setNotifications([]);
      }
    };

    fetchNotifications();
  }, [userId]);

  const userStats = [
    {
      icon: <Gift className="w-10 h-10 text-[#EC3186]" />,
      title: "Rewards",
      value: dashboard?.cards?.rewards ?? 0,
    },
    {
      icon: <Users className="w-10 h-10 text-[#EC3186]" />,
      title: "Stamp Cards",
      value: dashboard?.cards?.stamp_cards ?? 0,
    },
    {
      icon: <Star className="w-10 h-10 text-[#EC3186]" />,
      title: "Total Points",
      value: dashboard?.user?.total_points ?? 0,
    },
  ];

const pointsData = (
  dashboard?.charts?.points_over_time || []
).map((item) => ({
  month: item.date,
  points: item.points,
}));

  console.log("📊 Points chart data:", pointsData);

  const rewardsData = Object.entries(
    dashboard?.charts?.rewards_distribution || {}
  ).map(([name, value]) => ({
    name,
    value,
  }));
  if (loading) {
    return <div className="p-10 text-center">Loading dashboard...</div>;
  }



  return (
    <div className="min-h-screen  font-sans md:py-20 pb-4 relative">
      {/* <UserTopbar /> */}

      <main className="px-4 sm:px-6 md:px-10 lg:px-16 space-y-10">
        {/* Greeting */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left side text */}
          <div>
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
                Welcome back, {dashboard?.user?.name || "User"}!
              </h1>

              <p className="text-white text-lg">Track your rewards, stamps, points, and favorite merchants.</p>
            </div>
          </div>

          {/* Right side button */}
          <div className="flex md:block">
            <NeonGradientButton
              label="QR Code"
              onClick={() => navigate("/user/qrcode")}
              customColors={{
                from: "#ff7cb7ff",
                via: "#EC3186",
                to: "#ff7cb7ff",
                shadow: "#EC3186",
              }}
              icon={<QrCode size={24} />}
              className="py-3 px-5 text-lg md:text-xl"
            />
          </div>
        </div>



        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userStats.map((stat, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-300`}
              style={{
                background: "#FFFFFF",
              }}
            >
              {/* Decorative Glow Circle */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 bg-white blur-3xl"></div>

              <div className="relative z-10 p-6 flex flex-col gap-3">
                {/* Top Row: Title + Icon */}
                <div className="flex justify-between items-center">
                  <span className="text-[#EC3186] font-semibold text-xl md:text-2xl">{stat.title}</span>
                  <div className="p-3 rounded-full bg-white/20">{stat.icon}</div>
                </div>

                {/* Main Value */}
                <span className="text-[#EC3186] text-3xl md:text-4xl font-bold">{stat.value}</span>

              </div>
            </div>
          ))}
        </section>


        {/* Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          {/* Points Earned Line Chart */}
          <div className="relative bg-white rounded-3xl shadow-xl p-6 overflow-hidden">
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-20 bg-[#EC3186] blur-3xl"></div>

            <h3 className="text-3xl font-bold mb-4 text-[#EC3186] ">Points Earned Over Time</h3>
            <div className="h-80">
              {pointsData.length === 0 ? (
                <div className="h-80 flex items-center justify-center text-gray-400">
                  No points activity yet
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pointsData}>
                    <CartesianGrid stroke="#f0f0f0" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="points" stroke="#EC3186" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}

            </div>
          </div>

          {/* Rewards Distribution Pie Chart */}
          <div className="relative bg-white rounded-3xl shadow-xl p-6 overflow-hidden">
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-20 bg-[#FFD600] blur-3xl"></div>

            <h3 className="text-3xl font-bold mb-4 text-[#EC3186]">Rewards Distribution</h3>
            <div className="h-80 flex items-center justify-center">
              {rewardsData.length === 0 ? (
                <div className="h-80 flex items-center justify-center text-gray-400">
                  No rewards claimed yet
                </div>
              ) : (
                <ResponsiveContainer width="80%" height="100%">
                  <PieChart>
                    <Pie
                      data={rewardsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {rewardsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </section>


        {/* Quick Actions */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {quickActions.map((action, index) => (
            <div
              key={index}
              onClick={() => navigate(action.route)}
              className="relative overflow-hidden rounded-3xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer bg-gradient-to-br from-[#EC3186] to-[#FF6D48] p-6 flex flex-col items-center justify-center"
            >
              {/* Glow circles */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 bg-white blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-20 bg-white blur-3xl"></div>

              {/* Icon */}
              <div className="p-3 sm:p-4 bg-white/30 rounded-full mb-4">{action.icon}</div>

              {/* Label */}
              <span className="text-white text-lg sm:text-xl font-semibold text-center">{action.label}</span>
            </div>
          ))}
        </section>



        {/* Notifications */}
        <section className="mt-10">
          <h2 className="text-3xl font-bold mb-6">Notifications</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {notifications.length === 0 ? (
              <div className="text-gray-400 text-center py-10">
                No notifications yet
              </div>
            ) : (
              notifications.map((note, index) => (
               <div
  key={index}
  onClick={() => navigate("/user/notifications")}
  className="relative overflow-hidden rounded-2xl shadow-lg bg-white p-6 cursor-pointer hover:shadow-xl transition-all duration-300"
>
              
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="p-3 bg-[#EC3186] rounded-full">
                      <Bell className="w-6 h-6 text-white" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {note.title}
                      </h3>
                      <p className="text-gray-600">{note.message}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(note.created_at).toLocaleString()} • {note.status}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserDashboard;
