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
<div className="min-h-screen pt-32 px-8 lg:px-12 pb-10 bg-gradient-to-br from-pink-50 via-white to-blue-50 relative overflow-hidden">

  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

  {/* Header */}
  <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">

    {/* Left */}
    <div>

      <span
        className="
        inline-flex
        items-center
        gap-2
        px-5
        py-2
        rounded-full
        bg-gradient-to-r
        from-pink-100
        via-purple-100
        to-blue-100
        text-[#EC3186]
        font-semibold
        "
      >
        <Gift size={18} />
        Redemption Analytics
      </span>

      <h1 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
        Redeem Dashboard
      </h1>

      <p className="mt-5 text-xl text-gray-500 max-w-3xl">
        Track redemptions, monitor customer reward activity, analyze trends,
        and manage promotions from one powerful dashboard.
      </p>

    </div>

    {/* Right */}
    <button
      onClick={handleExport}
      className="
      hidden
      md:flex
      items-center
      gap-2
      px-6
      py-3
      rounded-full
      bg-gradient-to-r
      from-pink-500
      via-purple-700
      to-blue-600
      text-white
      font-semibold
      shadow-xl
      hover:scale-105
      transition-all
      duration-300
      "
    >
      <Download size={18} />
      Export CSV
    </button>

  </div>

      {/* SUMMARY CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

  {/* Pending Approvals */}
  <div
    className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
    hover:shadow-purple-300/40
    hover:scale-[1.02]
    transition-all
    duration-300
    "
  >
    <div
      className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]
      p-6
      overflow-hidden
      "
    >
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-pink-400/10 rounded-full blur-3xl" />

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
        text-white
        shadow-xl
        mb-6
        "
      >
        <Clock size={30} />
      </div>

      <p className="text-gray-500 text-lg">Pending Approvals</p>

      <h2 className="text-4xl font-bold text-[#1e1b4b] mt-2">
        {summary?.pending_approvals || 0}
      </h2>
    </div>
  </div>

  {/* Total Redemptions */}
  <div
    className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
    hover:shadow-purple-300/40
    hover:scale-[1.02]
    transition-all
    duration-300
    "
  >
    <div
      className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]
      p-6
      overflow-hidden
      "
    >
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl" />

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
        text-white
        shadow-xl
        mb-6
        "
      >
        <Gift size={30} />
      </div>

      <p className="text-gray-500 text-lg">
        Total Redemptions Today
      </p>

      <div className="flex items-center gap-3 mt-2">
        <h2 className="text-4xl font-bold text-[#1e1b4b]">
          {summary?.total_redemptions_today || 0}
        </h2>
      </div>

      {/* <span className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-600 text-sm font-semibold">
        <ArrowUpRight className="w-4 h-4" />
        0% vs yesterday
      </span> */}
    </div>
  </div>

  {/* Active Promotions */}
  <div
    className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
    hover:shadow-purple-300/40
    hover:scale-[1.02]
    transition-all
    duration-300
    "
  >
    <div
      className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]
      p-6
      overflow-hidden
      "
    >
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-purple-400/10 rounded-full blur-3xl" />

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
        text-white
        shadow-xl
        mb-6
        "
      >
        <Sparkles size={30} />
      </div>

      <p className="text-gray-500 text-lg">
        Active Promotions
      </p>

      <h2 className="text-4xl font-bold text-[#1e1b4b] mt-2">
        {summary?.active_promotions || 0}
      </h2>
    </div>
  </div>

</div>

{/* CHART + AI */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

  {/* Chart */}
  <div
    className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
    lg:col-span-2
    "
  >
    <div
      className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]
      p-6
      overflow-hidden
      "
    >
      {/* Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />


      <h3 className="text-2xl font-bold text-[#1e1b4b] mb-6">
        7-Day Redemption Trends
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <XAxis
            dataKey="day"
            tick={{ fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis hide />

          <Tooltip />

          <CartesianGrid
            vertical={false}
            stroke="#e5e7eb"
            strokeDasharray="4 4"
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#EC3186"
            strokeWidth={4}
            dot={{
              r: 5,
              fill: "#EC3186",
              strokeWidth: 2,
              stroke: "#fff",
            }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>

    </div>
  </div>

  {/* AI Insight */}
  <div
    className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
    "
  >
    <div
      className="
      relative
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]
      p-6
      h-full
      flex
      flex-col
      justify-between
      overflow-hidden
      "
    >
      {/* Glow */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl" />

      <div>


        <div className="flex gap-4 items-start">

          <div
            className="
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-br
            from-yellow-400
            to-orange-500
            flex
            items-center
            justify-center
            shadow-lg
            text-white
            "
          >
            <AlertTriangle size={28} />
          </div>

          <div>

            <h3 className="text-2xl font-bold text-[#1e1b4b] mb-2">
              AI Insight
            </h3>

            <p className="text-gray-500 leading-7">
              Some rewards are performing below expectations. Launch a targeted
              promotion to increase customer engagement and redemption rates.
            </p>

          </div>

        </div>

      </div>

      <button
        className="
        mt-8
        w-full
        py-3
        rounded-2xl
        bg-gradient-to-r
        from-pink-500
        via-purple-700
        to-blue-600
        text-white
        font-semibold
        flex
        items-center
        justify-center
        gap-2
        shadow-xl
        hover:scale-[1.02]
        transition-all
        duration-300
        "
      >
        <PlusCircle className="w-5 h-5" />
        Create Promotion
      </button>

    </div>
  </div>

</div>

      {/* TABLE */}
<div
  className="
  mt-8
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  p-[1px]
  rounded-[30px]
  shadow-2xl
  "
>
  <div
    className="
    relative
    bg-white/95
    backdrop-blur-xl
    rounded-[30px]
    p-6
    overflow-hidden
    "
  >
    {/* Glow */}
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

    {/* Header */}
    <div className="flex justify-between flex-wrap gap-4 mb-6">

      <div>

        <h3 className="text-3xl font-bold text-[#1e1b4b]">
          Recent Redemptions
        </h3>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center text-black">

        <div className="relative">
          <Calendar className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="pl-10 pr-3 py-2 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <span className="text-gray-400">-</span>

        <div className="relative">
          <Calendar className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="pl-10 pr-3 py-2 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <button
          onClick={handleFilter}
          className="
          flex
          items-center
          gap-2
          px-4
          py-2
          rounded-xl
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          text-white
          font-medium
          shadow-lg
          hover:scale-105
          transition
          "
        >
          <Filter className="w-4 h-4" />
          Filter
        </button>

        <button
          onClick={handleExport}
          className="
          flex
          items-center
          gap-2
          px-4
          py-2
          rounded-xl
          border
          border-[#EC3186]
          text-[#EC3186]
          font-medium
          hover:bg-pink-50
          transition
          "
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>

      </div>
    </div>

    {/* Table */}
    <div className="overflow-x-auto rounded-2xl border border-purple-100">

      <table className="min-w-full">

        <thead>
          <tr className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white text-left">
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Reward</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Staff</th>
          </tr>
        </thead>

        <tbody>

          {loading ? (

            <tr>
              <td
                colSpan="5"
                className="text-center py-8 text-gray-500"
              >
                Loading...
              </td>
            </tr>

          ) : (

            redemptions.map((r, i) => (

              <tr
                key={i}
                className="border-b border-purple-100 hover:bg-pink-50 transition"
              >
                <td className="px-6 py-4 text-gray-600">
                  {new Date(r.redeemed_at).toLocaleString()}
                </td>

                <td className="px-6 py-4 font-medium text-[#1e1b4b]">
                  {r.customer_name}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {r.reward_name}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                    {r.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {r.staff_name}
                </td>
              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

    {/* Pagination */}
    <div className="flex justify-between items-center mt-8">

      <span className="text-gray-500 font-medium">
        Page {currentPage} of {totalPages}
      </span>

      <div className="flex gap-3">

        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="
          w-10
          h-10
          rounded-xl
          border
          border-purple-200
          flex
          items-center
          justify-center
          hover:bg-pink-50
          disabled:opacity-50
          "
        >
          <ChevronLeft className="w-5 h-5 text-[#EC3186]" />
        </button>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="
          w-10
          h-10
          rounded-xl
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          disabled:opacity-50
          "
        >
          <ChevronRight className="w-5 h-5" />
        </button>

      </div>

    </div>

  </div>
</div>
    </div>
  );
};

export default RedeemDashboard;
