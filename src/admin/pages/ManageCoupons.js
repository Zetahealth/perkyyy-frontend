import React, { useState, useEffect } from "react";
// --- Highcharts imports & robust initialization ---
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import highcharts3d from "highcharts/highcharts-3d";
import highchartsMore from "highcharts/highcharts-more";
import { FiSearch } from "react-icons/fi";
// import { BsPlus } from "react-icons/bs";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { AiOutlineFilter } from "react-icons/ai";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
// import { BsFillClockFill } from "react-icons/bs";
import { FiFilter, FiClock, FiCalenda, FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { LuCircleDollarSign, LuTickets } from "react-icons/lu";

import adminCouponService from "../../services/adminCouponService";
import adminService from "../../services/adminService";


// Robustly initialize Highcharts modules (works for both CJS/ESM shapes)
const initHighchartsModules = (HighchartsInstance) => {
    const modules = [highcharts3d, highchartsMore];
    modules.forEach((mod) => {
        try {
            if (typeof mod === "function") {
                mod(HighchartsInstance);
            } else if (mod && typeof mod.default === "function") {
                mod.default(HighchartsInstance);
            } else {
                const firstExport = Object.values(mod)[0];
                if (typeof firstExport === "function") firstExport(HighchartsInstance);
            }
        } catch (err) {
            console.warn("Failed to initialize Highcharts module:", err);
        }
    });
};

initHighchartsModules(Highcharts);
// --- end replacement ---

// const headerImg = "/mnt/data/e16d3779-cf4f-4d40-ae86-25bfc1496176.png"; // user uploaded image path

export default function ManageCoupons() {
    const [search, setSearch] = useState("");
    const [filterOpen, setFilterOpen] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);

    const [coupons, setCoupons] = useState([]);
    const [stats, setStats] = useState({});
    const [trends, setTrends] = useState([]);
    const [platformData, setPlatformData] = useState([]);
    const [loading, setLoading] = useState(true);

    const [statusFilter, setStatusFilter] = useState("all");
    const [usageFilter, setUsageFilter] = useState("all");
    const [expiryFilter, setExpiryFilter] = useState("all");

    useEffect(() => {
        const loadCoupons = async () => {

            try {
                setLoading(true);

                const [
                    couponsRes,
                    statsRes,
                    platformRes,
                    trendsRes,
                ] = await Promise.allSettled([
                    search
                        ? adminCouponService.getFilteredCoupons({
                            search

                        })
                        : adminCouponService.getAllCoupons(),

                    adminCouponService.getCouponStats(),
                    adminCouponService.getPlatformDistribution(),
                    adminCouponService.getCouponTrends(),
                ]);


                /* Coupons */
                if (couponsRes.status === "fulfilled") {
                    setCoupons(couponsRes.value?.coupons || []);
                }

                /* Stats */
                if (statsRes.status === "fulfilled") {
                    setStats(statsRes.value || {});
                }

                /* Platform Distribution */
                if (platformRes.status === "fulfilled") {
                    const obj = platformRes.value || {};
                    setPlatformData(
                        Object.entries(obj).map(([platform, count]) => ({
                            platform,
                            count,
                        }))
                    );
                }

                /* Trends (safe even on 500) */
                if (trendsRes.status === "fulfilled") {
                    setTrends(trendsRes.value || []);
                } else {
                    console.warn("⚠️ Coupon trends API failed (500)");
                    setTrends([]);
                }

            } catch (err) {
                console.error("❌ Failed to load coupon dashboard", err);
            } finally {
                setLoading(false);
            }
        };

        loadCoupons();
    }, [search]);

    const handleExport = () => {
        if (!coupons.length) {
            alert("No data to export");
            return;
        }

        const csv = [
            ["Code", "Discount", "Platform", "Usage", "Expiry", "Status"],
            ...coupons.map(c => [
                c.code,
                c.discount,
                c.platform || "All",
                `${c.usage?.used || 0}/${c.usage?.total || 0}`,
                new Date(c.expires_at).toLocaleDateString(),
                c.usage?.used > 0 ? "Inactive" : "Active"
            ])
        ]
            .map(row => row.join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "coupons.csv";
        a.click();

        URL.revokeObjectURL(url);
    };

    // Highcharts options - Line chart (Redemption Trends)
    const lineOptions = {
        chart: { type: "spline", backgroundColor: "transparent" },
        title: { text: null },
        xAxis: {
            categories: trends.length ? trends.map(t => t.month) : [],
        },
        series: [
            {
                name: "Redemptions",
                data: trends.length ? trends.map(t => t.count) : [],
                color: "#6b46c1",
            },
        ],

        credits: { enabled: false },
    };


    // Highcharts options - 3D Donut (Platform Distribution)
    const donutOptions = {
        chart: {
            type: "pie",
            options3d: { enabled: true, alpha: 45 },
            backgroundColor: "transparent",
        },
        plotOptions: {
            pie: {
                innerSize: "60%",
                depth: 45,
            },
        },
        series: [
            {
                name: "Platforms",
                data: Array.isArray(platformData)
                    ? platformData.map(p => ({
                        name: p.platform,
                        y: p.count,
                    }))
                    : [],
            },
        ],

        credits: { enabled: false },
    };

    // mock trend data for sparkline
    const trend = [
        { revenue: 120, points: 40 },
        { revenue: 200, points: 60 },
        { revenue: 150, points: 50 },
        { revenue: 240, points: 90 },
        { revenue: 180, points: 70 },
        { revenue: 220, points: 80 },
        { revenue: 260, points: 95 },
        { revenue: 210, points: 75 },
    ];

    function TopCard({ title, value, subtitle, icon, sparkData, gradientClass, sparkColor = "#FFFFFF" }) {
        return (
            <div className={`p-4 rounded-xl text-white shadow-lg ${gradientClass}`}>
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="text-sm opacity-90">{title}</div>
                        <div className="text-2xl font-bold mt-1">{value}</div>
                        <div className="text-xs opacity-80 mt-1">{subtitle}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/20">{icon}</div>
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

    const initialCreateCouponForm = {
        business_id: 11,
        user_id: 51,
        code: "",
        discount: "",
        expires_at: "",
        used: false,
    };

    const [createCouponForm, setCreateCouponForm] = useState(initialCreateCouponForm);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);

    const [businesses, setBusinesses] = useState([]);
    const [selectedBusinessId, setSelectedBusinessId] = useState("");
    const currentUser = (() => {
        try {
            const stored = localStorage.getItem("currentUser");
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            console.error("Failed to parse currentUser from localStorage", e);
            return null;
        }
    })();


    useEffect(() => {
        adminService.getAllBusinesses().then((res) => {
            setBusinesses(res || []);
        });
    }, []);

    const handleCouponFormChange = (e) => {
        const { name, value, type, checked } = e.target;

        setCreateCouponForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };


    const handleCreateCoupon = async () => {
        try {
            setCreating(true);

            const payload = {
                business_id: selectedBusinessId, // ✅ REAL ID
                user_id: currentUser?.id,   // ✅ logged-in admin id (29)
                code: createCouponForm.code.trim(),
                discount: Number(createCouponForm.discount), // 👈 IMPORTANT
                expires_at: createCouponForm.expires_at,     // 👈 no ISO
            };

            await adminCouponService.createCoupon(payload);

            alert("✅ Coupon created successfully");

            const updatedCoupons = await adminCouponService.getAllCoupons();
            setCoupons(updatedCoupons?.coupons || []);

            setIsCreateModalOpen(false);
            setCreateCouponForm(initialCreateCouponForm);
        } catch (error) {
            console.error("❌ Failed to create coupon", error);
            alert("❌ Failed to create coupon. Please check input values.");
        } finally {
            setCreating(false);
        }
    };

    const handleViewCoupon = (id) => {
        const coupon = coupons.find(c => c.id === id);

        if (!coupon) return;

        setSelectedCoupon(coupon);
        setViewModalOpen(true);
    };



    return (
        <div className="min-h-screen  p-6 font-sans">
            {/* Page title and subtitle */}
            <div className="mb-6">
                <h2 className="text-4xl font-bold text-gray-800">Coupon</h2>
                <p className="text-gray-800 text-md">Create and manage discount coupons across platforms</p>
            </div>
            {/* Top bar with search and avatar */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center justify-between space-x-4 w-full">

                    <div className="flex items-center bg-white  rounded-full px-4 py-2 shadow-sm w-1/2">
                        <FiSearch className="text-gray-400 mr-2 text-xl" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search for users, groups or settings"
                            className="outline-none w-full text-md text-gray-600"
                        />
                    </div>
                    <div className="ml-auto flex items-center space-x-4">
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="bg-cyan-500 text-white px-4 py-2 rounded-md"
                        >
                            Create New Coupon
                        </button>

                        {/* <img src={headerImg} alt="avatar" className="w-10 h-10 rounded-full" /> */}
                    </div>
                </div>
            </div>

            {/* Top Styled Cards (matches your dashboard design) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                <TopCard
                    title="Active Coupons"
                    value={stats.active_coupons ?? 0}

                    subtitle="Currently active"
                    icon={<LuTickets className="w-6 h-6" />}
                    sparkData={trend.slice(-8)}
                    gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
                />

                <TopCard
                    title="Total Redemptions"
                    value={stats.total_redemptions ?? 0}
                    subtitle="Total usage count"
                    icon={<FiFilter className="w-6 h-6" />}
                    sparkData={trend.map((d) => ({ revenue: d.points }))}
                    gradientClass="bg-gradient-to-br from-[#3B82F6] to-[#7C3AED]"
                />

                <TopCard
                    title="Revenue Impact"
                    value={stats.revenue_impact ?? 0}
                    subtitle="Impact generated"
                    icon={<LuCircleDollarSign className="w-6 h-6" />}
                    sparkData={trend.map((d) => ({ revenue: Math.round(d.revenue * 0.6) }))}
                    gradientClass="bg-gradient-to-br from-[#F97316] to-[#FFB020]"
                />

            </div>


            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="text-gray-700 font-medium mb-4">Redemption Trends</h3>
                    <HighchartsReact highcharts={Highcharts} options={lineOptions} />
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="text-gray-700 font-medium mb-4">Platform Distribution</h3>
                    <div className="flex items-center justify-center">
                        <div style={{ width: 550, height: 400 }}>
                            <HighchartsReact highcharts={Highcharts} options={donutOptions} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Coupons table container */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3 w-1/2">
                        <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 w-full">
                            <FiSearch className="text-gray-400 mr-2" />
                            <input
                                className="bg-transparent outline-none text-sm w-full"
                                placeholder="Search Coupons"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">

                        {/* EXPORT */}
                        <button
                            onClick={handleExport}
                            className="px-3 py-2 bg-white border rounded-md text-sm"
                        >
                            Export
                        </button>

                        {/* STATUS FILTER */}
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-3 py-2 bg-white border rounded-md text-sm"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="expired">Expired</option>
                        </select>

                        {/* USAGE FILTER */}
                        <select
                            value={usageFilter}
                            onChange={(e) => setUsageFilter(e.target.value)}
                            className="px-3 py-2 bg-white border rounded-md text-sm"
                        >
                            <option value="all">All Usage</option>
                            <option value="used">Used</option>
                            <option value="unused">Unused</option>
                        </select>

                        {/* EXPIRY FILTER */}
                        <select
                            value={expiryFilter}
                            onChange={(e) => setExpiryFilter(e.target.value)}
                            className="px-3 py-2 bg-white border rounded-md text-sm"
                        >
                            <option value="all">All Expiry</option>
                            <option value="valid">Valid</option>
                            <option value="expired">Expired</option>
                        </select>

                    </div>
                </div>

                {/* Table header */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Code</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Discount</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Platforms</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Usage</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Expiry</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {coupons
                                .filter(c => {
                                    const now = new Date();
                                    const expiry = new Date(c.expires_at);

                                    const matchStatus =
                                        statusFilter === "all" || c.status === statusFilter;

                                    const matchUsage =
                                        usageFilter === "all" ||
                                        (usageFilter === "used" && (c.usage?.used || 0) > 0) ||
                                        (usageFilter === "unused" && (c.usage?.used || 0) === 0);

                                    const matchExpiry =
                                        expiryFilter === "all" ||
                                        (expiryFilter === "expired" && expiry < now) ||
                                        (expiryFilter === "valid" && expiry >= now);

                                    return matchStatus && matchUsage && matchExpiry;
                                })
                                .map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="px-4 py-4 text-sm">{row.code}</td>
                                        <td className="px-4 py-4 text-sm">{row.discount}</td>

                                        <td className="px-4 py-4">
                                            <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                                                {row.platform || "All"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="text-xs text-gray-500">
                                                {row.usage?.used || 0} / {row.usage?.total || 0}
                                            </div>
                                        </td>

                                        <td className="px-4 py-4 text-sm">
                                            {new Date(row.expires_at).toLocaleDateString()}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={`text-xs px-3 py-1 rounded-full ${row.status === "expired"
                                                    ? "bg-red-100 text-red-700"
                                                    : row.status === "active"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-gray-100 text-gray-700"
                                                    }`}
                                            >
                                                {row.status}
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-right">
                                            <div className="flex justify-end gap-3 text-gray-600">

                                                <button onClick={() => handleViewCoupon(row.id)} title="View">
                                                    <FiEye className="hover:text-blue-600" />
                                                </button>

                                                {/* <button title="Edit">
                                                    <FiEdit className="hover:text-green-600" />
                                                </button>

                                                <button title="Delete">
                                                    <FiTrash2 className="hover:text-red-600" />
                                                </button> */}

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                        </tbody>
                    </table>
                </div>
            </div>
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setIsCreateModalOpen(false)}
                    />

                    {/* Modal Box */}
                    <div className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Create Coupon</h3>
                            <button
                                onClick={() => setIsCreateModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600 text-xl"
                            >
                                ✕
                            </button>
                        </div>

                        {/* FORM */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <select
                                value={selectedBusinessId}
                                onChange={(e) => setSelectedBusinessId(Number(e.target.value))}
                                className="border px-3 py-2 rounded"
                            >
                                <option value="">Select Business</option>
                                {businesses.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.name}
                                    </option>
                                ))}
                            </select>

                            <input
                                name="code"
                                value={createCouponForm.code}
                                onChange={handleCouponFormChange}
                                placeholder="Coupon Code"
                                className="border px-3 py-2 rounded"
                            />

                            <input
                                type="number"
                                name="discount"
                                value={createCouponForm.discount}
                                onChange={handleCouponFormChange}
                                className="border px-3 py-2 rounded"
                            />


                            <input
                                type="date"
                                name="expires_at"
                                value={createCouponForm.expires_at}
                                onChange={handleCouponFormChange}
                                className="border px-3 py-2 rounded"
                            />

                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    name="used"
                                    checked={createCouponForm.used}
                                    onChange={handleCouponFormChange}
                                />
                                Mark as used
                            </label>
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setIsCreateModalOpen(false)}
                                className="px-4 py-2 border rounded-md text-gray-600"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleCreateCoupon}
                                disabled={creating}
                                className={`px-4 py-2 rounded-md text-white bg-cyan-500
            ${creating ? "opacity-50 cursor-not-allowed" : ""}`}
                            >
                                {creating ? "Creating..." : "Create Coupon"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {viewModalOpen && selectedCoupon && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-[400px]">
                        <h3 className="text-lg font-semibold mb-3">View Coupon</h3>

                        <p><b>Code:</b> {selectedCoupon.code}</p>
                        <p><b>Discount:</b> {selectedCoupon.discount}</p>
                        <p><b>Status:</b> {selectedCoupon.status}</p>
                        <p>
                            <b>Expiry:</b>{" "}
                            {new Date(selectedCoupon.expires_at).toLocaleDateString()}
                        </p>

                        <button
                            onClick={() => setViewModalOpen(false)}
                            className="mt-4 px-4 py-2 bg-gray-200 rounded"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}
