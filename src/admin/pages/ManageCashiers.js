import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiSearch,
    FiDownload,
    FiUserPlus,
    FiChevronLeft,
    FiChevronRight,
    FiEdit,
    FiLoader,
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiTrash2,
    FiCheckCircle,
    FiEye,
FiRotateCcw 
} from "react-icons/fi";

import Swal from "sweetalert2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
// import adminService from "../../services/adminService";
import manageCashiersService from "../../services/manageCashiersService";
import WizardModal from "../../components/WizardModal";
import SuccessModal from "../layout/components/SuccessModal";
import adminService from "../../services/adminService";
/* ---------------------------
   STATUS BADGE
----------------------------*/
function StatusBadge({ status }) {
    const map = {
        approved: "bg-green-100 text-green-800",
        pending: "bg-yellow-100 text-yellow-800",
        banned: "bg-red-100 text-red-800",
    };

    return (
        <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-800"
                }`}
        >
            {status}
        </span>
    );
}

function TopCard({
    title,
    value,
    subtitle,
    icon,
    sparkData,
    gradientClass,
    sparkColor = "#FFFFFF"
}) {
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

            <div className="mt-4" style={{ height: 60 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData}>
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke={sparkColor}
                            strokeWidth={2}
                            fill={`${sparkColor}20`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default function ManageCashiers() {
    const navigate = useNavigate();

    /* -------------------------------
       ADMIN ACCESS CHECK
    --------------------------------*/
    useEffect(() => {
        try {
            const cur = JSON.parse(localStorage.getItem("currentUser") || "null");
            if (!cur || cur.role !== "admin") {
                toast.error("Access denied: admin only");
                navigate("/admin", { replace: true });
            }
        } catch {
            navigate("/admin", { replace: true });
        }
    }, [navigate]);

    /* -------------------------------
       STATE
    --------------------------------*/
    const [cashiers, setCashiers] = useState([]);
    const [loading, setLoading] = useState(false);

    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    // data + state
    const [businesses, setBusinesses] = useState([]);

    const [page, setPage] = useState(1);
    const pageSize = 10;

    const [total, setTotal] = useState(0);
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [selected, setSelected] = useState(null);

    const [successModalOpen, setSuccessModalOpen] = useState(false);
    const [createdUserResponse, setCreatedUserResponse] = useState(null);

    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        pending: 0,
        suspended: 0,
        by_month: [],
    });




    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        password: "",
        merchantId: "N/A",
    });

    async function fetchCashierStats() {
        try {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
            if (!currentUser.id) return;

            console.log("📡 [UI] Fetching cashier stats");

            const res = await manageCashiersService.getCashierStats({
                user_id: currentUser.id,
            });

            const data = res || {};

            setStats({
                total: data.total_cashiers || 0,
                active: data.by_status?.active ?? data.active ?? 0,
                pending: data.by_status?.pending ?? 0,
                suspended: data.by_status?.suspended ?? data.suspended ?? 0,

                by_month: data.by_month || [],
            });

            console.log("📊 [Cashier Stats]", data);
        } catch (err) {
            console.error("❌ [UI] fetchCashierStats failed", err);
            toast.error("Failed to load cashier stats");
        }
    }

    async function fetchBusinesses() {
        try {
            const data = await adminService.getAllBusinesses();

            console.log("📌 API Businesses:", data);

            const mapped = (data || []).map((b) => ({
                id: b.id,
                business_name: b.name || "Unknown",
                email: b.email || "N/A",
                status: "active",
                created_at: b.created_at,
            }));

            setBusinesses(mapped);
        } catch (err) {
            console.error("❌ Failed to load businesses:", err);
            toast.error("Failed to load businesses");
        }
    }


    useEffect(() => {
        fetchBusinesses();
        fetchCashierStats();
    }, []);

    const sparklineData = useMemo(() => {
        const monthCounts = {};

        cashiers.forEach((cashier) => {
            if (!cashier.created_at) return;

            const month = new Date(cashier.created_at).toLocaleString("default", {
                month: "short",
            });

            monthCounts[month] = (monthCounts[month] || 0) + 1;
        });

        const monthOrder = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        return monthOrder
            .filter(month => monthCounts[month])
            .map(month => ({
                name: month,
                value: monthCounts[month],
            }));
    }, [cashiers]);
    console.log("sparklineData", sparklineData);


    // const totalSparkData = useMemo(() => {
    //     const monthCounts = {};

    //     cashiers.forEach(c => {
    //         const month = new Date(c.created_at).toLocaleString("default", {
    //             month: "short",
    //         });

    //         monthCounts[month] = (monthCounts[month] || 0) + 1;
    //     });

    //     return Object.entries(monthCounts).map(([name, value]) => ({
    //         name,
    //         value,
    //     }));
    // }, [cashiers]);

    // const activeSparkData = useMemo(() => {
    //     const monthCounts = {};

    //     cashiers
    //         .filter(c => c.status === "approved")
    //         .forEach(c => {
    //             const month = new Date(c.created_at).toLocaleString("default", {
    //                 month: "short",
    //             });

    //             monthCounts[month] = (monthCounts[month] || 0) + 1;
    //         });

    //     return Object.entries(monthCounts).map(([name, value]) => ({
    //         name,
    //         value,
    //     }));
    // }, [cashiers]);

    // const pendingSparkData = useMemo(() => {
    //     const monthCounts = {};

    //     cashiers
    //         .filter(
    //             c =>
    //                 c.status === "pending" ||
    //                 c.status === "suspended"
    //         )
    //         .forEach(c => {
    //             const month = new Date(c.created_at).toLocaleString("default", {
    //                 month: "short",
    //             });

    //             monthCounts[month] = (monthCounts[month] || 0) + 1;
    //         });

    //     return Object.entries(monthCounts).map(([name, value]) => ({
    //         name,
    //         value,
    //     }));
    // }, [cashiers]);


    const totalSparkData = [
        { value: 5 },
        { value: 8 },
        { value: 12 },
        { value: 16 },
        { value: stats.total },
    ];

    const activeSparkData = [
        { value: 2 },
        { value: 4 },
        { value: 7 },
        { value: 12 },
        { value: stats.active },
    ];

    const pendingSparkData = [
        { value: 6 },
        { value: 5 },
        { value: 4 },
        { value: 3 },
        { value: stats.pending },
    ];

    /* -------------------------------
       FETCH CASHIERS FROM API
    --------------------------------*/
    async function fetchCashiers() {
        setLoading(true);
        try {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

            if (!currentUser.id) {
                toast.error("Admin ID missing");
                return;
            }

            const res = await manageCashiersService.getCashiers({
                user_id: currentUser.id,
                page: page,        // ✅ dynamic page
                limit: pageSize,   // ✅ 10 per page
            });

            console.log("📦 API Response:", res);

            const users = res?.cashiers || [];

            const cashierList = users.map(u => ({
                id: u.id,
                full_name: u.full_name || u.email?.split("@")[0] || "N/A",
                email: u.email || "N/A",
                phone: u.phone_number || "N/A",
                merchantId: u.business_id || "N/A",
                merchantName: u.business_name || "N/A",
                role: "cashier",
                status: u.status || "active",
                created_at: u.created_at?.slice(0, 10) || "N/A",
                audit: [],
            }));

            setCashiers(cashierList);

            // ✅ IMPORTANT: store total from backend
            setTotal(res?.total || 0);
        } catch (err) {
            console.error("❌ fetchCashiers failed", err);
            toast.error("Failed to load cashiers");
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchCashiers();
    }, [page]); // ✅ ONLY page


    const handleCreateSubmit = async (e) => {
        e?.preventDefault();
        setLoading(true);

        try {
            if (!form.email?.trim()) return toast.error("Email is required");
            if (!form.phone?.trim()) return toast.error("Phone number is required");
            if (!form.merchantId) return toast.error("Merchant is required");

            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

            if (!currentUser.id) {
                toast.error("Admin ID missing — login again");
                return;
            }

            const adminId = currentUser.id;

            // 1️⃣ Create user in backend
            const res = await manageCashiersService.createCashier({
                user_id: adminId,
                cashier: {
                    email: form.email,
                    password: form.password,
                    full_name: form.full_name,
                    phone_number: form.phone,
                    business_id: form.merchantId,
                },
            });

            const createdUser = res?.cashier || res?.data;

            if (!createdUser?.id) {
                toast.error("Invalid backend response");
                return;
            }


            // 2️⃣ Show success modal
            setCreatedUserResponse({
                message: "User created successfully.",
                user: createdUser
            });
            setSuccessModalOpen(true);

            // 3️⃣ Add cashier to UI list
            setCashiers(prev => [
                {
                    id: createdUser.id,
                    email: createdUser.email,
                    full_name: createdUser.full_name,
                    phone: createdUser.phone_number,
                    merchantId: createdUser.business_id,
                    merchantName:
                        businesses.find(b => b.id === createdUser.business_id)?.business_name || "N/A",
                    role: "cashier",
                    status: createdUser.status || "active",
                    created_at: createdUser.created_at,
                },
                ...prev,
            ]);

            console.log("🎉 FINAL createdUser:", createdUser);

            setCreateOpen(false);
            setForm({
                full_name: "",
                email: "",
                phone: "",
                merchantId: ""
            });

        } catch (err) {
            toast.error(err?.message || "Failed to create cashier");
        } finally {
            setLoading(false);
        }
    };


    /* --------------------------------------
         🔧 EDIT CASHIER — FRONTEND ONLY (No API)
         -------------------------------------- */
    const handleEditSubmit = async (e) => {
        e?.preventDefault();
        if (!selected) return;

        const changes = {};

        if (form.full_name !== selected.full_name) changes.full_name = form.full_name;
        if (form.email !== selected.email) changes.email = form.email;
        if (form.phone !== selected.phone) changes.phone = form.phone;
        if (form.merchantId !== selected.merchantId) changes.merchantId = form.merchantId;

        if (Object.keys(changes).length === 0) {
            toast.info("No changes to update");
            setEditOpen(false);
            return;
        }

        // UI update only (since backend has no update-user API shown)
        await manageCashiersService.updateCashierStatus({
            cashier_id: selected.id,
            user_id: JSON.parse(localStorage.getItem("currentUser") || "{}").id,
            status: value,
        });
        setCashiers(prev =>
            prev.map(c =>
                c.id === selected.id ? { ...c, status: value } : c
            )
        );
        toast.success("Status updated");



        toast.success("Cashier updated");
        setEditOpen(false);
        setSelected(null);
    };

    const handleStatusUpdate = async (cashier, status) => {
        try {
            const currentUser = JSON.parse(
                localStorage.getItem("currentUser") || "{}"
            );

            await manageCashiersService.updateCashierStatus({
                cashier_id: cashier.id,
                user_id: currentUser.id,
                status,
            });

            setCashiers(prev =>
                prev.map(c =>
                    c.id === cashier.id
                        ? { ...c, status }
                        : c
                )
            );

            toast.success(`Status changed to ${status}`);
        } catch (err) {
            console.error(err);
            toast.error("Failed to update status");
        }
    };

    /* -------------------------------
       FILTER + PAGINATION
    --------------------------------*/
    const filtered = useMemo(() => {
        let data = [...cashiers];

        if (query) {
            const q = query.toLowerCase();
            data = data.filter(c =>
                (c.full_name + c.email + c.phone + c.merchantName).toLowerCase().includes(q)
            );
        }

        if (status !== "all") {
            data = data.filter(c => c.status === status);
        }

        return data;
    }, [cashiers, query, status]);

    const pageRows = filtered;

    const totalPages = Math.max(1, Math.ceil(total / pageSize));


    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages, page]);

    /* -------------------------------
       SELECTION HELPERS
    --------------------------------*/
    const toggleSelect = (id) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const selectAllPage = () => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            pageRows.forEach(r => next.add(r.id));
            return next;
        });
    };

    const clearSelection = () => setSelectedIds(new Set());

    /* -------------------------------
       CSV EXPORT
    --------------------------------*/
    const exportCSV = async () => {
        try {
            const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

            const res = await manageCashiersService.exportCashiersCSV({
                user_id: currentUser.id,
            });

            const blob = new Blob([res.data], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "cashiers.csv";
            a.click();

            window.URL.revokeObjectURL(url);
        } catch (err) {
            toast.error("Failed to export CSV");
        }
    };

    // --- charts data: sparkline + aggregated
    // const sparklineData = Array.from({ length: 12 }).map((_, i) => ({ name: i, value: Math.floor(10 + Math.random() * 30) }));
    // const sparklineData = useMemo(() => {
    //     if (!stats.by_month?.length) return [];
    //     return stats.by_month.map(m => ({
    //         name: m.month,
    //         value: m.count,
    //     }));
    // }, [stats.by_month]);

    const COLORS = ["#0B61FF", "#EC3186", "#FFB020", "#22C55E", "#6366F1"];

    const merchantStats = useMemo(() => {
        const map = {};
        cashiers.forEach(c => {
            map[c.merchantName] = (map[c.merchantName] || 0) + 1;
        });
        return Object.keys(map).map(k => ({ name: k, count: map[k] }));
    }, [cashiers]);

    const statusStats = useMemo(() => ([
        { name: "Active", value: stats.active },
        { name: "Pending", value: stats.pending },
        { name: "Suspended", value: stats.suspended },
    ]), [stats]);



    /* -------------------------------
       SPARKLINE DUMMY DATA (FOR CARDS)
    --------------------------------*/
    // const sparklineData = Array.from({ length: 12 }).map((_, i) => ({
    //     value: Math.floor(10 + Math.random() * 40),
    // }));

    /* -------------------------------
       ANALYTICS CHART DATA
    --------------------------------*/
    // const statusStats = useMemo(() => [
    //     { name: "Active", value: cashiers.filter(c => c.status === "active").length },
    //     { name: "Suspended", value: cashiers.filter(c => c.status === "suspended").length },
    // ], [cashiers]);



    /* -------------------------------
       PAGE CONTENT START
    --------------------------------*/
    return (
        <div className="p-4">
            <ToastContainer position="top-right" autoClose={3000} />

            {/* PAGE LOADING OVERLAY */}
            {loading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="bg-white p-6 rounded shadow flex items-center gap-3 z-10">
                        <FiLoader className="animate-spin" />
                        <div>Loading…</div>
                    </div>
                </div>
            )}

            {/* HEADER */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-4xl pt-3 font-semibold">Manage Cashiers</h1>
                    <p className="text-lg text-gray-600">Admin can view, create and manage cashiers.</p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="flex items-center gap-2 px-3 py-2 bg-[#EC3186] text-white rounded"
                    >
                        <FiUserPlus /> Create Cashier
                    </button>

                    <button
                        onClick={exportCSV}
                        className="flex items-center gap-2 px-3 py-2 border rounded"
                    >
                        <FiDownload /> Export CSV
                    </button>
                </div>
            </div>

            {/* TOP ANALYTICS CARDS */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                <TopCard
                    title="Total Cashiers"
                    value={stats.total}
                    subtitle="All registered cashiers"
                    icon={<FiUsers className="w-6 h-6 text-white" />}

                    sparkData={totalSparkData}
                    gradientClass="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF]"
                />

                <TopCard
                    title="Active Cashiers"
                    value={stats.active}
                    subtitle="Currently active"
                    icon={<FiUserCheck className="w-6 h-6 text-white" />}
                    sparkData={activeSparkData}
                    gradientClass="bg-gradient-to-br from-[#FFB020] to-[#FF7A00]"
                />

                <TopCard
                    title="Suspended Cashiers"
                    value={stats.suspended}
                    subtitle="Flagged accounts"
                    icon={<FiUserX className="w-6 h-6 text-white" />}
                    sparkData={pendingSparkData}
                    gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
                />

            </section>


            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* <div className="bg-white p-5 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-3">Cashiers by Merchant</h3>
                    <div className="flex justify-center">
                        <PieChart width={340} height={300}>
                            <Pie data={merchantStats} dataKey="count" innerRadius={60} outerRadius={110}>
                                {merchantStats.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </div>
                </div> */}
                {/* STATUS PIE CHART */}
                <div className="bg-white p-5 rounded-xl shadow ">
                    <h3 className="text-lg font-semibold mb-3">Cashiers by Merchant</h3>

                    <div className="flex justify-center">
                        <PieChart width={350} height={320}>
                            <Pie data={statusStats} dataKey="value" innerRadius={60} outerRadius={120}>
                                {statusStats.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-3">Status Overview</h3>
                    <div className="flex items-center justify-center">
                        <BarChart width={500} height={300} data={statusStats}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#0B61FF" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </div>
                </div>
            </section>



            {/* FILTERS */}
            <div className="bg-white p-4 rounded shadow mb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                    <div className="flex items-center gap-2 w-full md:w-1/2">

                        {/* SEARCH */}
                        <div className="relative flex-1">
                            <input
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                className="w-full px-3 py-2 border rounded pl-10"
                                placeholder="Search by name or email"
                            />
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>

                        {/* STATUS FILTER */}
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                            className="px-3 py-2 border rounded"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <button onClick={selectAllPage} className="px-3 py-2 border rounded">Select Page</button>
                        <button onClick={clearSelection} className="px-3 py-2 border rounded">Clear</button>
                        <div className="text-sm text-gray-600">Selected: {selectedIds.size}</div>
                    </div>
                </div>
            </div>

            {/* CASHIER TABLE */}
            <div className="bg-white rounded shadow overflow-auto">
                <table className="w-full min-w-[900px] table-auto">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">
                                <input
                                    type="checkbox"
                                    checked={pageRows.length > 0 && pageRows.every(r => selectedIds.has(r.id))}
                                    onChange={(e) => {
                                        if (e.target.checked) selectAllPage();
                                        else clearSelection();
                                    }}
                                />
                            </th>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Phone</th>
                            <th className="p-3 text-left">Merchant</th>
                            <th className="p-3 text-left">Created</th>
                            <th className="p-3 text-left">Status</th>

                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {pageRows.map(c => (
                            <tr key={c.id} className="border-b last:border-0 hover:bg-gray-50">
                                <td className="p-3">
                                    <input type="checkbox" checked={selectedIds.has(c.id)} onChange={() => toggleSelect(c.id)} />
                                </td>

                                <td className="p-3">{c.id}</td>
                                <td className="p-3">{c.full_name || "N/A"}</td>
                                <td className="p-3">{c.email || "N/A"}</td>
                                <td className="p-3">{c.phone || "N/A"}</td>
                                <td className="p-3">{c.merchantName || "N/A"}</td>
                                <td className="p-3">{c.created_at || "N/A"}</td>
                                <td className="p-3">
                                    <StatusBadge status={c.status} />
                                </td>

                                <td className="p-3">
                                    <div className="flex items-center gap-2">

                                        {/* View */}
                                        <button
                                            onClick={() => setSelected(c)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                            title="View"
                                        >
                                            <FiEye />
                                        </button>

                                        {/* Edit */}
                                        <button
                                            onClick={() => openEditModal(c)}
                                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded"
                                            title="Edit"
                                        >
                                            <FiEdit />
                                        </button>

                                        {/* Pending → Approve */}
                                        {c.status === "pending" && (
                                            <button
                                                onClick={() => handleStatusUpdate(c, "approved")}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded"
                                                title="Approve Cashier"
                                            >
                                                <FiCheckCircle />
                                            </button>
                                        )}

                                        {/* Approved → Ban */}
                                        {c.status === "approved" && (
                                            <button
                                                onClick={() => handleStatusUpdate(c, "banned")}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                                                title="Ban Cashier"
                                            >
                                                <FiUserX />
                                            </button>
                                        )}

                                        {/* Banned → Approve */}
                                        {c.status === "banned" && (
                                            <button
                                                onClick={() => handleStatusUpdate(c, "approved")}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded"
                                                title="Unban Cashier"
                                            >
                                                <FiRotateCcw />
                                            </button>
                                        )}
                                        
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {pageRows.length === 0 && (
                            <tr>
                                <td colSpan={10} className="p-6 text-center text-gray-500">No cashiers found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">
                    Showing {(page - 1) * pageSize + 1} – {Math.min(page * pageSize, total)} of {total}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setPage(Math.max(1, page - 1))}
                        className="p-2 border rounded"
                        disabled={page === 1}
                    >
                        <FiChevronLeft />
                    </button>

                    <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>

                    <button
                        onClick={() => setPage(Math.min(totalPages, page + 1))}
                        className="p-2 border rounded"
                        disabled={page === totalPages}
                    >
                        <FiChevronRight />
                    </button>
                </div>
            </div>

            {/* ===== DRAWER: VIEW CASHIER ===== */}
            {selected && (
                <div className="fixed inset-0 bg-black/30 flex items-end md:items-center justify-center z-50">
                    <div className="bg-white w-full md:max-w-2xl rounded-t-xl md:rounded-xl p-6 shadow-xl">

                        {/* Header */}
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-semibold">{selected.full_name || "N/A"}</h2>
                                <p className="text-gray-600 text-sm">
                                    {selected.email || "N/A"} • {selected.phone || "N/A"}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelected(null)}
                                className="px-3 py-2 border rounded"
                            >
                                Close
                            </button>
                        </div>

                        {/* Meta info */}
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>
                                <p className="text-xs text-gray-500">Status</p>
                                <select
                                    value={selected.status}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        setCashiers(prev =>
                                            prev.map(c =>
                                                c.id === selected.id ? { ...c, status: value } : c
                                            )
                                        );

                                        addAuditEntry(selected.id, {
                                            action: "status_changed",
                                            meta: `Status updated to ${value}`,
                                            actor:
                                                JSON.parse(localStorage.getItem("currentUser") || "{}").email ||
                                                "admin",
                                        });

                                        setSelected(prev => ({ ...prev, status: value }));
                                        toast.success("Status updated");
                                    }}
                                    className="mt-1 px-3 py-2 border rounded w-full"
                                >
                                    <option value="active">active</option>
                                    <option value="pending">pending</option>
                                    <option value="suspended">suspended</option>
                                </select>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">Merchant</p>
                                <select
                                    value={selected.merchantId || ""}
                                    onChange={(e) => {
                                        const b = businesses.find(x => String(x.id) === e.target.value);

                                        setCashiers(prev =>
                                            prev.map(c =>
                                                c.id === selected.id
                                                    ? {
                                                        ...c, merchantId: b?.id,
                                                        merchantName: b?.business_name
                                                    }
                                                    : c
                                            )
                                        );

                                        addAuditEntry(selected.id, {
                                            action: "merchant_changed",
                                            meta: `Reassigned to ${m?.business_name || "N/A"}`,
                                            actor:
                                                JSON.parse(localStorage.getItem("currentUser") || "{}").email ||
                                                "admin",
                                        });

                                        setSelected(prev => ({
                                            ...prev,
                                            merchantId: m?.id || null,
                                            merchantName: m?.business_name || "N/A",
                                        }));

                                        toast.success("Merchant updated");
                                    }}
                                    className="mt-1 px-3 py-2 border rounded w-full"
                                >
                                    <option value="">N/A</option>
                                    {businesses.map(b => (
                                        <option key={b.id} value={b.id}>
                                            {b.business_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {/* Audit Trail */}
                        <div className="mt-6">
                            <h4 className="text-sm text-gray-500">Audit Trail</h4>

                            <div className="max-h-64 mt-3 p-3 bg-gray-50 rounded overflow-auto">
                                <ol className="relative border-l border-gray-300 ml-3">
                                    {(selected.audit || []).slice().reverse().map((it, i) => (
                                        <li key={i} className="mb-5 ml-4">
                                            <div className="absolute -left-3 w-6 h-6 bg-white border rounded-full flex items-center justify-center text-xs text-gray-700">
                                                {it.actorRole?.[0]?.toUpperCase() || "A"}
                                            </div>
                                            <div className="text-sm">
                                                <div className="font-medium">{it.action.replace(/_/g, " ")}</div>
                                                <div className="text-xs text-gray-500">{it.meta}</div>
                                                <div className="text-xs text-gray-400">{it.timestamp}</div>
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => openEditModal(selected)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => suspend(selected)}
                                className="px-4 py-2 bg-yellow-500 text-white rounded"
                            >
                                Suspend
                            </button>

                            <button
                                onClick={() => remove(selected)}
                                className="px-4 py-2 bg-red-600 text-white rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}



            {/* ===== CREATE CASHIER MODAL ===== */}
            <WizardModal
                mode="create"
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                form={form}
                setForm={setForm}
                businesses={businesses}  // keep prop name same if component expects it
                onSubmitFinal={handleCreateSubmit}
                loading={loading}
            />



            {/* ===== EDIT CASHIER MODAL ===== */}
            <WizardModal
                mode="edit"
                open={editOpen}
                onClose={() => setEditOpen(false)}
                form={form}
                setForm={setForm}
                businesses={businesses} // keep prop name same if component expects it
                onSubmitFinal={handleEditSubmit}
                loading={loading}
            />

            <SuccessModal
                open={successModalOpen}
                data={createdUserResponse}
                onClose={() => setSuccessModalOpen(false)}
            />

        </div>
    );
}
