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
    <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-32 px-12 relative overflow-hidden">
      <main className="px-4 py-6 space-y-10 relative z-10">
        <div className="max-w-8xl mx-auto space-y-8">

          {/* -------------------- HEADER -------------------- */}
          <div>
            <h1 className="text-4xl font-bold text-white">
              Campaign Performance Analytics
            </h1>
            <p className="text-white text-lg max-w-lg mt-1">
              Analyze the effectiveness of your loyalty campaigns with detailed
              metrics, comparisons, and insights.
            </p>
          </div>

          {/* -------------------- SEARCH & FILTERS -------------------- */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-3 text-[#EC3186] w-8 h-8" />
              <input
                type="text"
                placeholder="Search campaigns by name or ID"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-200 text-lg text-black rounded-lg pl-16 py-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            <div className="flex flex-nowrap items-center gap-3">
              <NeonGradientButton
                label="Program  Type"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="px-8 py-4 text-xl whitespace-nowrap"
              />
              <NeonGradientButton
                label="Duration"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="px-8 py-4 text-xl whitespace-nowrap"
              />
              <NeonGradientButton
                label="Target Audience"
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="px-8 py-4 text-xl whitespace-nowrap"
              />
              <NeonGradientButton
                label="Export CSV"
                onClick={handleDownloadCSV}
                icon={<Download size={20} />}
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                className="px-8 py-4 text-xl whitespace-nowrap"
              />
            </div>
          </div>

          {/* -------------------- KEY METRICS -------------------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition-transform hover:scale-105"
              >
                {/* ICON + LABEL */}
                <div className="flex items-center justify-between">
                  <p className="text-[#EC3186] text-lg font-semibold">
                    {metric.label}
                  </p>
                  {metric.icon}
                </div>

                {/* VALUE + CHANGE */}
                <div className="flex items-end justify-between mt-3">
                  <h3 className="text-3xl font-bold text-[#EC3186]">
                    {metric.value}
                  </h3>

                  {metric.change !== undefined && (
                    <div
                      className={`flex items-center text-xl font-medium ${metric.change >= 0 ? "text-green-600" : "text-red-500"
                        }`}
                    >
                      {metric.change >= 0 ? (
                        <ArrowUpRight className="w-6 h-6 mr-1" />
                      ) : (
                        <ArrowDownRight className="w-6 h-6 mr-1" />
                      )}
                      {metric.change > 0 ? "+" : ""}
                      {metric.change}%
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* -------------------- CHART -------------------- */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-2xl font-semibold text-[#EC3186] mb-6">
              Engagement vs ROI Overview
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="engagement"
                  stroke="#EC3186"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="roi"
                  stroke="#fcd600"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>

          </div>

          {/* -------------------- COMPARISON TABLE -------------------- */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-semibold text-[#EC3186] mb-6">
              Campaign Comparison
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-gray-700 text-lg">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 uppercase">
                    <th className="py-2 px-3">Campaign Name</th>
                    <th className="py-2 px-3">Type</th>
                    <th className="py-2 px-3">Duration</th>
                    <th className="py-2 px-3">Reach</th>
                    <th className="py-2 px-3">Engagement</th>
                    <th className="py-2 px-3">Conversion</th>
                    <th className="py-2 px-3">ROI</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCampaigns.length > 0 ? (
                    filteredCampaigns.map((c, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="py-2 px-3 font-medium text-gray-800">
                          {c.name}
                        </td>
                        <td className="py-2 px-3">{c.type}</td>
                        <td className="py-2 px-3">{c.duration}</td>
                        <td className="py-2 px-3">{c.reach}</td>
                        <td className="py-2 px-3">{c.engagement}%</td>
                        <td className="py-2 px-3">{c.conversion}%</td>
                        <td className="py-2 px-3">{c.roi}%</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        className="text-center py-6 text-gray-400 italic"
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
      </main>
    </div>
  );
};

export default CampaignAnalytics;
