// File: src/admin/pages/ManageUsers.jsx

import React, { useMemo, useState, useEffect, useRef } from "react";
import {
    FiSearch,
    FiDownload,
    FiUser,
    FiEdit,
    FiTrash2,
    FiChevronLeft,
    FiChevronRight,
    FiUsers,
    FiBarChart,
    FiCheckCircle,
    FiSlash,
    FiEye
} from "react-icons/fi";


import {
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
    LineChart,
    Line,
} from "recharts";
import { toast } from "react-toastify";
import ConfirmModal from "../layout/components/ConfirmModal";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import highcharts3d from "highcharts/highcharts-3d";

import adminService from "../../services/adminService";

/* -------------------------------------------------------------
   Dummy data fallback
------------------------------------------------------------- */
const DUMMY_USERS = new Array(57).fill(0).map((_, i) => ({
    id: 1000 + i,
    full_name: ["Ankit Kumar", "Ram Verma", "Sita Devi", "Priya Sharma", "Ravi Patel"][i % 5],
    email: `user${i}@example.com`,
    phone_number: `98${String(100000 + i).slice(1)}`,
    role: ["user", "merchant", "cashier"][i % 3],
    status: ["active", "pending", "suspended", "inactive"][i % 4],
    onboarded_at: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
    device: ["web", "android", "ios"][i % 3],
    last_login: new Date(Date.now() - (i % 10) * 3600000).toISOString(),
    location: ["Mumbai", "Delhi", "Bengaluru", "Hyderabad"][i % 4],
    kyc: ["verified", "unverified"][i % 2],
    referrals: i % 5,
}));

/* -------------------------------------------------------------
   Small UI Components
------------------------------------------------------------- */
function StatusBadge({ status }) {
    const map = {
        active: "bg-green-100 text-green-800",
        pending: "bg-yellow-100 text-yellow-800",
        suspended: "bg-red-100 text-red-800",
    };
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-800"}`}>
            {status}
        </span>
    );
}

function UserActions({
    user,
    onView,
    onActivate,
    onSuspend,
    onDelete
}) {
    return (
        <div className="flex items-center gap-2">

            <button
                onClick={() => onView(user)}
                className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition"
                title="View User"
            >
                <FiEye size={18} />
            </button>

            {user.status === "active" ? (
                <button
                    onClick={() => onSuspend(user)}
                    className="p-2 rounded-lg hover:bg-yellow-50 text-yellow-600 transition"
                    title="Deactivate User"
                >
                    <FiSlash size={18} />
                </button>
            ) : (
                <button
                    onClick={() => onActivate(user)}
                    className="p-2 rounded-lg hover:bg-green-50 text-green-600 transition"
                    title="Activate User"
                >
                    <FiCheckCircle size={18} />
                </button>
            )}

            <button
                onClick={() => onDelete(user)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition"
                title="Delete User"
            >
                <FiTrash2 size={18} />
            </button>

        </div>
    );
}

function Pagination({ page, pageSize, total, onPageChange }) {
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    return (
        <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-600">
                Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onPageChange(Math.max(1, page - 1))}
                    className="p-2 rounded border"
                    disabled={page === 1}
                >
                    <FiChevronLeft />
                </button>
                <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>
                <button
                    onClick={() => onPageChange(Math.min(totalPages, page + 1))}
                    className="p-2 rounded border"
                    disabled={page === totalPages}
                >
                    <FiChevronRight />
                </button>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------
   MAIN PAGE
------------------------------------------------------------- */
export default function ManageUsers() {
    const [rows, setRows] = useState(DUMMY_USERS);  // dummy fallback
    const [loading, setLoading] = useState(false);

    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [role, setRole] = useState("all");
    const [device, setDevice] = useState("all");
    const [sort, setSort] = useState("newest");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [editModal, setEditModal] = useState({
        open: false,
        user: null
    });
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const [selectedIds, setSelectedIds] = useState(new Set());
    const [selected, setSelected] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ open: false, user: null });
    const recentlyDeletedRef = useRef(null);



    useEffect(() => setPage(1), [query, status, role, sort, device, dateFrom, dateTo]);

    /* -------------------------------------------------------------
       BACKEND INTEGRATION — IMPORTANT PART
------------------------------------------------------------- */
    const fetchUsers = async () => {
        try {
            setLoading(true);

            const backendUsers = await adminService.getAllUsers();

            if (!Array.isArray(backendUsers)) {
                console.error("❌ Backend returned invalid data:", backendUsers);
                return;
            }

            // MAP BACKEND → YOUR UI STRUCTURE
            const mapped = backendUsers.map(u => ({
                id: u.id,
                full_name: u.full_name || "N/A",
                email: u.email || "N/A",
                phone_number: u.phone_number || "N/A",
                role: u.role || "N/A",

                avatar: u.avatar?.url || null,

                status:
                    u.active === true
                        ? "active"
                        : u.active === false
                            ? "inactive"
                            : u.status || "pending",

                business_id: u.business_id || "—",
                total_points: u.total_points || 0,
                onboarded_at: u.created_at?.split("T")[0] || "N/A",
                updated_at: u.updated_at?.split("T")[0] || "N/A"
            }));

            setRows(mapped);

        } catch (err) {
            console.error("❌ Error loading users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const userGrowthData = useMemo(() => {
        const monthlyCounts = {};

        rows.forEach(user => {
            if (!user.onboarded_at) return;

            const month = new Date(user.onboarded_at).toLocaleString(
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
                value: monthlyCounts[month]
            }));
    }, [rows]);

    const handleActivateUser = async (user) => {
        try {

            const stored = localStorage.getItem("perkyyy_user");

            if (!stored) {
                toast.error("Admin session not found");
                return;
            }

            const parsed = JSON.parse(stored);
            const adminId = parsed?.user?.id;

            if (!adminId) {
                toast.error("Invalid admin session");
                return;
            }

            // 🚀 Call API
            await adminService.activateUser(adminId, user.id);

            // ✅ Update UI
            setRows(prev =>
                prev.map(x =>
                    x.id === user.id ? { ...x, status: "active" } : x
                )
            );

            toast.success("User activated successfully");

        } catch (err) {
            console.error("Activate user error:", err);
            toast.error("Failed to activate user");
        }
    };

    const handleSuspendUser = async (user) => {
        try {

            // ✅ Get admin from localStorage
            const stored = localStorage.getItem("perkyyy_user");

            if (!stored) {
                toast.error("Admin session not found");
                return;
            }

            const parsed = JSON.parse(stored);

            const adminId = parsed?.user?.id;

            if (!adminId) {
                toast.error("Invalid admin session");
                return;
            }

            // 🚀 Call API
            await adminService.deactivateUser(adminId, user.id);

            // ✅ Update UI
            setRows(prev =>
                prev.map(x =>
                    x.id === user.id ? { ...x, status: "inactive" } : x
                )
            );

            toast.success("User deactivated successfully");

        } catch (err) {
            console.error("Deactivate user error:", err);
            toast.error("Failed to deactivate user");
        }
    };


    const handleDeleteUser = async () => {
        const user = deleteModal.user;
        setDeleteModal({ open: false, user: null });

        try {

            await adminService.deleteUser(user.id);

            setRows(prev => prev.filter(x => x.id !== user.id));

            toast.success("User deleted successfully");

        } catch (err) {

            console.error(err);
            toast.error("Failed to delete user");

        }
    };



    const handleActivate = (user) => {
        setEditModal({
            open: true,
            user
        });
    };

    const handleSaveEdit = async () => {
        const user = editModal.user;

        try {

            await adminService.updateUser(user.id, {
                role: user.role,
                full_name: user.full_name,
                phone_number: user.phone_number
            });

            setRows(prev =>
                prev.map(u => u.id === user.id ? user : u)
            );

            setEditModal({ open: false, user: null });

            toast.success("User updated");

        } catch (err) {

            toast.error("Update failed");

        }
    };

    /* -------------------------------------------------------------
       FILTERING LOGIC
------------------------------------------------------------- */
    const filtered = useMemo(() => {
        let data = [...rows];

        if (query) {
            const q = query.toLowerCase();
            data = data.filter(u =>
                (u.full_name + u.email + (u.phone_number || "")).toLowerCase().includes(q)
            );
        }

        if (status !== "all") data = data.filter(u => u.status === status);
        if (role !== "all") data = data.filter(u => u.role === role);
        if (device !== "all") data = data.filter(u => u.device === device);

        if (dateFrom) data = data.filter(u => new Date(u.onboarded_at) >= new Date(dateFrom));
        if (dateTo) data = data.filter(u => new Date(u.onboarded_at) <= new Date(dateTo));

        return data;
    }, [rows, query, status, role, device, sort, dateFrom, dateTo]);

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

    /* -------------------------------------------------------------
       CHART DATA
------------------------------------------------------------- */
    /* -------------------------------------------
       Sparkline Trend
    -------------------------------------------- */
    const suspendedDummy = 5; // TEMPORARY DUMMY SUSPENDED COUNT
    const trendData = useMemo(() => {
        const daily = {};

        rows.forEach(u => {
            const d = u.onboarded_at;
            if (!daily[d]) daily[d] = 0;
            daily[d] += 1;
        });

        return Object.entries(daily).map(([date, value]) => ({
            date,
            value
        }));
    }, [rows]);

    const exportCSV = () => {
        const headers = [
            "ID",
            "Name",
            "Email",
            "Phone",
            "Role",
            "Status",
            "Joined"
        ];

        const csvRows = [
            headers.join(","),
            ...filtered.map(u =>
                [
                    u.id,
                    `"${u.full_name}"`,
                    u.email,
                    u.phone_number,
                    u.role,
                    u.status,
                    u.onboarded_at
                ].join(",")
            )
        ];

        const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "users.csv";
        a.click();

        URL.revokeObjectURL(url);
    };


    /* ---------------------- Highcharts: Role Donut ---------------------- */

    const rolesData = [
        { name: "User", value: rows.filter(u => u.role === "user").length },
        { name: "Merchant", value: rows.filter(u => u.role === "merchant").length },
        { name: "Cashier", value: rows.filter(u => u.role === "cashier").length },
        { name: "Admin", value: rows.filter(u => u.role === "admin").length },
    ];
    /* ---------------------- Highcharts: Role Donut ---------------------- */
    const roleDonutOptions = useMemo(() => {
        const data = rolesData.map(r => ({
            name: r.name,
            y: r.value
        }));

        return {
            chart: {
                type: "pie",
                options3d: { enabled: true, alpha: 35 },
                spacingTop: 4
            },
            title: {
                useHTML: true,
                text: `<div style="font-size:32px; font-weight:700;">${total}</div>`,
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
                        connectorColor: "#A0A0A0",
                        connectorWidth: 2,
                        distance: 20,
                        style: {
                            fontSize: "20px",
                            fontWeight: "600",
                            color: "#333",
                            textOutline: "none",
                        },
                        formatter: function () {
                            return `${this.point.name}<br><span style="color:${this.point.color}">${this.y}</span>`;
                        },
                    },

                }
            },
            series: [
                {
                    name: "Roles",
                    data,
                    colors: ["#4F46E5", "#22C55E", "#F97316", "#EC3186"], // 4 roles
                }
            ],
            credits: { enabled: false },
            legend: {
                enabled: true,
                align: "right",
                verticalAlign: "middle",
                layout: "vertical",
            },
        };
    }, [rolesData]);



    const statusData = [
        {
            name: "Approved",
            value: rows.filter(
                u => u.status?.toLowerCase() === "approved"
            ).length
        },
        {
            name: "Pending",
            value: rows.filter(
                u => u.status?.toLowerCase() === "pending"
            ).length
        },
        {
            name: "Active",
            value: rows.filter(
                u => u.active === true || u.status === "active"
            ).length
        },
        {
            name: "Inactive",
            value: rows.filter(
                u => u.active === false || u.status === "inactive"
            ).length
        }
    ];

    /* -------------------------------------------------------------
       ACTION HANDLERS
------------------------------------------------------------- */

    const toggleSelect = id => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    /* -------------------------------------------------------------
       UI RENDER
------------------------------------------------------------- */

    return (
        <div>

            {/* ---------------- TOP HEADER ---------------- */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-4xl font-extrabold">Manage Users</h1>
                    <p className="text-gray-600 mt-1">View, filter, analyze, and manage all registered users</p>
                </div>

                <button
                    onClick={exportCSV}
                    className="flex items-center gap-2 px-3 py-2 border rounded"
                >
                    <FiDownload /> Export CSV
                </button>
            </div>

            {/* --------------------------------------
                TOP ANALYTICS CARDS
            ----------------------------------------- */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                {/* Total Users */}
                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-white/80">Total Users</div>
                            <div className="text-2xl font-bold text-white">{rows.length}</div>
                        </div>
                        <div className="p-3 bg-[#eef6ff] rounded-lg">
                            <FiUsers className="text-[#0B61FF] w-6 h-6" />
                        </div>
                    </div>
                    <div className="text-sm text-white/80 mt-3">All registered accounts</div>
                    <div style={{ height: 60 }} className="mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <Area type="monotone" dataKey="value" stroke="#fff" fill="#ffffff30" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Active Users */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-white/80">Active Users</div>
                            <div className="text-2xl font-bold text-white">{rows.filter(u => u.status === "active").length}</div>
                        </div>
                        <div className="p-3 bg-[#ffeccc] rounded-lg">
                            <FiUser className="text-[#FFB020] w-6 h-6" />
                        </div>
                    </div>
                    <div className="text-sm text-white/80 mt-3">Users with active status</div>
                    <div style={{ height: 60 }} className="mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <Area type="monotone" dataKey="value" stroke="#fff" fill="#ffffff30" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* New Users (Last 7 Days) */}
                <div className="bg-gradient-to-br from-[#22C55E] to-[#0EA44A] p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-white/80">New Users (Last 7 Days)</div>
                            <div className="text-2xl font-bold text-white">
                                {rows.filter(u => new Date() - new Date(u.onboarded_at) <= 7 * 86400000).length}
                            </div>
                        </div>
                        <div className="p-3 bg-[#eaffea] rounded-lg">
                            <FiBarChart className="text-[#22C55E] w-6 h-6" />
                        </div>
                    </div>
                    <div className="text-sm text-white/80 mt-3">New recent signups</div>
                    <div style={{ height: 60 }} className="mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <Area type="monotone" dataKey="value" stroke="#fff" fill="#ffffff30" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Suspended Users (dummy) */}
                {/* <div className="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5] p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-white/80">Suspended Users</div>
                            <div className="text-2xl font-bold text-white">{suspendedDummy}</div>
                        </div>
                        <div className="p-3 bg-[#ffe5ea] rounded-lg">
                            <FiTrash2 className="text-[#EC3186] w-6 h-6" />
                        </div>
                    </div>
                    <div className="text-sm text-white/80 mt-3">Using dummy suspended count</div>
                    <div style={{ height: 60 }} className="mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <Area type="monotone" dataKey="value" stroke="#fff" fill="#ffffff30" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div> */}
                {/* Active Users */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-4 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-sm text-white/80">Inactive Users</div>
                            <div className="text-2xl font-bold text-white">{rows.filter(u => u.status === "inactive").length}</div>
                        </div>
                        <div className="p-3 bg-[#ffeccc] rounded-lg">
                            <FiUser className="text-[#FFB020] w-6 h-6" />
                        </div>
                    </div>
                    <div className="text-sm text-white/80 mt-3">Users with inactive status</div>
                    <div style={{ height: 60 }} className="mt-3">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trendData}>
                                <Area type="monotone" dataKey="value" stroke="#fff" fill="#ffffff30" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </section>

            {/* ---------------- CHARTS SECTION ---------------- */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

                <div className="bg-white p-5 rounded-xl shadow border">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold">User Growth</h3>
                        <span className="text-sm text-gray-500">
                            Monthly Registrations
                        </span>
                    </div>

                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={userGrowthData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />

                                <YAxis
                                    label={{
                                        value: "Users",
                                        angle: -90,
                                        position: "insideLeft"
                                    }}
                                />

                                <Tooltip
                                    formatter={(value) => [value, "Users"]}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#0B61FF"
                                    strokeWidth={3}
                                    dot={{ r: 5 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>


                <div className="bg-white p-5 rounded-xl shadow border">
                    <h3 className="text-lg font-bold mb-4">
                        User Status Overview
                    </h3>

                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData}>
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="name" />

                                <YAxis
                                    label={{
                                        value: "Users",
                                        angle: -90,
                                        position: "insideLeft",
                                    }}
                                />

                                <Tooltip
                                    formatter={(value) => [value, "Users"]}
                                />

                                <Bar
                                    dataKey="value"
                                    radius={[6, 6, 0, 0]}
                                >
                                    <Cell fill="#22C55E" />
                                    <Cell fill="#FFB020" />
                                    <Cell fill="#0B61FF" />
                                    <Cell fill="#EC3186" />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </section>

            {/* ---------------- FILTERS ---------------- */}
            <div className="bg-white p-4 rounded-xl shadow mb-4 flex gap-3">

                <div className="relative flex-1">
                    <input
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg pl-10"
                        placeholder="Search name, email..."
                    />
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 border rounded-lg">
                    <option value="all">Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Approved</option>
                </select>

                <select value={role} onChange={e => setRole(e.target.value)} className="px-3 py-2 border rounded-lg">
                    <option value="all">Role</option>
                    <option value="user">User</option>
                    <option value="merchant">Merchant</option>
                    <option value="cashier">Cashier</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            {/* ---------------- TABLE ---------------- */}
            <div className="bg-white rounded-xl shadow overflow-auto">
                <table className="w-full min-w-[900px]">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3"></th>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Phone</th>
                            <th className="p-3 text-left">Business ID</th>
                            {/* <th className="p-3 text-left">Total Points</th> */}
                            <th className="p-3 text-left">Role</th>
                            <th className="p-3 text-left">Status</th>
                            {/* <th className="p-3 text-left">Updated</th> */}
                            {/* <th className="p-3 text-left">Joined</th> */}
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {pageRows.map(u => (
                            <tr key={u.id} className="border-b hover:bg-gray-50">
                                <td className="p-3">
                                    <input type="checkbox" checked={selectedIds.has(u.id)} onChange={() => toggleSelect(u.id)} />
                                </td>
                                <td className="p-3">{u.id}</td>
                                <td className="p-3">{u.full_name}</td>
                                <td className="p-3">{u.email}</td>
                                <td className="p-3">{u.phone_number}</td>


                                <td className="p-3">{u.business_id}</td>
                                {/* <td className="p-3">{u.total_points}</td> */}
                                <td className="p-3">{u.role}</td>
                                <td className="p-3"><StatusBadge status={u.status} /></td>
                                {/* <td className="p-3">{u.onboarded_at}</td> */}
                                {/* <td className="p-3">{u.updated_at}</td> */}

                                <td className="p-3">
                                    <UserActions
                                        user={u}
                                        onView={(user) => setSelected(user)}
                                        onActivate={handleActivateUser}
                                        onSuspend={handleSuspendUser}
                                        onDelete={(user) => setDeleteModal({ open: true, user })}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {editModal.open && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white p-6 rounded-xl w-full max-w-md">

                        <h2 className="text-xl font-bold mb-4">
                            Edit User
                        </h2>

                        <input
                            value={editModal.user?.full_name || ""}
                            onChange={(e) =>
                                setEditModal({
                                    ...editModal,
                                    user: { ...editModal.user, full_name: e.target.value }
                                })
                            }
                            className="w-full border p-2 mb-3 rounded"
                            placeholder="Full Name"
                        />

                        <input
                            value={editModal.user.phone_number}
                            onChange={(e) =>
                                setEditModal({
                                    ...editModal,
                                    user: { ...editModal.user, phone_number: e.target.value }
                                })
                            }
                            className="w-full border p-2 mb-3 rounded"
                            placeholder="Phone"
                        />

                        <select
                            value={editModal.user.role}
                            onChange={(e) =>
                                setEditModal({
                                    ...editModal,
                                    user: { ...editModal.user, role: e.target.value }
                                })
                            }
                            className="w-full border p-2 mb-4 rounded"
                        >
                            <option value="user">User</option>
                            <option value="merchant">Merchant</option>
                            <option value="cashier">Cashier</option>
                            <option value="admin">Admin</option>
                        </select>

                        <div className="flex justify-end gap-3">

                            <button
                                onClick={() => setEditModal({ open: false, user: null })}
                                className="px-4 py-2 border rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSaveEdit}
                                className="px-4 py-2 bg-blue-600 text-white rounded"
                            >
                                Save
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {/* ✅ Place the modal HERE — not inside table */}
            <ConfirmModal
                open={deleteModal.open}
                title="Delete User?"
                message={`Are you sure you want to delete ${deleteModal.user?.full_name || "this user"}?`}
                onCancel={() => setDeleteModal({ open: false, user: null })}
                onConfirm={handleDeleteUser}
            />


            <Pagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} />

            {/* ---------------- DRAWER ---------------- */}
            {selected && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 w-full max-w-lg">

                        <h2 className="text-2xl font-bold mb-4">
                            User Details
                        </h2>

                        <div className="space-y-3">
                            <div className="flex justify-center mb-4">
                                <img
                                    src={
                                        selected.avatar
                                            ? `${process.env.REACT_APP_API_URL}${selected.avatar}`
                                            : "https://ui-avatars.com/api/?name=" +
                                            encodeURIComponent(selected.full_name)
                                    }
                                    alt={selected.full_name}
                                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                                />
                            </div>

                            <div>
                                <span className="font-semibold">ID:</span> {selected.id}
                            </div>

                            <div>
                                <span className="font-semibold">Name:</span> {selected.full_name}
                            </div>

                            <div>
                                <span className="font-semibold">Email:</span> {selected.email}
                            </div>

                            <div>
                                <span className="font-semibold">Phone:</span> {selected.phone_number}
                            </div>

                            <div>
                                <span className="font-semibold">Role:</span> {selected.role}
                            </div>

                            <div>
                                <span className="font-semibold">Status:</span>{" "}
                                <StatusBadge status={selected.status} />
                            </div>

                            <div>
                                <span className="font-semibold">Business ID:</span>{" "}
                                {selected.business_id}
                            </div>

                            <div>
                                <span className="font-semibold">Joined:</span>{" "}
                                {selected.onboarded_at}
                            </div>

                            <div>
                                <span className="font-semibold">Updated:</span>{" "}
                                {selected.updated_at}
                            </div>

                            <div>
                                <span className="font-semibold">Total Points:</span>{" "}
                                {selected.total_points}
                            </div>

                        </div>

                        <button
                            onClick={() => setSelected(null)}
                            className="mt-6 w-full bg-[#0B61FF] text-white py-2 rounded-lg"
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}
