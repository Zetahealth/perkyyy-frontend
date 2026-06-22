import React, { useState, useEffect } from "react";
import {
    Users,
    Activity,
    AlertTriangle,
    Trophy,
    Download,
    Plus,
    Search,
    Eye,
    UserCheck,
    Gift,
    CalendarDays,
    Calendar,
    TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import CashierManageService from "../../services/merchantService/CashierManageService";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    LineChart,
    Line
} from "recharts";

const CashierManagement = () => {
    const navigate = useNavigate();

    const [cashiers, setCashiers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("today");

    const [leaderboard, setLeaderboard] = useState([]);
    const [activities, setActivities] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [peakHoursData, setPeakHoursData] = useState([]);
    const [redeemTrendData, setRedeemTrendData] = useState([]);
    const [cashierPerformanceData, setCashierPerformanceData] = useState([]);
    const [cashierPointsData, setCashierPointsData] = useState([]);
    /* -------------------------------
     Dummy Data (Replace with APIs)
    --------------------------------*/
    const [metrics, setMetrics] = useState({
        totalCashiers: 0,
        activeToday: 0,
        stampsToday: 0,
        cardsCompleted: 0,
        redeemsToday: 0,
        avgRedeems: 0,
    });

    // const cashiers = [
    //     {
    //         id: 1,
    //         name: "John Doe",
    //         email: "john@shop.com",
    //         phone: "+91 9876543210",
    //         status: "Active",
    //         today: 21,
    //         week: 140,
    //         month: 530,
    //         total: 2100,
    //         customers: 120,
    //         lastActive: "5 min ago",
    //         branch: "Main Branch",
    //     },
    //     {
    //         id: 2,
    //         name: "Maria Smith",
    //         email: "maria@shop.com",
    //         phone: "+91 9876541230",
    //         status: "Active",
    //         today: 15,
    //         week: 98,
    //         month: 430,
    //         total: 1800,
    //         customers: 90,
    //         lastActive: "10 min ago",
    //         branch: "City Branch",
    //     },
    // ];

    // const activities = [
    //     {
    //         time: "10:05 AM",
    //         cashier: "John",
    //         action: "Redeemed Reward",
    //         customer: "User #221",
    //         reward: "Free Coffee",
    //     },
    //     {
    //         time: "10:12 AM",
    //         cashier: "Maria",
    //         action: "Stamp Added",
    //         customer: "User #145",
    //         reward: "+1 Stamp",
    //     },
    // ];

    // const alerts = [
    //     "Cashier redeemed 40 rewards in 10 minutes",
    //     "Same user redeemed 10 times",
    //     "Redeems outside business hours",
    // ];

    // const leaderboard = [
    //     { name: "John", redeems: 530 },
    //     { name: "Maria", redeems: 430 },
    //     { name: "David", redeems: 398 },
    // ];

    // const cashierPerformanceData = cashiers.map((c) => ({
    //     name: c.name,
    //     redeems: c.month
    // }));

    // const peakHoursData = [
    //     { hour: "9AM", redeems: 20 },
    //     { hour: "10AM", redeems: 35 },
    //     { hour: "11AM", redeems: 50 },
    //     { hour: "12PM", redeems: 70 },
    //     { hour: "1PM", redeems: 65 },
    //     { hour: "2PM", redeems: 40 },
    //     { hour: "3PM", redeems: 30 },
    //     { hour: "4PM", redeems: 55 },
    //     { hour: "5PM", redeems: 60 },
    // ];

    // const redeemTrendData = [
    //     { day: "Mon", redeems: 120 },
    //     { day: "Tue", redeems: 160 },
    //     { day: "Wed", redeems: 140 },
    //     { day: "Thu", redeems: 200 },
    //     { day: "Fri", redeems: 260 },
    //     { day: "Sat", redeems: 300 },
    //     { day: "Sun", redeems: 220 },
    // ];
    /* -------------------------------
     Filters
    --------------------------------*/

    const filteredCashiers = cashiers.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );


    useEffect(() => {
        fetchCashiers();
        fetchSummary();
        fetchAnalytics();
    }, []);

    const fetchCashiers = async () => {
        try {
            setLoading(true);

            const user = JSON.parse(localStorage.getItem("currentUser"));
            const business_id = user?.business_id;

            const res = await CashierManageService.getCashiersByBusiness(business_id);

            console.log("🎯 Final Cashiers Data:", res);

            // API structure handle
            const formatted = res.cashiers.map((c) => ({
                id: c.id,
                name: c.full_name,
                email: c.email,
                phone: c.phone_number,
                status: c.status,                 // ✅ from API
                today: c.stamps_today,            // ✅ from API
                week: c.stamps_week,              // ✅ from API
                month: c.stamps_month,            // ✅ from API
                total: c.total_stamps,            // ✅ from API
                customers: c.customers_count,     // ✅ from API
                lastActive: c.last_active,        // ✅ from API
                branch: c.branch_name,            // ✅ from API
            }));

            setCashiers(formatted);

        } catch (err) {
            console.error("❌ Failed to load cashiers:", err);
        } finally {
            setLoading(false);
        }
    };

    const fetchSummary = async () => {
        try {
            const user = JSON.parse(localStorage.getItem("currentUser"));
            const business_id = user?.business_id;

            const res = await CashierManageService.getCashierSummary(business_id);

            console.log("📊 Summary Response:", res);

            // ✅ map API → UI
            setMetrics({
                totalCashiers: res.total_cashiers,
                activeToday: res.active_today,
                stampsToday: res.stamps_today,
                cardsCompleted: res.card_completed,
                redeemsToday: res.redeem_today,
                avgRedeems: res.avg_redemption_percentage,
            });

        } catch (err) {
            console.error("❌ Failed to fetch summary:", err);
        }
    };

    const fetchAnalytics = async () => {
        try {
            const user = JSON.parse(localStorage.getItem("currentUser"));
            const business_id = user?.business_id;

            // 🔥 Parallel API calls (BEST PRACTICE)
            const results = await Promise.allSettled([
                CashierManageService.getLeaderboard(business_id),
                CashierManageService.getRecentActivities(business_id),
                CashierManageService.getFraudAlerts(business_id),
                CashierManageService.getPeakHours(business_id),
                CashierManageService.getRedeemTrend(business_id),
                CashierManageService.getCashierPoints(business_id),
            ]);

            const [
                leaderboardRes,
                activityRes,
                fraudRes,
                peakRes,
                trendRes,
                pointsRes
            ] = results;

            console.log("🔥 All Analytics Data:", {
                leaderboardRes,
                activityRes,
                fraudRes,
                peakRes,
                trendRes,
                pointsRes
            });

            // ✅ Leaderboard
            const leaderboardData = leaderboardRes?.value || [];

            setLeaderboard(
                leaderboardData.map((c) => ({
                    name: c.cashier_name,        // ✅ FIX
                    redeems: c.total_redeemed,   // ✅ FIX
                }))
            );

            // ✅ Activities
            const activityData = activityRes?.value || [];

            const formattedActivities = activityData.flatMap((c) =>
                (c.transactions || []).map((t) => {
                    let action = "";
                    let reward = "";

                    if (t.stamps > 0) {
                        action = `Added ${t.stamps} stamp(s)`;
                    } else if (t.redeemed) {
                        action = "Redeemed reward";
                        reward = "Reward used";
                    }

                    return {
                        cashier: c.cashier_name,
                        action,
                        reward,
                        time: new Date(t.date).toLocaleString(),
                    };
                })
            );

            setActivities(formattedActivities);

            // ✅ Fraud Alerts
            setAlerts(
                fraudRes?.data?.map((f) => f.message) || []
            );

            // ✅ Peak Hours Chart
            // ✅ Peak Hours Chart
            const peakData =
                peakRes.status === "fulfilled"
                    ? peakRes?.value || []
                    : [];

            const formattedPeakHours = peakData.map((p) => {

                return {
                    hour: p.hour,
                    redeems: p.total_redeemed || 0,
                };
            });

            console.log("⏰ Peak Hours:", formattedPeakHours);

            setPeakHoursData(formattedPeakHours);

            const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

            const apiData = trendRes?.value || [];

            // Convert API array to map for easy lookup
            const dataMap = {};
            apiData.forEach((item) => {
                dataMap[item.day] = item.total_redeemed;
            });

            // Build full week data
            const fullWeekData = weekDays.map((day) => ({
                day,
                redeems: dataMap[day] || 0, // fill missing with 0
            }));

            setRedeemTrendData(fullWeekData);

            // ✅ Cashier Points / Stamps Issued
            const pointsData = pointsRes?.value || [];

            const formattedCashierPoints = pointsData.map((c) => {

                return {
                    name: c.cashier_name,
                    stamps: c.total_points_added || 0,
                };
            });

            console.log("📈 Cashier Points:", formattedCashierPoints);

            setCashierPointsData(formattedCashierPoints);
            // ✅ Cashier Performance Chart


            setCashierPerformanceData(
                leaderboardData.map((c) => ({
                    name: c.cashier_name,
                    redeems: c.total_redeemed || 0, // ✅ from leaderboard API
                }))
            );

        } catch (err) {
            console.error("❌ Failed to load analytics:", err);
        }
    };
    // ✅ Sum all cashier.today values
    const totalStampsToday = cashiers.reduce(
        (total, cashier) => total + Number(cashier.today || 0),
        0
    );

    console.log("🎯 Total Stamps Today:", totalStampsToday);


    return (
        <div className="p-6 space-y-8 mt-8  min-h-screen mx-8 ">
            {/* PAGE HEADER */}

            <div className="flex justify-between items-center pt-24">
                <div>
                    <h1 className="text-5xl font-bold text-[#1e1b4b]">
                        Cashier Management
                    </h1>

                    <p className="text-xl text-gray-600 mt-2">
                        Monitor cashier activity, redemptions and performance.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button className="
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
text-white
px-5 py-3
rounded-2xl
shadow-xl
flex items-center gap-2
">
                        <Download size={16} />
                        Export
                    </button>

                    <button className="
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
text-white
px-5 py-3
rounded-2xl
shadow-xl
flex items-center gap-2
">
                        <Plus size={16} />
                        Add Cashier
                    </button>
                </div>
            </div>

            {/* OVERVIEW METRICS */}

            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-4">

                <MetricCard
                    title="Total Cashiers"
                    value={metrics.totalCashiers}
                    icon={Users}
                />

                <MetricCard
                    title="Active Today"
                    value={metrics.activeToday}
                    icon={UserCheck}
                />

                <MetricCard
                    title="Stamps Today"
                    value={totalStampsToday}
                    icon={Gift}
                />


                <MetricCard
                    title="Cards Completed"
                    value={metrics.cardsCompleted}
                    icon={Trophy}
                />
                <MetricCard
                    title="Redeems Today"
                    value={metrics.redeemsToday}
                    icon={Gift}
                />


                <MetricCard
                    title="Avg Redeems"
                    value={metrics.avgRedeems}
                    icon={TrendingUp}
                />

            </div>
            {/* ANALYTICS DASHBOARD */}

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow">
                    {/* Cashier Performance Chart */}

                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Cashier Performance
                    </h3>

                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={cashierPerformanceData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="redeems" fill="#ec4899" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>


                {/* Peak Redeem Hours */}

                <div className="bg-white p-6 rounded-xl shadow">
                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Peak Redeem Hours
                    </h3>

                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={peakHoursData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="hour" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="redeems" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Weekly Redeem Trend */}

                <div className="bg-white p-6 rounded-xl shadow">
                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Weekly Redeem Trend
                    </h3>

                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={redeemTrendData}>
                            <CartesianGrid strokeDasharray="3 3" />

                            {/* X Axis (Day) */}
                            <XAxis
                                dataKey="day"
                                tickFormatter={(v) => v.slice(0, 3)} // Mon, Tue...
                            />

                            {/* Y Axis (Redeems count) */}
                            <YAxis allowDecimals={false} />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="redeems"
                                stroke="#7c3aed"
                                strokeWidth={3}
                                dot={{ r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">

                    <h3 className="text-xl font-semibold text-pink-600 mb-4">
                        Stamps Issued by Cashier
                    </h3>

                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={cashierPointsData} >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="stamps" fill="#7c3aed" />
                        </BarChart>
                    </ResponsiveContainer>

                </div>

            </div>


            {/* <div className="bg-white p-6 rounded-xl shadow">

                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Stamp Progress Distribution
                </h3>

                <div className="space-y-4">

                    {[
                        { label: "1-3 Stamps", value: 180 },
                        { label: "4-7 Stamps", value: 120 },
                        { label: "8-9 Stamps (Near Reward)", value: 65 }
                    ].map((item, i) => (

                        <div key={i}>

                            <div className="flex justify-between text-sm mb-1">
                                <span>{item.label}</span>
                                <span>{item.value}</span>
                            </div>

                            <div className="w-full bg-gray-200 h-3 rounded">
                                <div
                                    className="bg-pink-600 h-3 rounded"
                                    style={{ width: `${item.value / 2}%` }}
                                />
                            </div>

                        </div>

                    ))}

                </div>

            </div> */}

            {/* <div className="bg-white p-6 rounded-xl shadow">

                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Loyalty Funnel
                </h3>

                <ResponsiveContainer width="100%" height={220}>
                    <BarChart
                        data={[
                            { stage: "Customers Joined", value: 1000 },
                            { stage: "Stamps Collected", value: 780 },
                            { stage: "Cards Completed", value: 420 },
                            { stage: "Rewards Redeemed", value: 280 }
                        ]}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="stage" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#EC3186" />
                    </BarChart>
                </ResponsiveContainer>

            </div> */}



            {/* <div className="bg-white p-6 rounded-xl shadow">

                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Popular Rewards
                </h3>

                <ResponsiveContainer width="100%" height={220}>
                    <BarChart
                        data={[
                            { reward: "Free Coffee", count: 320 },
                            { reward: "Discount Coupon", count: 210 },
                            { reward: "Free Pastry", count: 150 }
                        ]}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="reward" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#EC3186" />
                    </BarChart>
                </ResponsiveContainer>

            </div> */}

            <div className="bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border border-purple-200
rounded-3xl p-4 rounded-lg">

                <p className="text-yellow-700 font-medium">

                    ⭐ 65 customers are 1 stamp away from a reward.
                    Consider sending a push notification or promotion.

                </p>

            </div>


            {/* <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Cashier Efficiency Scores
                </h3>

                <div className="grid md:grid-cols-3 gap-4">
                    {cashiers.map((c) => {
                        const score = Math.round((c.today / 30) * 100);

                        return (
                            <div key={c.id} className="bg-gray-50 p-4 rounded-lg">

                                <div className="flex justify-between mb-2">
                                    <span className="font-medium">{c.name}</span>
                                    <span className="text-pink-600 font-bold">{score}%</span>
                                </div>

                                <div className="w-full bg-gray-200 h-2 rounded">
                                    <div
                                        className="bg-pink-600 h-2 rounded"
                                        style={{ width: `${score}%` }}
                                    />
                                </div>

                            </div>
                        );
                    })}
                </div>
            </div> */}

            {/* <div className="bg-white p-6 rounded-xl shadow">

                <h3 className="text-xl font-semibold text-pink-600 mb-4">
                    Reward Redemption Distribution
                </h3>

                {[
                    { name: "Free Coffee", value: 320 },
                    { name: "Discount Coupon", value: 210 },
                    { name: "Free Pastry", value: 150 }
                ].map((r, i) => (
                    <div key={i} className="mb-3">

                        <div className="flex justify-between text-sm mb-1">
                            <span>{r.name}</span>
                            <span>{r.value}</span>
                        </div>

                        <div className="w-full bg-gray-200 h-2 rounded">
                            <div
                                className="bg-pink-600 h-2 rounded"
                                style={{ width: `${r.value / 4}%` }}
                            />
                        </div>

                    </div>
                ))}

            </div> */}

            {/* FILTERS */}
            <div className="flex flex-col md:flex-row gap-4 justify-between">

                <div className="flex items-center bg-white text-black rounded-lg px-4 py-2 shadow w-full md:w-2/3">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search cashier..."
                        className="ml-2 outline-none w-full"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    className="bg-white px-4 py-2 text-black rounded-lg shadow md:w-48"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                </select>

            </div>

            {/* CASHIER TABLE */}
            {loading ? (
                <p className="text-center py-10">Loading cashiers...</p>
            ) : (
                <div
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
      overflow-x-auto
    "
                    >

                        <table className="w-full text-md">
                            <thead className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 text-black align-left">
                                <tr>
                                    <th className="p-3 ">Cashier</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Today</th>
                                    <th>Week</th>
                                    <th>Month</th>
                                    <th>Total</th>
                                    <th>Customers</th>
                                    <th>Last Active</th>
                                    <th>Branch</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody className="text-center">
                                {filteredCashiers.map((cashier) => (
                                    <tr key={cashier.id} className="border-t text-gray-600">

                                        <td className="p-3 font-medium">{cashier.name}</td>

                                        <td>{cashier.email}</td>

                                        <td>
                                            <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded">
                                                {cashier.status}
                                            </span>
                                        </td>

                                        <td>{cashier.today}</td>
                                        <td>{cashier.week}</td>
                                        <td>{cashier.month}</td>
                                        <td>{cashier.total}</td>
                                        <td>{cashier.customers}</td>
                                        <td>{cashier.lastActive}</td>
                                        <td>{cashier.branch}</td>

                                        <td>
                                            <button
                                                onClick={() =>
                                                    navigate(`/merchant/cashiers/${cashier.id}`)
                                                }
                                                className="text-blue-600"
                                            >
                                                <Eye size={18} />
                                            </button>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            {/* ANALYTICS + ALERTS */}

            <div className="grid md:grid-cols-3 gap-6 items-stretch">

                {/* Leaderboard */}

                <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 p-[1px] rounded-3xl shadow-2xl">
                    <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl h-full">

                        <div className="flex items-center gap-3 mb-5">
                            <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-3 rounded-2xl shadow-lg">
                                <Trophy size={28} className="text-white" />
                            </div>

                            <h3 className="font-bold text-2xl text-[#1e1b4b]">
                                Top Cashiers
                            </h3>
                        </div>

                        <div className="space-y-4 text-[#1e1b4b]">
                            {leaderboard.map((c, i) => (
                                <div key={i}>

                                    <div className="flex justify-between text-sm font-medium mb-1">
                                        <span>{i + 1}. {c.name}</span>
                                        <span>{c.redeems}</span>
                                    </div>

                                    <div className="w-full bg-gray-200 h-2 rounded-full">
                                        <div
                                            className="h-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600"
                                            style={{ width: `${(c.redeems / 600) * 100}%` }}
                                        />
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Activity Logs */}

                <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 p-[1px] rounded-3xl shadow-2xl">
                    <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl h-full">

                        <div className="flex items-center gap-3 mb-5">
                            <div className="bg-gradient-to-br from-blue-500 to-purple-700 p-3 rounded-2xl shadow-lg">
                                <Activity size={28} className="text-white" />
                            </div>

                            <h3 className="font-bold text-2xl text-[#1e1b4b]">
                                Recent Activity
                            </h3>
                        </div>
                        <div className="space-y-3 text-sm text-black">
                            {activities.map((a, i) => (
                                <div
                                    key={i}
                                    className="
    bg-gradient-to-r
    from-pink-50
    via-purple-50
    to-blue-50
    border border-purple-100
    rounded-2xl
    p-3
  "
                                >
                                    <div className="font-semibold text-[#1e1b4b]">
                                        {a.cashier}
                                    </div>

                                    <div className="text-gray-600">
                                        {a.action} • {a.reward}
                                    </div>

                                    <div className="text-xs text-gray-400">
                                        {a.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Fraud Alerts */}
                <div className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 p-[1px] rounded-3xl shadow-2xl">
                    <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl h-full">

                        <div className="flex items-center gap-3 mb-5">
                            <div className="bg-gradient-to-br from-red-500 to-pink-500 p-3 rounded-2xl shadow-lg">
                                <AlertTriangle size={28} className="text-white" />
                            </div>

                            <h3 className="font-bold text-2xl text-[#1e1b4b]">
                                Fraud Alerts
                            </h3>
                        </div>

                        <div className="space-y-3 text-sm">
                            {alerts.map((alert, i) => (
                                <div
                                    key={i}
                                    className="
    bg-gradient-to-r
    from-red-50
    via-pink-50
    to-purple-50
    border border-red-100
    rounded-2xl
    p-3
    text-red-600
    font-medium
  "
                                >
                                    ⚠ {alert}
                                </div>

                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

/* -----------------------------
 Metric Card Component
------------------------------*/

const MetricCard = ({ title, value, icon: Icon }) => (
    <div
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
        <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl">

            <div className="flex justify-between items-center">

                <span className="text-[#1e1b4b] text-lg font-bold">
                    {title}
                </span>

                <div
                    className="
            bg-gradient-to-br
            from-pink-500
            to-purple-700
            p-3
            rounded-2xl
          "
                >
                    <Icon className="text-white" size={24} />
                </div>

            </div>

            <h3 className="text-3xl font-bold text-[#1e1b4b] mt-4">
                {value}
            </h3>

        </div>
    </div>
);

export default CashierManagement;