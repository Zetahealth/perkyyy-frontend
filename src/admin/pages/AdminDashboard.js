// src/admin/pages/AdminDashboard.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import highcharts3d from "highcharts/highcharts-3d";

// react-icons
import {
    FiUsers,
    FiBarChart,
    FiGift,
    FiGrid,
    FiClipboard,
    FiUserPlus,
    FiUserCheck,
    FiSettings,
    FiChevronRight,
    FiActivity,
} from "react-icons/fi";

// recharts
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
    BarChart,
    Bar,
    AreaChart,
    Area,
} from "recharts";

import adminService from "../../services/adminService";

// dummy redemption
const redemptionData = [
    { name: "Category A", value: 400 },
    { name: "Category B", value: 300 },
    { name: "Category C", value: 300 },
];
const RE_COLORS = ["#EC3186", "#0B61FF", "#FFB020"];

export default function AdminDashboard() {
    const navigate = useNavigate();

    // ------------------------------
    // API USERS STATE
    // ------------------------------
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await adminService.getAllUsers();
            setUsers(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Users fetch error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // -------------------------------------------------
    // COMPUTED VALUES FROM USERS API
    // -------------------------------------------------
    const totalUsers = users.length;
    const merchantCount = users.filter(u => u.role === "merchant").length;
    const cashierCount = users.filter(u => u.role === "cashier").length;

    // from user choice:
    // const pendingApprovals = 10;
    const todaysTransactions = 123;
    const activePrograms = merchantCount; // linked to merchant count

    // Admin overview object (used in UI)
    const overview = {
        users: totalUsers,
        merchants: merchantCount,
        cashiers: cashierCount,
        activePrograms,
        // pendingApprovals,
        todaysTransactions,
    };

    // -------------------------------------------------
    // SPARKLINE TREND GENERATORS
    // -------------------------------------------------
    function generateUpwardTrend(base) {
        return Array.from({ length: 14 }).map((_, i) => ({
            revenue: base + i * Math.round(base * 0.1) + Math.round(Math.random() * 10)
        }));
    }

    function generateWavyTrend(base) {
        return Array.from({ length: 14 }).map((_, i) => ({
            revenue: base + Math.round(Math.sin(i * 0.8) * base * 0.5) + Math.round(Math.random() * 8)
        }));
    }

    function generateSpikeTrend(base) {
        return Array.from({ length: 14 }).map(() => ({
            revenue: base + Math.round((Math.random() - 0.5) * base * 1.5)
        }));
    }

    function generateDipRiseTrend(base) {
        return Array.from({ length: 14 }).map((_, i) => ({
            revenue: base + (i < 7 ? -i * 5 : (i - 7) * 7) + Math.round(Math.random() * 10)
        }));
    }

    const usersTrend = generateUpwardTrend(Math.max(1, Math.round(overview.users / 20)));
    const merchantsTrend = generateWavyTrend(Math.max(1, Math.round(overview.merchants / 20)));
    const cashiersTrend = generateSpikeTrend(Math.max(1, Math.round(overview.cashiers / 20)));
    const programsTrend = generateDipRiseTrend(Math.max(1, Math.round(overview.activePrograms / 20)));

    // dummy memberData
    // const memberData = [
    //     { name: "Jan", value: 120 },
    //     { name: "Feb", value: 240 },
    //     { name: "Mar", value: 360 },
    //     { name: "Apr", value: 480 },
    //     { name: "May", value: 720 },
    //     { name: "Jun", value: 680 },
    //     { name: "Jul", value: 900 },
    //     { name: "Aug", value: 1100 },
    // ];

    // const merchantActivity = [
    //     { name: "Week 1", value: 30 },
    //     { name: "Week 2", value: 45 },
    //     { name: "Week 3", value: 60 },
    //     { name: "Week 4", value: 40 },
    // ];

    const userGrowthData = useMemo(() => {
        const monthlyCounts = {};

        users.forEach((user) => {
            if (!user.created_at) return;

            const date = new Date(user.created_at);

            const monthYear = date.toLocaleString("default", {
                month: "short",
                year: "2-digit",
            });

            monthlyCounts[monthYear] = (monthlyCounts[monthYear] || 0) + 1;
        });

        return Object.entries(monthlyCounts).map(([name, value]) => ({
            name,
            value,
        }));
    }, [users]);

    const newUsers30Days = users.filter((user) => {
        const created = new Date(user.created_at);
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        return created >= thirtyDaysAgo;
    }).length;

    const activeUsers = users.filter(
        (user) => user.status === "active"
    ).length;


    const merchantActivity = useMemo(() => {
        const monthlyCounts = {};

        users
            .filter(user => user.role === "merchant")
            .forEach(merchant => {
                if (!merchant.created_at) return;

                const month = new Date(merchant.created_at).toLocaleString(
                    "default",
                    { month: "short" }
                );

                monthlyCounts[month] = (monthlyCounts[month] || 0) + 1;
            });

        const monthOrder = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        return monthOrder
            .filter(month => monthlyCounts[month])
            .map(month => ({
                name: month,
                value: monthlyCounts[month],
            }));
    }, [users]);


    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const merchants30Days = users.filter(
        user =>
            user.role === "merchant" &&
            user.created_at &&
            new Date(user.created_at) >= thirtyDaysAgo
    ).length;

    const users30Days = users.filter(
        user =>
            user.role === "user" &&
            user.created_at &&
            new Date(user.created_at) >= thirtyDaysAgo
    ).length;

    const pendingMerchantApprovals = users.filter(
        user =>
            user.role === "merchant" &&
            user.status === "pending"
    ).length;


    const rolesData = [
        { name: "User", value: users.filter(u => u.role === "user").length },
        { name: "Merchant", value: users.filter(u => u.role === "merchant").length },
        { name: "Cashier", value: users.filter(u => u.role === "cashier").length },
        { name: "Admin", value: users.filter(u => u.role === "admin").length },
    ];

    const roleDonutOptions = useMemo(() => {
        const data = rolesData.map(r => ({
            name: r.name,
            y: r.value
        }));

        return {
            chart: {
                type: "pie",
                options3d: {
                    enabled: true,
                    alpha: 35
                }
            },

            title: {
                useHTML: true,
                text: `<div style="font-size:32px;font-weight:700;">${totalUsers}</div>`,
                verticalAlign: "middle",
                x: 10,
                y: 30
            },

            plotOptions: {
                pie: {
                    innerSize: 120,
                    depth: 70,
                    dataLabels: {
                        enabled: true,
                        formatter: function () {
                            return `${this.point.name}<br/><b>${this.y}</b>`;
                        }
                    }
                }
            },

            series: [{
                name: "Roles",
                data,
                colors: ["#4F46E5", "#22C55E", "#F97316", "#EC3186"]
            }],

            legend: {
                enabled: true,
                align: "right",
                verticalAlign: "middle",
                layout: "vertical"
            },

            credits: {
                enabled: false
            }
        };
    }, [users, totalUsers]);
    // ---------------------------------------------
    // Top Card Component
    // ---------------------------------------------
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
                                    stroke={sparkColor}
                                    strokeWidth={2}
                                    fill={`${sparkColor}20`}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        );
    }

    // ------------------ UI --------------------------
    return (
        <div className="min-h-screen text-gray-900 pt-2 pb-12">
            <main className="max-w-[1300px] mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-4xl font-extrabold">Admin Dashboard</h1>
                        <p className="text-gray-600 mt-1">
                            Monitor users, merchants, cashiers and system-wide programs.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate("/admin/approvals")}
                            className="flex items-center gap-2 bg-[#EC3186] text-white px-4 py-2 rounded-2xl shadow"
                        >
                            <FiClipboard className="w-5 h-5" />
                            Review Approvals
                        </button>

                        <button
                            onClick={() => navigate("/admin/users")}
                            className="flex items-center gap-2 border px-4 py-2 rounded-2xl"
                        >
                            <FiUserPlus className="w-5 h-5 text-[#EC3186]" />
                            Manage Users
                        </button>

                        <button
                            onClick={() => navigate("/admin/merchants")}
                            className="flex items-center gap-2 border px-4 py-2 rounded-2xl"
                        >
                            <FiUserCheck className="w-5 h-5 text-[#0B61FF]" />
                            Manage Merchants
                        </button>
                    </div>
                </div>

                {/* ---------------- TOP CARDS ---------------- */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                    <TopCard
                        title="Total Users"
                        value={overview.users}
                        subtitle="Growth: +12% vs last month"
                        icon={<FiUsers className="w-6 h-6 text-white" />}
                        sparkData={usersTrend}
                        gradientClass="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF]"
                    />

                    <TopCard
                        title="Merchants"
                        value={overview.merchants}
                        subtitle={`Pending approvals: ${pendingMerchantApprovals}`}
                        icon={<FiBarChart className="w-6 h-6 text-white" />}
                        sparkData={merchantsTrend}
                        gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
                    />

                    <TopCard
                        title="Cashiers"
                        value={overview.cashiers}
                        subtitle={`Active: ${overview.cashiers}`}
                        icon={<FiGrid className="w-6 h-6 text-white" />}
                        sparkData={cashiersTrend}
                        gradientClass="bg-gradient-to-br from-[#0B61FF] to-[#00B4D8]"
                    />

                    <TopCard
                        title="Active Programs"
                        value={overview.activePrograms}
                        subtitle={`Today's txns: ${overview.todaysTransactions}`}
                        icon={<FiGift className="w-6 h-6 text-white" />}
                        sparkData={programsTrend}
                        gradientClass="bg-gradient-to-br from-[#FFB020] to-[#FF7A00]"
                    />

                </section>

                {/* ---------------- CHARTS ---------------- */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                    {/* User Growth */}
                    <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">
                                User Role Distribution
                            </h3>

                            <div className="text-sm text-gray-500">
                                Total Users: {totalUsers}
                            </div>
                        </div>

                        <div style={{ height: "500px" }}>
                            <HighchartsReact
                                highcharts={Highcharts}
                                options={roleDonutOptions}
                            />
                        </div>

                        {/* <div className="grid grid-cols-3 gap-3 mt-4">
                            <div className="p-3 bg-gray-50 rounded text-center">
                                <div className="text-sm text-gray-500">Users</div>
                                <div className="text-xl font-bold">
                                    {users.filter(u => u.role === "user").length}
                                </div>
                            </div>

                            <div className="p-3 bg-gray-50 rounded text-center">
                                <div className="text-sm text-gray-500">Merchants</div>
                                <div className="text-xl font-bold">
                                    {merchantCount}
                                </div>
                            </div>

                            <div className="p-3 bg-gray-50 rounded text-center">
                                <div className="text-sm text-gray-500">Cashiers</div>
                                <div className="text-xl font-bold">
                                    {cashierCount}
                                </div>
                            </div>
                        </div> */}
                    </div>

                    {/* Redemptions */}
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-lg font-semibold">Redemptions</h3>
                            <div className="text-sm text-gray-500">By category</div>
                        </div>

                        <div className="flex items-center justify-center">
                            <PieChart width={360} height={360}>
                                <Pie
                                    data={redemptionData}
                                    dataKey="value"
                                    innerRadius={80}
                                    outerRadius={130}
                                    paddingAngle={4}
                                    cx="50%"
                                    cy="50%"
                                >
                                    {redemptionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={RE_COLORS[index % RE_COLORS.length]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </div>

                        <ul className="mt-4 space-y-2">
                            <li className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 rounded-full bg-[#EC3186]" />
                                    <span>Category A</span>
                                </div>
                                <div className="text-gray-600">40%</div>
                            </li>
                            <li className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 rounded-full bg-[#0B61FF]" />
                                    <span>Category B</span>
                                </div>
                                <div className="text-gray-600">30%</div>
                            </li>
                            <li className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <span className="w-3 h-3 rounded-full bg-[#FFB020]" />
                                    <span>Category C</span>
                                </div>
                                <div className="text-gray-600">30%</div>
                            </li>
                        </ul>
                    </div>
                </section>

                {/* Merchant activity */}
                <section className="grid lg:grid-cols-[65%_35%] gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-2xl font-semibold">Program & Merchant Activity</h3>
                            <div className="text-sm text-gray-500">
                                Overview of active programs & merchant onboarding
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                            <div
                                onClick={() => navigate("/admin/merchants")}
                                className="p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:shadow-md cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-[#f0f7ff]">
                                        <FiBarChart className="text-[#0B61FF] w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500">Merchant Onboarded (30d)</div>
                                        <div className="text-xl font-bold">{merchants30Days}</div>
                                    </div>
                                </div>
                            </div>

                            <div
                                onClick={() => navigate("/admin/approvals")}
                                className="p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:shadow-md cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-[#fff0f6]">
                                        <FiClipboard className="text-[#EC3186] w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500">Pending Approvals</div>
                                        <div className="text-xl font-bold text-[#EC3186]">
                                            {pendingMerchantApprovals}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div
                                onClick={() => navigate("/admin/users")}
                                className="p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:shadow-md cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-[#fffaf0]">
                                        <FiUsers className="text-[#FFB020] w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500">New Users</div>
                                        <div className="text-xl font-bold">{users30Days}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h4 className="text-lg font-semibold mb-3">Merchant Activity (weekly)</h4>
                            <div className="h-96 bg-gray-50 rounded p-3">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={merchantActivity}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis
                                            label={{
                                                value: "Merchants",
                                                angle: -90,
                                                position: "insideLeft",
                                            }}
                                        />

                                        <Tooltip formatter={(value) => [value, "Merchants"]} />
                                        <Bar dataKey="value" fill="#EC3186" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Quick actions */}
                    <aside className="bg-white p-6 rounded-xl shadow-sm space-y-4">
                        <h3 className="text-xl font-semibold">Quick Actions</h3>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => navigate("/admin/approvals")}
                                className="px-3 py-2 rounded bg-[#EC3186] text-white flex items-center gap-2"
                            >
                                <FiClipboard /> Review Approvals
                            </button>

                            <button
                                onClick={() => navigate("/admin/merchants")}
                                className="px-3 py-2 rounded border flex items-center gap-2"
                            >
                                <FiBarChart /> Merchants
                            </button>

                            <button
                                onClick={() => navigate("/admin/users")}
                                className="px-3 py-2 rounded border flex items-center gap-2"
                            >
                                <FiUsers /> Users
                            </button>

                            <button
                                onClick={() => navigate("/admin/cashiers")}
                                className="px-3 py-2 rounded border flex items-center gap-2"
                            >
                                <FiUserCheck /> Cashiers
                            </button>
                        </div>

                        {/* <div className="pt-3 border-t">
                            <h4 className="text-md font-medium mb-2">Branding</h4>
                            <div className="space-y-3">
                                <div>
                                    <label className="block text-sm text-gray-500 mb-1">Upload Logo</label>
                                    <div className="border rounded p-3 text-center text-sm text-gray-500 cursor-pointer">
                                        Click to upload
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-500 mb-1">Primary Color</label>
                                    <input
                                        type="color"
                                        defaultValue="#EC3186"
                                        className="w-12 h-8 border rounded"
                                    />
                                </div>
                            </div>
                        </div> */}

                        <div className="pt-3 border-t">
                            <h4 className="text-md font-medium mb-2">System</h4>
                            <div className="flex flex-col gap-2">
                                <button className="px-3 py-2 rounded border flex items-center justify-between">
                                    <span className="flex items-center gap-2"><FiSettings /> Settings</span>
                                    <FiChevronRight />
                                </button>

                                <button className="px-3 py-2 rounded border flex items-center justify-between">
                                    <span className="flex items-center gap-2"><FiActivity /> Logs</span>
                                    <FiChevronRight />
                                </button>
                            </div>
                        </div>
                    </aside>
                </section>


            </main>
        </div>
    );
}
