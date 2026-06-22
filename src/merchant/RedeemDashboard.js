import React, { useEffect, useState } from "react";
import merchantStampsService from "../services/merchantStampsService";

import {
  ArrowUpRight,
  AlertTriangle,
  Filter,
  Download,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Gift,
  Sparkles
} from "lucide-react";


import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ITEMS_PER_PAGE = 6;

const RedeemDashboard = () => {
  /* =======================
     STATE
  ======================= */
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [redemptions, setRedemptions] = useState([]);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  /* =======================
     INITIAL LOAD
  ======================= */
  useEffect(() => {
    loadSummary();
    loadChart();
    loadRedemptions(currentPage);
  }, [currentPage]);

  /* =======================
     API CALLS
  ======================= */
  const loadSummary = async () => {
    try {
      const res = await merchantStampsService.getRedeemSummary();
      setSummary(res);
    } catch (err) {
      console.error(err);
    }
  };

  const loadChart = async () => {
    try {
      const res = await merchantStampsService.getRedeemGraph();

      console.log("GRAPH RESPONSE:", res);

      // ✅ FIX: extract array
      const graph = Array.isArray(res?.graph) ? res.graph : [];

      // ✅ Map API keys to chart keys
      const formatted = graph.map((item) => ({
        day: new Date(item.date).toLocaleDateString("en-US", {
          weekday: "short",
        }),
        value: item.count,
      }));

      setChartData(formatted);
    } catch (err) {
      console.error(err);
      setChartData([]);
    }
  };


  const loadRedemptions = async (page) => {
    try {
      setLoading(true);
      const res = await merchantStampsService.getRecentRedemptions(
        page,
        ITEMS_PER_PAGE
      );

      setRedemptions(res?.recent_redemptions || []);

      setTotalPages(res.meta?.total_pages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     FILTER
  ======================= */
  const handleFilter = async () => {
    if (!startDate || !endDate) return;

    try {
      setLoading(true);
      const res = await merchantStampsService.filterRedemptions(
        startDate,
        endDate
      );
      setRedemptions(res?.recent_redemptions || []);
      setTotalPages(1);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     EXPORT CSV
  ======================= */
  const handleExport = async () => {
    try {
      const res = await merchantStampsService.exportRedeemCSV();

      const blob = new Blob([res], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "redemptions.csv";
      a.click();
    } catch (err) {
      console.error(err);
    }
  };

  /* =======================
     RENDER
  ======================= */
  return (
    <div className="p-16 min-h-screen pt-32">
      {/* HEADER */}
      <div>
        <h1 className="text-5xl font-bold text-white pt-4">
          Redeem Dashboard
        </h1>
        <p className="text-gray-400 text-lg">
          Track and analyze your redemption activity efficiently.
        </p>
      </div>

      {/* SUMMARY CARDS */}
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

        {/* Pending Approvals */}
        <div className="relative bg-white p-6 rounded-2xl shadow-sm">
          <Clock className="absolute top-4 right-4 text-wite w-16 h-16 p-1 bg-[#EC3186] rounded-xl opacity-70" />

          <p className="text-gray-500 text-lg">Pending Approvals</p>
          <h2 className="text-3xl text-[#EC3186] font-bold mt-2">
            {summary?.pending_approvals || 0}
          </h2>
        </div>


        {/* Total Redemptions */}
        <div className="relative bg-white p-6 rounded-2xl shadow-sm">
          <Gift className="absolute top-4 right-4 text-wite w-16 h-16 p-1 bg-[#EC3186] rounded-xl opacity-70" />

          <p className="text-gray-500 text-lg">
            Total Redemptions Today
          </p>

          <div className="flex items-center gap-2 m-2">
            <h2 className="text-3xl text-[#EC3186] font-bold">
              {summary?.total_redemptions_today || 0}
            </h2>
          </div>

          <span className="text-green-500 text-sm flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" />
            0% vs yesterday
          </span>
        </div>


        {/* Active Promotions */}
        <div className="relative bg-white p-6 rounded-2xl shadow-sm">
          <Sparkles className="absolute top-4 right-4 text-wite w-16 h-16 p-1 bg-[#EC3186] rounded-xl opacity-70" />

          <p className="text-gray-500 text-lg">Active Promotions</p>
          <h2 className="text-3xl text-[#EC3186] font-bold m-2">
            {summary?.active_promotions || 0}
          </h2>
        </div>

      </div>

      {/* CHART + AI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">
            7-Day Redemption Trends
          </h3>

          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <XAxis dataKey="day" />
              <YAxis hide />
              <Tooltip />
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#EC3186"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>

          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-3">AI Insight</h3>
            <div className="flex gap-3">
              <AlertTriangle className="text-yellow-500 w-10 h-10" />
              <p className="text-gray-500">
                Some rewards are underperforming. Consider running
                promotions.
              </p>
            </div>
          </div>
          <button className="mt-6 bg-[#EC3186] text-white py-2 rounded-xl flex items-center justify-center gap-2">
            <PlusCircle className="w-4 h-4" />
            Create Promotion
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-2xl text-black shadow-sm mt-8">
        <div className="flex justify-between flex-wrap gap-4 mb-4">
          <h3 className="text-2xl font-semibold text-[#EC3186]">
            Recent Redemptions
          </h3>

          <div className="flex gap-3 items-center">
            <Calendar className="w-4 h-4" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border px-2 py-1 rounded-lg"
            />
            <span>-</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border px-2 py-1 rounded-lg"
            />

            <button
              onClick={handleFilter}
              className="flex items-center gap-2 border px-3 py-1.5 rounded-lg"
            >
              <Filter className="w-4 h-4" /> Filter
            </button>

            <button
              onClick={handleExport}
              className="flex items-center gap-2 border px-3 py-1.5 rounded-lg"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th>Date</th>
              <th>Customer</th>
              <th>Reward</th>
              <th>Status</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  Loading...
                </td>
              </tr>
            ) : (
              redemptions.map((r, i) => (
                <tr key={i} className="border-b">
                  <td>{new Date(r.redeemed_at).toLocaleString()}</td>
                  <td>{r.customer_name}</td>
                  <td>{r.reward_name}</td>
                  <td>
                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                      {r.status}
                    </span>
                  </td>
                  <td>{r.staff_name}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-between mt-6 text-sm">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="border px-3 py-1 rounded-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="border px-3 py-1 rounded-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedeemDashboard;
