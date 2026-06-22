import React, { useEffect, useState } from "react";
import { Filter, Download } from "lucide-react";
// import {
//     LineChart,
//     Line,
//     Area,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     Tooltip,
//     ResponsiveContainer,
//     Legend,
// } from "recharts";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";
import { useNavigate } from "react-router-dom";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import { analyticsService } from "../../services/analyticsService";
import merchantDashboardService from "../../services/merchantService/merchantDashboardService";

const Analytics = () => {
    const navigate = useNavigate();

    // -------------------- STATE --------------------
    const [summary, setSummary] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);

    const getBusinessId = () => {
        try {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
            const perkyyyUser = JSON.parse(localStorage.getItem("perkyyy_user") || "{}");

            return (
                currentUser?.business_id ||
                perkyyyUser?.user?.business_id ||
                localStorage.getItem("businessId")
            );
        } catch {
            return null;
        }
    };

    // -------------------- API CALLS --------------------
    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                setLoading(true);

                const userData = JSON.parse(localStorage.getItem("currentUser"));
                if (!userData?.id) {
                    console.error("❌ No user ID");
                    return;
                }

                const userId = userData.id;

                // =========================
                // ✅ 1. DASHBOARD (SUMMARY)
                // =========================
                const dashboardRes = await merchantDashboardService.getDashboard(userId);
                const dashboard = dashboardRes?.data || dashboardRes;

                setSummary({
                    total_generated: dashboard?.total_stamps_created || 0,
                    total_redeemed: dashboard?.total_redemptions_count || 0,
                    redemption_rate:
                        dashboard?.total_stamps_created > 0
                            ? Math.round(
                                (dashboard.total_redemptions_count /
                                    dashboard.total_stamps_created) *
                                100
                            )
                            : 0,
                });
                // =========================
                // ✅ 3. TEMPLATES (🔥 MAIN FIX)
                // =========================
                const templatesRes = await analyticsService.getPopularTemplates();
                console.log("🔥 TEMPLATE API:", templatesRes);

                const templatesData = templatesRes?.templates || [];

                const total = templatesData.reduce((sum, t) => sum + (t.count || 0), 0);

                const formattedTemplates = templatesData.map((t) => ({
                    name: t.name === "Unknown" ? "Other Cards" : t.name,
                    percentage:
                        total > 0 ? Math.round((t.count / total) * 100) : 0,
                }));

                console.log("✅ FINAL TEMPLATES:", formattedTemplates);

                setTemplates(formattedTemplates);

                // =========================
                // ✅ 4. STORES
                // =========================
                const storeRes = await analyticsService.getRedemptionByStore();
                console.log("🔥 STORE API:", storeRes);

                const storeObj = storeRes?.stores || {};

                const formattedStores = Object.entries(storeObj).map(
                    ([name, count]) => ({
                        store_name: name,
                        redemptions: count,
                    })
                );

                setStores(formattedStores);

                // =========================
                // ✅ 2. CHART DATA
                // =========================
                const businessId = getBusinessId();

                const chartRes = await analyticsService.getChartData(businessId);
                const chart = chartRes?.chart || [];

                const weeklyData = [];
                let temp = [];

                chart.forEach((item, index) => {
                    temp.push(item);

                    if (temp.length === 7 || index === chart.length - 1) {
                        const startDate = new Date(temp[0].date);
                        const endDate = new Date(temp[temp.length - 1].date);

                        weeklyData.push({
                            date: `${startDate.toLocaleString("en-IN", {
                                month: "short",
                            })} ${startDate.getDate()} - ${endDate.getDate()}`,
                            generated: temp.reduce((sum, d) => sum + d.created, 0),
                            redeemed: temp.reduce((sum, d) => sum + d.redeemed, 0),
                        });

                        temp = [];
                    }
                });

                setChartData(weeklyData);



            } catch (error) {
                console.error("❌ Analytics Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);


    // -------------------- CSV EXPORT --------------------
    const handleExportCSV = async () => {
        try {
            const res = await analyticsService.exportCSV();

            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "stamp-analytics.csv");
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("❌ CSV Export Failed:", error.message);
        }
    };

    // -------------------- LOADING --------------------
    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center text-white text-2xl">
                Loading Analytics...
            </div>
        );
    }

    return (
        <div className="min-h-screen text-white font-sans pt-32 relative overflow-hidden">
            <main className="px-12 pb-16 relative z-10">

                {/* -------------------- HEADER -------------------- */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-5xl text-[#1e1b4b] font-bold mb-2">
                            Stamp Analytics
                        </h2>

                        <p className="text-gray-600 text-xl">
                            Track stamp generation, redemption trends and customer engagement.
                        </p>
                        <div className="flex gap-4 mt-2">
                            {/* <button className="px-4 py-1 rounded-md border-2 border-white text-white font-semibold text-2xl">
                                Overview
                            </button>
                            <button
                                className="px-8 py-1 rounded-md bg-gray-100 text-[#EC3186] font-semibold text-2xl"
                                onClick={() => navigate("/campaignAnalytics")}
                            >
                                Details
                            </button> */}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <NeonGradientButton
                            label="Filter"
                            icon={<Filter size={24} />}
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            className="px-2 py-4 text-2xl"
                        />

                        <NeonGradientButton
                            label="Scan Data"
                            icon={<Download size={20} />}
                            onClick={handleExportCSV}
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

                {/* -------------------- METRICS -------------------- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <MetricCard
                        title="Total Stamps Generated"
                        value={summary?.total_generated ?? 0}
                        trend={summary?.generated_change}
                    />
                    <MetricCard
                        title="Stamps Redeemed"
                        value={summary?.total_redeemed ?? 0}
                        trend={summary?.redeemed_change}
                    />
                    <MetricCard
                        title="Redemption Rate"
                        value={`${summary?.redemption_rate ?? 0}%`}
                        trend={summary?.rate_change}
                    />
                </div>

                {/* -------------------- CHART -------------------- */}
             <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600
                p-[1px] rounded-3xl shadow-2xl mb-8">

  <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">
                   <h4 className="text-[#1e1b4b] text-2xl font-bold mb-4"></h4>
              <div
  className="
    bg-gradient-to-br
    from-pink-50
    via-purple-50
    to-blue-50
    border border-purple-100
    rounded-2xl
    p-4
  "
>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart
                                data={chartData}
                                margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
                                barCategoryGap="25%"
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#e5e7eb"
                                />

                                <XAxis
                                    dataKey="date"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip />

                                <Legend
                                    verticalAlign="top"
                                    align="left"
                                    iconType="rect"
                                />

                                <Bar
                                    dataKey="generated"
                                    name="Issued"
                                   fill="#ec4899"
                                    radius={[4, 4, 0, 0]}
                                    barSize={14}
                                />

                                <Bar
                                    dataKey="redeemed"
                                    name="Redeemed"
                                  fill="#7c3aed"
                                    radius={[4, 4, 0, 0]}
                                    barSize={14}
                                />
                            </BarChart>
                        </ResponsiveContainer>

                    </div>
                </div>
                </div>

                {/* -------------------- BOTTOM SECTION -------------------- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Popular Templates */}
                  <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600
                p-[1px] rounded-3xl shadow-2xl">

  <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">
                        <h4 className="text-[#1e1b4b] text-xl font-bold">
                            Popular Stamp Templates
                        </h4>

                       <div
  className="
    bg-gradient-to-br
    from-pink-50
    via-purple-50
    to-blue-50
    border border-purple-100
    p-4
    rounded-2xl
  "
>
                            {templates.map((t, i) => (
                                <div key={i} className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600">{t.name}</span>
                                        <span className="text-gray-600">{t.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-white rounded-full h-2">
                                        <div
  className="h-2 rounded-full bg-gradient-to-r
             from-pink-500
             via-purple-700
             to-blue-600"
                                            style={{ width: `${t.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    </div>

                    {/* Redemption by Store */}
                    {/* <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <h4 className="text-[#EC3186] text-xl font-semibold mb-4">
                            Redemption by Location
                        </h4>

                        <div className="grid grid-cols-2 gap-4 text-center text-gray-600">
                            {stores.map((s, i) => (
                                <div key={i} className="p-4 border rounded-lg">
                                    {s.store_name}
                                    <div className="font-bold text-lg">{s.redemptions}</div>
                                </div>
                            ))}
                        </div>
                    </div> */}

                </div>
            </main>
        </div>
    );
};

// -------------------- REUSABLE METRIC CARD --------------------
const MetricCard = ({ title, value, trend }) => (
    <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600
                p-[1px] rounded-3xl shadow-2xl">

        <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">

            <p className="text-[#1e1b4b] text-xl font-bold">
                {title}
            </p>

            <h3 className="text-4xl font-bold text-[#1e1b4b] mt-3">
                {value}
            </h3>

            {trend !== undefined && (
                <p
                    className={`mt-2 font-medium ${trend >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                >
                    {trend > 0 ? "+" : ""}
                    {trend}% vs last month
                </p>
            )}

        </div>
    </div>
);


export default Analytics;
