// src/admin/pages/Analytics.jsx
// Full Admin Analytics dashboard (Option C — Hybrid)
// Frontend-only UI with dummy data and API-ready placeholders.
// Matches Admin theme (Tailwind + brand #EC3186).
// Project source (uploaded): /mnt/data/src.zip
//
// Features:
// - Top KPI gradient cards
// - Users growth (line)
// - Merchants onboarding (bar)
// - Transactions revenue (area)
// - Points Earned vs Redeemed (stacked bars)
// - Payment methods donut
// - Top merchants & top users lists
// - Recent redemptions table
// - Simple activity heatmap (grid view)
// - Export / filters / responsive layout
//
// Requirements: tailwindcss, recharts, react-icons
// Replace dummy data & fetch functions with real API calls when ready.

import React, { useEffect, useMemo, useState } from "react";
import {
  FiDownload,
  FiSearch,
  FiFilter,
  FiUsers,
  FiBox,
  FiCreditCard,
  FiBarChart2,
  FiArrowUpRight,
} from "react-icons/fi";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ComposedChart,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import RevenueHeatmap from "../../components/Heatmap";

import adminAnalyticsService from "../../services/adminAnalyticsService";

/* -------------------------
   Styling variables
   ------------------------- */
const BRAND = "#EC3186";

/* -------------------------
   Small helpers
   ------------------------- */
const currency = (v = 0) => {
  const num = Number(v);
  return `₹${Number.isFinite(num) ? num.toLocaleString() : "0"}`;
};
// const COLORS = ["#6C4AE5", "#EC3186", "#FFB020", "#06B6D4", "#10B981"];
const PAYMENT_COLORS = ["#6C4AE5", "#EC3186", "#FFB020"];

/* -------------------------
   Main Component
   ------------------------- */
const AnalyticsDashboard = () => {
  // Simulated loading
  const [loading, setLoading] = useState(false);
  // Replace these with API calls later (sample placeholders)
  // e.g. useEffect(() => fetch('/api/admin/analytics').then(...), []);
  const [summary, setSummary] = useState({});
  const [usersGrowth, setUsersGrowth] = useState([]);
  const [merchantsOnboarding, setMerchantsOnboarding] = useState([]);
  const [revenueTrend, setRevenueTrend] = useState([]);
  const [pointsComparison, setPointsComparison] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [topMerchants, setTopMerchants] = useState([]);
  const [topUsers, setTopUsers] = useState([]);
  const [recentRedemptions, setRecentRedemptions] = useState([]);
  const [heatmapData, setHeatmapData] = useState([]);


  // const totalPointsRedeemed = series.reduce((s, d) => s + d.pointsRedeemed, 0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;


  const fetchAnalyticsData = async () => {
    setLoading(true);

    try {
      const results = await Promise.allSettled([
        adminAnalyticsService.getSummary(),
        adminAnalyticsService.getUsersGrowth(),
        adminAnalyticsService.getMerchantsOnboarding(),
        adminAnalyticsService.getRevenueTrend(),
        adminAnalyticsService.getPointsComparison(),
        adminAnalyticsService.getRevenueHeatmap(),
        adminAnalyticsService.getPaymentMethods(),
        adminAnalyticsService.getTopMerchants(),
        adminAnalyticsService.getTopUsers(),
        adminAnalyticsService.getRecentRedemptions(),
      ]);

      const [
        summaryRes,
        usersGrowthRes,
        merchantsRes,
        revenueRes,
        pointsRes,
        heatmapRes,
        paymentRes,
        topMerchantsRes,
        topUsersRes,
        recentRes,
      ] = results;

      /* ---------------- SUMMARY ---------------- */
      if (summaryRes.status === "fulfilled") {
        setSummary(summaryRes.value);
      }

      /* ---------------- USERS GROWTH ---------------- */
      if (usersGrowthRes.status === "fulfilled") {
        setUsersGrowth(
          Object.entries(usersGrowthRes.value).map(([date, users]) => ({
            date,
            users,
          }))
        );
      }

      /* ---------------- MERCHANTS ---------------- */
      if (merchantsRes.status === "fulfilled") {
        setMerchantsOnboarding(
          Object.entries(merchantsRes.value).map(([date, merchants]) => ({
            date,
            merchants,
          }))
        );
      }

      /* ---------------- REVENUE TREND ---------------- */
      if (revenueRes.status === "fulfilled") {
        setRevenueTrend(
          Object.entries(revenueRes.value).map(([date, revenue]) => ({
            date,
            revenue,
          }))
        );
      }

      /* ---------------- POINTS COMPARISON ---------------- */
      if (pointsRes.status === "fulfilled") {
        const raw = pointsRes.value || {};

        const normalized = Array.isArray(raw)
          ? raw
          : Object.entries(raw).map(([date, val]) => ({
            date,
            pointsEarned: val.pointsEarned ?? val.earned ?? 0,
            pointsRedeemed: val.pointsRedeemed ?? val.redeemed ?? 0,
          }));

        setPointsComparison(normalized);
      }


      /* ---------------- HEATMAP ---------------- */
      if (heatmapRes.status === "fulfilled") {
        const raw = heatmapRes.value || {};

        const normalized = Array.isArray(raw)
          ? raw
          : Object.entries(raw).map(([date, value]) => ({
            date,
            value: Number(value) || 0,
          }));

        setHeatmapData(normalized);
      }


      /* ---------------- PAYMENT METHODS ---------------- */
      if (paymentRes.status === "fulfilled") {
        setPaymentMethods(
          Object.entries(paymentRes.value).map(([name, value]) => ({
            name,
            value,
          }))
        );
      }

      /* ---------------- TOP MERCHANTS ---------------- */
      if (topMerchantsRes.status === "fulfilled") {
        setTopMerchants(topMerchantsRes.value);
      }

      /* ---------------- TOP USERS ---------------- */
      if (topUsersRes.status === "fulfilled") {
        setTopUsers(topUsersRes.value);
      }

      /* ---------------- RECENT TXNS ---------------- */
      if (recentRes.status === "fulfilled") {
        setRecentRedemptions(recentRes.value);
      }

    } catch (err) {
      console.error("❌ [Analytics] fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, []);


useEffect(() => {
  console.log("📦 State Snapshot", {
    summary,
    usersGrowth,
    merchantsOnboarding,
    revenueTrend,
    pointsComparison,
    heatmapData,
    paymentMethods,
    topMerchants,
    topUsers,
    recentRedemptions,
  });
}, [
  summary,
  usersGrowth,
  merchantsOnboarding,
  revenueTrend,
  pointsComparison,
  heatmapData,
  paymentMethods,
  topMerchants,
  topUsers,
  recentRedemptions,
]);

  useEffect(() => {
    // simulate initial load
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const totalPages = Math.max(
    1,
    Math.ceil(recentRedemptions.length / recordsPerPage)
  );

  const paginatedRedemptions = recentRedemptions.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [recentRedemptions]);

  // Filter state
  const [query, setQuery] = useState("");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [statusFilter, setStatusFilter] = useState("all");



  function TopCard({ title, value, subtitle, icon, sparkData, gradientClass, sparkColor = "#FFFFFF" }) {
    return (
      <div className={`p-4 rounded-xl text-white shadow-lg ${gradientClass}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm opacity-90">{title}</div>
            <div className="text-2xl font-bold mt-1">{value}</div>
            <div className="text-xs opacity-80 mt-1">{subtitle}</div>
          </div>
          <div className="p-3 rounded-lg bg-white/20">
            {icon}
          </div>
        </div>

        {sparkData && (
          <div className="mt-4" style={{ height: 60 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkData}>
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={sparkColor}                   // white bold stroke
                  strokeWidth={2}
                  fill={`${sparkColor}20`}             // transparent white fill
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    );
  }


  /* -------------------------
     Layout render
     ------------------------- */
  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-4xl font-extrabold">Analytics</h1>
          <p className="text-xl text-gray-600 mt-1">Overview of users, merchants, cashiers, transactions, and loyalty program metrics.</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-2 rounded border bg-white text-gray-700 flex items-center gap-2">
            <FiDownload /> Export
          </button>
        </div>
      </div>

      {loading ? (
        // basic skeleton (can be replaced with fancier shimmer)
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {new Array(4).fill(0).map((_, i) => (
              <div key={i} className="h-28 bg-gray-100 rounded-lg animate-pulse" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
            <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
            <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
          </div>
          <div className="h-80 bg-gray-100 rounded-lg animate-pulse" />
        </div>
      ) : (
        <>
          {/* Top KPI cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

            <TopCard
              title="Total Users"
              value={summary.total_users || 0}
              subtitle="All-time total"
              icon={<FiUsers className="w-6 h-6" />}
              sparkData={usersGrowth.slice(-8).map(d => ({ revenue: d.users }))}
              gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
            />

            <TopCard
              title="Total Merchants"
              value={summary.total_merchants || 0}
              subtitle="Active merchant partners"
              icon={<FiBox className="w-6 h-6" />}
              sparkData={merchantsOnboarding.slice(-8).map(d => ({ revenue: d.merchants }))}
              gradientClass="bg-gradient-to-br from-[#3B82F6] to-[#7C3AED]"
            />

            <TopCard
              title="Points Redeemed (30d)"
              value={summary.total_points_redeemed || 0}
              subtitle="Past 30 days"
              icon={<FiBarChart2 className="w-6 h-6" />}
              sparkData={pointsComparison.slice(-8).map(d => ({ revenue: d.pointsRedeemed }))}
              gradientClass="bg-gradient-to-br from-[#F97316] to-[#FFB020]"
            />

          </div>


          {/* Charts + lists */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left: Users growth line + merchants bar */}
            <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold">Users Growth (30 days)</h3>
                  <div className="text-sm text-gray-500">Daily active users</div>
                </div>
                <div className="text-sm text-gray-500">Range: 30 days</div>
              </div>

              <div style={{ height: 260 }} className="rounded p-2 bg-[#fff8f9]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={usersGrowth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke={BRAND} strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-1 gap-4">
                {/* Merchants onboarding */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <h4 className="text-sm font-semibold mb-2">Merchants Onboarding</h4>
                  <div style={{ height: 160 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={merchantsOnboarding}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="merchants" fill="#6C4AE5" barSize={12} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Transactions revenue */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <h4 className="text-sm font-semibold mb-2">Revenue Trend</h4>
                  <div style={{ height: 160 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#0b61ff" fill="#0b61ff10" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Payment donut + top lists */}
            <div className="bg-white p-4 rounded-xl shadow-sm space-y-4">
              <div>
                <h4 className="text-lg font-semibold">Payment Methods</h4>
                <div style={{ height: 200 }} className="mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={paymentMethods} dataKey="value" cx="50%" cy="50%" outerRadius={70} innerRadius={36} paddingAngle={4}>
                        {paymentMethods.map((entry, i) => <Cell key={i} fill={PAYMENT_COLORS[i % PAYMENT_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2">Top Merchants (by txns)</h4>
                <ul className="space-y-2">
                  {topMerchants
                    .map((m, idx) => (
                      <li key={m.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-sm font-medium">{idx + 1}</div>
                          <div>
                            <div className="font-medium">{m.name}</div>
                            <div className="text-xs text-gray-500">{Math.round(m.value)} transactions</div>
                          </div>
                        </div>
                        <div className="text-sm font-semibold">{Math.round(m.value)}</div>
                      </li>
                    ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2">Top Users (by points)</h4>
                <ul className="space-y-2">
                  {topUsers.map((u, idx) => (
                    <li key={u.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-sm font-medium">{idx + 1}</div>
                        <div>
                          <div className="font-medium">{u.name}</div>
                          <div className="text-xs text-gray-500">{u.value} pts</div>
                        </div>
                      </div>
                      <div className="text-sm font-semibold">{u.value}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Points Earned vs Redeemed (stacked bars) */}
          <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold">Points Earned vs Redeemed (Last 30 days)</h3>
                <div className="text-sm text-gray-500">Stacked bars — compare earned vs redeemed.</div>
              </div>
            </div>

            <div style={{ height: 260 }} className="rounded p-2 bg-[#fff8f9]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={pointsComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="pointsEarned" stackId="a" fill="#6C4AE5" />
                  <Bar dataKey="pointsRedeemed" stackId="a" fill="#EC3186" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <RevenueHeatmap
            series={heatmapData}
            onDaySelect={(date) => {
              setSelectedDate(date);
              console.log("Selected date:", date);
            }}
          />



          {/* Recent Transactions table */}
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">Recent Redemptions</h3>
                <div className="text-sm text-gray-500">Latest transactions across merchants.</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search user, merchant, id" className="px-3 py-2 border rounded pl-9" />
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="all">All Status</option>
                  <option value="success">Success</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>

            <div className="overflow-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">Txn ID</th>
                    <th className="p-3 text-left">User</th>
                    <th className="p-3 text-left">Merchant</th>
                    <th className="p-3 text-left">Amount</th>
                    <th className="p-3 text-left">Points</th>
                    <th className="p-3 text-left">Method</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedRedemptions.map((t) => (
                    <tr key={t.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium">#{t.id}</td>
                      <td className="p-3">{t.user}</td>
                      <td className="p-3">{t.merchant}</td>
                      <td className="p-3">{currency(t.amount)}</td>
                      <td className="p-3">{t.points}</td>
                      <td className="p-3">{t.method}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${t.status === "success"
                            ? "bg-green-100 text-green-800"
                            : t.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                            }`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td className="p-3">{t.date}</td>
                    </tr>
                  ))}
                </tbody>

              </table>
              {/* Pagination */}
              <div className="flex items-center justify-end gap-3 mt-4">

                {/* Prev button */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded border ${currentPage === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white hover:bg-gray-100"
                    }`}
                >
                  Prev
                </button>

                {/* Current Page Display */}
                <span className="text-sm font-medium text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>

                {/* Next button */}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded border ${currentPage === totalPages
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white hover:bg-gray-100"
                    }`}
                >
                  Next
                </button>

              </div>


            </div>

          </div>
        </>
      )}
    </div>
  );
}
export default AnalyticsDashboard;