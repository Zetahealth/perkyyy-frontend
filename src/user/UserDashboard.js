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
      icon: <Gift className="w-10 h-10 text-white" />,
      title: "Rewards",
      value: dashboard?.cards?.rewards ?? 0,
    },
    {
      icon: <Users className="w-10 h-10 text-white" />,
      title: "Stamp Cards",
      value: dashboard?.cards?.stamp_cards ?? 0,
    },
    {
      icon: <Star className="w-10 h-10 text-white" />,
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div className="flex items-center gap-4">

            <div
              className="
      w-20
      h-20
      rounded-3xl
      bg-gradient-to-br
      from-pink-500
      to-purple-700
      flex
      items-center
      justify-center
      shadow-xl
      "
            >
              <Users className="text-white w-10 h-10" />
            </div>

            <div>
              <h1 className="text-5xl font-bold text-[#1e1b4b]">
                Welcome back, {dashboard?.user?.name}
              </h1>

              <p className="text-xl text-gray-600 mt-2">
                Track rewards, loyalty cards, points and favorite merchants.
              </p>
            </div>

          </div>

          {/* Right side button */}
          <div className="flex md:block">
            <NeonGradientButton
              label="My QR Code"
              icon={<QrCode size={22} />}
              onClick={() => navigate("/user/qrcode")}
              className="
    px-8
    py-4
    rounded-2xl
    shadow-xl
  "
            />
          </div>
        </div>



        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userStats.map((stat, index) => (
            <div
              key={index}
              className="
                          bg-gradient-to-br
                          from-pink-500
                          via-purple-700
                          to-blue-600
                          p-[1px]
                          rounded-3xl
                          shadow-2xl
                          hover:scale-[1.02]
                          transition-all
                          "
            >
              <div
                className="
bg-white/95
backdrop-blur-xl
rounded-3xl

"
              >
                {/* Decorative Glow Circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 bg-white blur-3xl"></div>

                <div className="relative z-10 p-6 flex flex-col gap-3">
                  {/* Top Row: Title + Icon */}
                  <div className="flex justify-between items-center">
                    <span className="text-[#1e1b4b] font-medium font-semibold text-xl md:text-2xl">{stat.title}</span>
                    <div
                      className="
w-14
h-14
rounded-2xl
bg-gradient-to-br
from-pink-500
to-purple-700
flex
items-center
justify-center
"
                    >{stat.icon}</div>
                  </div>

                  {/* Main Value */}
                  <span className="text-[#1e1b4b] text-3xl md:text-4xl font-bold">{stat.value}</span>

                </div>
              </div>
            </div>
          ))}
        </section>


        {/* Charts */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

          {/* Points Chart */}
          <div
            className="
    relative
    overflow-hidden
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-3xl
    shadow-2xl
    "
          >
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-pink-400/30 blur-[120px] rounded-full" />

            <div
              className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-3xl
      p-6
      "
            >

              {/* Heading */}
              <div className="flex items-center gap-4 mb-6">

                <div
                  className="
          w-14
          h-14
          rounded-2xl
          bg-gradient-to-br
          from-pink-500
          to-purple-700
          flex
          items-center
          justify-center
          shadow-lg
          "
                >
                  <Star className="text-white" size={26} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#1e1b4b]">
                    Points Earned
                  </h3>

                  <p className="text-gray-500">
                    Monthly loyalty points
                  </p>
                </div>

              </div>

              <div
                className="
        h-80
        rounded-2xl
        bg-gradient-to-r
        from-pink-50
        via-purple-50
        to-blue-50
        border
        border-purple-100
        p-3
        "
              >
                {pointsData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-gray-400">
                    No points activity yet
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={pointsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />

                      <XAxis
                        dataKey="month"
                        tick={{ fill: "#6B7280" }}
                      />

                      <YAxis
                        tick={{ fill: "#6B7280" }}
                      />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="points"
                        stroke="#7C3AED"
                        strokeWidth={4}
                        dot={{
                          fill: "#EC3186",
                          strokeWidth: 2,
                          r: 5,
                        }}
                        activeDot={{
                          r: 8,
                        }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>

            </div>
          </div>

          {/* Rewards Distribution */}

          <div
            className="
    relative
    overflow-hidden
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-3xl
    shadow-2xl
    "
          >

            <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-blue-400/30 blur-[120px] rounded-full" />

            <div
              className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-3xl
      p-6
      "
            >

              <div className="flex items-center gap-4 mb-6">

                <div
                  className="
          w-14
          h-14
          rounded-2xl
          bg-gradient-to-br
          from-pink-500
          to-purple-700
          flex
          items-center
          justify-center
          shadow-lg
          "
                >
                  <Gift className="text-white" size={26} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#1e1b4b]">
                    Rewards Distribution
                  </h3>

                  <p className="text-gray-500">
                    Claimed rewards overview
                  </p>
                </div>

              </div>

              <div
                className="
        h-80
        rounded-2xl
        bg-gradient-to-r
        from-pink-50
        via-purple-50
        to-blue-50
        border
        border-purple-100
        flex
        items-center
        justify-center
        "
              >
                {rewardsData.length === 0 ? (
                  <div className="text-gray-400">
                    No rewards claimed yet
                  </div>
                ) : (
                  <ResponsiveContainer width="90%" height="100%">
                    <PieChart>
                      <Pie
                        data={rewardsData}
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        innerRadius={55}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {rewardsData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

            </div>

          </div>

        </section>


        {/* Quick Actions */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {quickActions.map((action, index) => (
            <div
              key={index}
              onClick={() => navigate(action.route)}
              className="relative overflow-hidden rounded-3xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
rounded-3xl
shadow-2xl p-6 flex flex-col items-center justify-center"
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
          <div className="flex items-center gap-3 mb-6">

            <div
              className="
w-14
h-14
rounded-2xl
bg-gradient-to-br
from-pink-500
to-purple-700
flex
items-center
justify-center
"
            >
              <Bell className="text-white" />
            </div>

            <h2 className="text-4xl font-bold text-[#1e1b4b]">
              Notifications
            </h2>

          </div>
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
                  className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br
                      from-pink-500
                      via-purple-700
                      to-blue-600
                      p-[1px]
                      rounded-3xl
                      shadow-xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className="
                      bg-white/95
                      backdrop-blur-xl
                      rounded-3xl
                      p-6
                      "
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="p-3 bg-gradient-to-br
                      from-pink-500
                      to-purple-700 rounded-full">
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
