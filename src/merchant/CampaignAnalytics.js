import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Download,
  Users,
  Activity,
  TrendingUp,
  DollarSign
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import { analyticsService } from "../services/analyticsService";


const CampaignAnalytics = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // -------------------- STATE --------------------
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------------------- API CALLS --------------------
  useEffect(() => {
    const fetchCampaignAnalytics = async () => {
      try {
        const [
          summaryRes,
          chartRes,
          comparisonRes,
        ] = await Promise.all([
          analyticsService.getCampaignSummary(),
          analyticsService.getCampaignChartData(),
          analyticsService.getCampaignComparison(),

        ]);

        console.log("✅ Campaign Summary:", summaryRes);
        console.log("✅ Campaign Chart:", chartRes);
        console.log("✅ Campaign Comparison:", comparisonRes);

        // Axios interceptor already returns data
        setSummary(summaryRes);
        setChartData(chartRes?.chart || []);
        setCampaigns(comparisonRes?.campaigns || []);
      } catch (error) {
        console.error("❌ Campaign Analytics Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaignAnalytics();
  }, []);

  // -------------------- FILTERED CAMPAIGNS --------------------
  const filteredCampaigns = campaigns.filter((c) =>
    c.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // -------------------- CSV EXPORT --------------------
  const handleDownloadCSV = async () => {
    try {
      const res = await analyticsService.exportCampaignCSV();

      const url = window.URL.createObjectURL(new Blob([res]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "campaign_analytics.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("❌ CSV Export Failed:", error);
    }
  };


  // -------------------- LOADING --------------------
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-white text-2xl">
        Loading Campaign Analytics...
      </div>
    );
  }

  // -------------------- KEY METRICS (FROM API) --------------------
  const keyMetrics = [
    {
      label: "Campaign Reach",
      value: summary?.campaign_reach ?? 0,
      change: summary?.reach_change,
      icon: <Users className="w-8 h-8 text-[#EC3186]" />,
    },
    {
      label: "Engagement Rate",
      value: `${summary?.engagement_rate ?? 0}%`,
      change: summary?.engagement_change,
      icon: <Activity className="w-8 h-8 text-[#EC3186]" />,
    },
    {
      label: "Conversion Rate",
      value: `${summary?.conversion_rate ?? 0}%`,
      change: summary?.conversion_change,
      icon: <TrendingUp className="w-8 h-8 text-[#EC3186]" />,
    },
    {
      label: "ROI",
      value: `${summary?.roi ?? 0}%`,
      change: summary?.roi_change,
      icon: <DollarSign className="w-8 h-8 text-[#EC3186]" />,
    },
  ];

  return (
    <div className="min-h-screen pt-32 px-8 lg:px-12 pb-10 bg-gradient-to-br from-pink-50 via-white to-blue-50 relative overflow-hidden">


      <main className="relative z-10 py-6">

        <div className="max-w-8xl mx-auto space-y-10">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            {/* Left */}
            <div>

              <h1 className="mt-6 text-4xl lg:text-5xl font-bold text-[#1e1b4b]">
                Campaign Performance
              </h1>

              <p className="mt-5 text-lg text-gray-500 max-w-3xl leading-8">
                Gain insights into your campaign performance and customer engagement.
              </p>

            </div>

            {/* Right */}
            <button
              onClick={handleDownloadCSV}
              icon={<Download size={20} />}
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
              Export Report
            </button>

          </div>

          {/* -------------------- SEARCH & FILTERS -------------------- */}
          <div
            className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[28px]
    shadow-2xl
    mb-8
  "
          >
            <div
              className="
      bg-white/95
      backdrop-blur-xl
      rounded-[28px]
      p-6
      relative
      overflow-hidden
    "
            >
              {/* Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

              <div className="relative flex flex-wrap items-center gap-4">

                {/* Search */}
                <div className="relative flex-grow">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#EC3186] w-6 h-6" />

                  <input
                    type="text"
                    placeholder="Search campaigns by name or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="
            w-full
            bg-white
            border
            border-purple-100
            rounded-2xl
            pl-14
            pr-4
            py-4
            text-lg
            text-[#1e1b4b]
            placeholder:text-gray-400
            focus:outline-none
            focus:ring-2
            focus:ring-pink-400
            transition-all
          "
                  />
                </div>

                {/* Action Buttons */}
                {/* 
      <div className="flex flex-nowrap items-center gap-3">
        <NeonGradientButton
          label="Program Type"
          className="px-8 py-4 text-xl whitespace-nowrap"
        />

        <NeonGradientButton
          label="Duration"
          className="px-8 py-4 text-xl whitespace-nowrap"
        />

        <NeonGradientButton
          label="Target Audience"
          className="px-8 py-4 text-xl whitespace-nowrap"
        />

        <NeonGradientButton
          label="Export CSV"
          onClick={handleDownloadCSV}
          icon={<Download size={20} />}
          className="px-8 py-4 text-xl whitespace-nowrap"
        />
      </div>
      */}

              </div>
            </div>
          </div>

          {/* -------------------- KEY METRICS -------------------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {keyMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[28px]
      shadow-2xl
      hover:shadow-purple-300/40
      hover:scale-[1.03]
      transition-all
      duration-300
      "
              >
                <div
                  className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[28px]
        p-6
        overflow-hidden
        h-full
        "
                >
                  {/* Glow */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 bg-pink-400/10 rounded-full blur-3xl"></div>

                  {/* Header */}
                  <div className="relative flex items-center justify-between">

                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-[#EC3186]">
                        {metric.label}
                      </p>
                    </div>

                    <div
                      className="
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            text-white
            flex
            items-center
            justify-center
            shadow-lg
            "
                    >
                      {metric.icon}
                    </div>

                  </div>

                  {/* Value */}
                  <div className="relative mt-6">

                    <h3 className="text-4xl font-bold text-[#1e1b4b]">
                      {metric.value}
                    </h3>

                    {metric.change !== undefined && (
                      <div
                        className={`mt-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${metric.change >= 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                          }`}
                      >
                        {metric.change >= 0 ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}

                        {metric.change > 0 ? "+" : ""}
                        {metric.change}%
                      </div>
                    )}

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* -------------------- CHART -------------------- */}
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
    overflow-hidden
    "
            >
              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl"></div>

              {/* Header */}
              <div className="relative flex items-center justify-between mb-6">

                <div>

                  <h2 className="mt-3 text-3xl font-bold text-[#1e1b4b]">
                    Engagement vs ROI Overview
                  </h2>
                </div>

              </div>

              {/* Chart */}
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#E5E7EB"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#6B7280" }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{ fill: "#6B7280" }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="engagement"
                    stroke="#EC3186"
                    strokeWidth={4}
                    dot={{ r: 5, fill: "#EC3186" }}
                    activeDot={{ r: 8 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="roi"
                    stroke="#4F46E5"
                    strokeWidth={4}
                    dot={{ r: 5, fill: "#4F46E5" }}
                  />
                </LineChart>
              </ResponsiveContainer>

            </div>
          </div>

          {/* -------------------- COMPARISON TABLE -------------------- */}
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
    overflow-hidden
    "
            >
              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl"></div>

              {/* Header */}
              <div className="relative flex items-center justify-between mb-6">

                <div>


                  <h2 className="mt-3 text-3xl font-bold text-[#1e1b4b]">
                    Campaign Comparison
                  </h2>
                </div>

              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border border-purple-100">

                <table className="w-full text-left">

                  <thead>
                    <tr className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50">

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Campaign
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Type
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Duration
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Reach
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Engagement
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        Conversion
                      </th>

                      <th className="px-5 py-4 text-[#EC3186] font-bold uppercase text-sm">
                        ROI
                      </th>

                    </tr>
                  </thead>

                  <tbody>

                    {filteredCampaigns.length > 0 ? (
                      filteredCampaigns.map((c, i) => (

                        <tr
                          key={i}
                          className="
                border-b
                border-purple-100
                hover:bg-gradient-to-r
                hover:from-pink-50
                hover:to-blue-50
                transition-all
                "
                        >

                          <td className="px-5 py-4 font-semibold text-[#1e1b4b]">
                            {c.name}
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {c.type}
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {c.duration}
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {c.reach}
                          </td>

                          <td className="px-5 py-4">
                            <span className="px-3 py-1 rounded-full bg-pink-100 text-[#EC3186] text-sm font-semibold">
                              {c.engagement}%
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                              {c.conversion}%
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                              {c.roi}%
                            </span>
                          </td>

                        </tr>

                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="7"
                          className="py-10 text-center text-gray-400 italic"
                        >
                          No campaigns found.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CampaignAnalytics;
