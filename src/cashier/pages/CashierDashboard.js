// src/cashier/pages/CashierDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  Users,
  Gift,
  BarChart3,
  Bell,
  Move,
  Star,
  Tag,
  Sliders,
  ChevronRight,
  Upload,
} from "lucide-react";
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
} from "recharts";


import CashierDashboardService from "../../services/cashireService/cashireDashboardService";
// Dummy data
const dailyCustomers = [
  { name: "Mon", value: 30 },
  { name: "Tue", value: 45 },
  { name: "Wed", value: 50 },
  { name: "Thu", value: 70 },
  { name: "Fri", value: 40 },
  { name: "Sat", value: 60 },
  { name: "Sun", value: 35 },
];

const peakHours = [
  { name: "8-10AM", value: 20 },
  { name: "10-12PM", value: 40 },
  { name: "12-2PM", value: 60 },
  { name: "2-4PM", value: 50 },
  { name: "4-6PM", value: 30 },
];

const redemptionData = [
  { name: "Coffee", value: 60 },
  { name: "Snacks", value: 30 },
  { name: "Other", value: 10 },
];

const topCustomers = [
  { name: "Alice", points: 120 },
  { name: "Bob", points: 95 },
  { name: "Charlie", points: 80 },
];

const recentTransactions = [
  { customer: "Alice", item: "Coffee", time: "10:23 AM", status: "Success" },
  { customer: "Bob", item: "Snack", time: "10:45 AM", status: "Success" },
  { customer: "Charlie", item: "Coffee", time: "11:02 AM", status: "Pending" },
  { customer: "David", item: "Coffee", time: "11:15 AM", status: "Failed" },
];

const COLORS = ["#EC3186", "#FFD600", "#2A2220"];

function CashierDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const cur = JSON.parse(localStorage.getItem("currentUser") || "null");

      if (!cur || !cur.id) {
        console.error("❌ No logged-in user found");
        return;
      }

      console.log("🟢 Logged-in User ID:", cur.id);

      fetchDashboard(cur.id);
    } catch (err) {
      console.error("❌ Failed to read currentUser", err);
    }
  }, []);

  const fetchDashboard = async (user_id) => {
    try {
      setLoading(true);
      const res = await CashierDashboardService.getCashireDashboard({ user_id });

      setDashboard({
        cashier_name: res?.cashier_name ?? "Cashier",
        customers_served: res?.customers_served ?? 0,
        redemptions: res?.redemptions ?? 0,
        revenue: res?.revenue ?? 0,
        alerts: res?.alerts ?? {
          pending_transactions: 0,
          low_stock_items: 0,
        },
        peak_hours: res?.peak_hours ?? {},
        top_customers: res?.top_customers ?? [],
        recent_transactions: res?.recent_transactions ?? [],
      });
    } catch (err) {
      console.error("❌ Dashboard API error", err);
    } finally {
      setLoading(false);
    }
  };

  const peakHoursData = dashboard
    ? Object.entries(dashboard.peak_hours).map(([hour, value]) => ({
      name: `${hour}:00`,
      value,
    }))
    : [];

  const hasPeakData = peakHoursData.some(d => d.value > 0);

  if (loading) {
    return <div className="p-10 text-xl">Loading dashboard...</div>;
  }


  return (
    <div className="min-h-screen text-white font-sans relative overflow-hidden ">
      <main className=" sm:px-6 md:px-10 lg:px-12 py-4 sm:py-6 space-y-6 md:space-y-8 relative z-10">
        {/* Title */}
        <div className="mb-8">

          <div className="flex items-center gap-4 mb-3">

            <div
              className="
      w-16
      h-16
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
              <Users className="text-white w-8 h-8" />
            </div>

            <div>
              <h1 className="text-5xl font-bold text-[#1e1b4b]">
                Cashier Dashboard
              </h1>

              <p className="text-xl text-gray-600">
                Welcome back, {dashboard?.cashier_name}
              </p>
            </div>

          </div>

        </div>

        {/* Summary Analytics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {/* Customers Served */}
          <div className="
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
p-6
h-full
"
            >
              <div className="flex justify-between items-center">
                <span className="text-xl text-[#1e1b4b] font-bold">Customers Served</span>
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
                  <Users className="text-white" />
                </div>
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#1e1b4b] mt-2">
                {dashboard?.customers_served ?? 0}
              </h3>
              <div className="
h-72
mt-4
bg-gradient-to-br
from-pink-100
via-purple-10
to-blue-10
border
border-purple-200
rounded-2xl
p-3
">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyCustomers}>
                    <CartesianGrid stroke="transparent" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#EC3186"
                      strokeWidth={2}
                      dot={{ fill: "#EC3186", r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Redemptions */}
          <div className="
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
p-6
h-full
"
            >
              <div className="flex justify-between items-center">
                <span className="text-xl sm:text-xl md:text-2xl font-bold text-[#1e1b4b] mt-2">Redemptions</span>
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
                  <Gift className="text-white" />
                </div>
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl text-[#1e1b4b] font-bold mt-2">
                {dashboard?.redemptions ?? 0}
              </h3>

              <div className="
h-72
mt-4
bg-gradient-to-br
from-pink-100
via-purple-10
to-blue-10
border
border-purple-200
rounded-2xl
p-3
">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={redemptionData}>
                    <CartesianGrid stroke="transparent" />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="value" fill="#EC3186" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Revenue */}
          {/* <div className="bg-white p-4 sm:p-5 rounded-xl text-[#093A66]">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold">Revenue</span>
              <BarChart3 />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mt-2">
              ₹{dashboard?.revenue ?? 0}
            </h3>
            <p className="mt-2 text-gray-700">Today's total processed sales</p>
          </div> */}

          {/* Alerts */}
          {/* <div className="bg-white p-4 rounded-xl text-[#093A66]">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold">Alerts</span>
              <Bell />
            </div>
            <ul className="mt-2 text-sm sm:text-base list-disc list-inside text-gray-700">
              <li>{dashboard?.alerts?.pending_transactions ?? 0} Pending Transactions</li>
              <li>{dashboard?.alerts?.low_stock_items ?? 0} Low Stock Items</li>
            </ul>
          </div> */}
        </section>

        {/* Peak Hours + Top Customers */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Peak Hours */}
          <div className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl text-[#093A66]">
            <div className="bg-white/95
backdrop-blur-xl
rounded-3xl
p-6">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">Peak Hours</h3>
              {hasPeakData ? (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={peakHoursData}>
                    <CartesianGrid stroke="transparent" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#EC3186" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-gray-500 text-center mt-16">
                  No peak hour activity yet
                </div>
              )}
            </div>

          </div>

          {/* Top Customers */}
          <div className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl text-[#093A66]">
            <div className="bg-white/95
backdrop-blur-xl
rounded-3xl
p-6">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">Top Customers</h3>
              <ul className="space-y-2">
                {dashboard.top_customers.length === 0 ? (
                  <p className="text-gray-500">No top customers yet</p>
                ) : (
                  dashboard.top_customers.map((c, i) => (
                    <li key={i} className="flex justify-between text-sm sm:text-base">
                      <span>{c.name}</span>
                      <span className="font-bold">{c.points} pts</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* Recent Transactions */}
<section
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
      p-6
    "
  >
    <h3 className="text-lg sm:text-xl md:text-2xl text-[#1e1b4b] font-bold mb-4">
      Recent Transactions
    </h3>

    <div className="overflow-x-auto rounded-lg">
      <table className="w-full min-w-[650px] text-sm sm:text-base text-black">
        <thead
          className="
            bg-gradient-to-r
            from-pink-50
            via-purple-50
            to-blue-50
            text-[#1e1b4b]
          "
        >
          <tr>
            <th className="p-3 border-b text-left">Customer</th>
            <th className="p-3 border-b text-left">Item</th>
            <th className="p-3 border-b text-center">Points</th>
            <th className="p-3 border-b text-center">Date</th>
            <th className="p-3 border-b text-center">Time</th>
          </tr>
        </thead>

        <tbody>
          {dashboard.recent_transactions.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-6 text-gray-500">
                No transactions yet
              </td>
            </tr>
          ) : (
            dashboard.recent_transactions.map((t) => (
              <tr
                key={t.transaction_id}
                className="border-b hover:bg-purple-50/40 transition"
              >
                <td className="p-3">{t.customer}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      t.item === "redeem"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {t.item}
                  </span>
                </td>

                <td className="p-3 text-center font-semibold text-purple-700">
                  {t.points}
                </td>

                <td className="p-3 text-center">{t.date}</td>

                <td className="p-3 text-center">{t.time}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
</section>

        {/* Transaction Controls */}
        <section className="grid md:grid-cols-[65%_35%] gap-6 px-4">
          {/* LEFT COLUMN */}
          {/* <div className="flex flex-col gap-6">
            <h3 className="text-4xl font-semibold mb-8">Transaction Controls</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-12 border-2 border-[#EC3186] rounded-[50px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:scale-105 transition-all">
                <Sliders className="w-28 h-28 text-[#EC3186]" />
                <span className="text-2xl font-bold text-[#EC3186] mt-4">Set Rules</span>
              </div>
              <div className="bg-white p-12 border-2 border-[#EC3186] rounded-[50px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:scale-105 transition-all">
                <Bell className="w-28 h-28 text-[#EC3186]" />
                <span className="text-2xl font-bold text-[#EC3186] mt-4">Send Notifications</span>
              </div>
              <div className="bg-white p-12 border-2 border-[#EC3186] rounded-[50px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:scale-105 transition-all">
                <Gift className="w-28 h-28 text-[#EC3186]" />
                <span className="text-2xl font-bold text-[#EC3186] mt-4">Process Redemption</span>
              </div>
            </div>
          </div> */}

          {/* RIGHT COLUMN */}
          {/* <div className="flex flex-col gap-6">
            <h3 className="text-4xl font-semibold mb-8">Branding</h3>
            <div className="bg-white p-4 rounded-xl space-y-4 text-[#093A66]">
              <label className="text-xl font-semibold">Upload Logo</label>
              <div className="mt-2 w-full bg-gray-200 rounded-md p-4 text-center cursor-pointer">
                <Upload className="mx-auto mb-2 text-gray-500" />
                <span className="text-gray-600 text-lg">Click to upload</span>
              </div>
            </div>
          </div> */}
        </section>
      </main>
    </div>
  );
}

export default CashierDashboard;
