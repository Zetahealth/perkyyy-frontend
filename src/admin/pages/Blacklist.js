// src/admin/pages/Blacklist.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
    Search,
    Ban,
    RefreshCcw,
    XCircle,
    Eye,
    Trash2,
    Users,
    Cpu,
    Clock,
    Database,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import adminBlacklistService from "../../services/adminBlacklistService";
import adminService from "../../services/adminService";

/**
 * Dummy data generator (creates N items)
 */
function generateDummyBlacklist(count = 57) {
    const types = ["user", "email", "ip", "device"];
    const reasons = [
        "fraudulent activity",
        "chargeback",
        "spam",
        "multiple failed logins",
        "policy violation",
        "abusive behavior",
    ];
    const data = [];

    for (let i = 1; i <= count; i++) {
        const t = types[i % types.length];
        const val =
            t === "user"
                ? `user_${1000 + i}@example.com`
                : t === "email"
                    ? `blocked${i}@spam.com`
                    : t === "ip"
                        ? `192.168.${i % 255}.${(i * 7) % 255}`
                        : `device-${(10000 + i).toString(16)}`;

        data.push({
            id: `blk-${i}`,
            type: t,
            value: val,
            reason: reasons[i % reasons.length],
            createdAt: new Date(Date.now() - (i * 3600 + (i % 60) * 60) * 1000).toISOString(),
            flaggedBy: i % 3 === 0 ? "system" : "admin",
        });
    }

    return data;
}



export default function Blacklist() {
    // data
    const [blacklist, setBlacklist] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    // pagination state
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // refresh animation toggle
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {

                setLoading(true);

                const [listRes, statsRes] = await Promise.all([
                    adminBlacklistService.getBlacklist(),
                    adminBlacklistService.getStats(),
                ]);

                const normalized = (listRes?.items || []).map((b) => ({
                    id: b.id,
                    type: b.entry_type.toLowerCase(),
                    value: b.value,
                    reason: b.reason,
                    flaggedBy: b.flagged_by,
                    createdAt: b.created_at,
                }));


                setBlacklist(normalized);
            } catch (error) {
                console.error("❌ Blacklist API Error:", error);
            } finally {
                setLoading(false);

            }
        };

        fetchData();
    }, []);


    // simulate "refresh" (for demo only)
    const handleRefresh = async () => {

        setRefreshing(true);
        setLoading(true);

        try {
            const res = await adminBlacklistService.getBlacklist();


            const normalized = (res?.items || []).map((b) => ({
                id: b.id,
                type: b.entry_type.toLowerCase(),
                value: b.value,
                reason: b.reason,
                flaggedBy: b.flagged_by,
                createdAt: b.created_at,
            }));



            setBlacklist(normalized);
        } catch (err) {
            console.error("❌ Refresh failed:", err);
        } finally {
            setRefreshing(false);
            setLoading(false);
            setPage(1);

        }
    };

    // basic search / filter
    const filtered = useMemo(() => {
        const s = searchTerm.trim().toLowerCase();
        if (!s) return blacklist;
        return blacklist.filter((it) => {
            return (
                (it.type || "").toLowerCase().includes(s) ||
                (it.value || "").toLowerCase().includes(s) ||
                (it.reason || "").toLowerCase().includes(s) ||
                (it.flaggedBy || "").toLowerCase().includes(s)
            );
        });
    }, [blacklist, searchTerm]);

    // pagination calculations
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages, page]);

    const paginated = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    // top card metrics
    const totalBlacklisted = blacklist.length;
    const blockedToday = blacklist.filter((b) => {
        const created = new Date(b.createdAt);
        const now = new Date();
        return (
            created.getFullYear() === now.getFullYear() &&
            created.getMonth() === now.getMonth() &&
            created.getDate() === now.getDate()
        );
    }).length;
    const byType = useMemo(() => {
        return blacklist.reduce((acc, cur) => {
            acc[cur.type] = (acc[cur.type] || 0) + 1;
            return acc;
        }, {});
    }, [blacklist]);

    // actions
    const handleUnban = (id) => {
        if (!window.confirm("Remove this entry from blacklist?")) return;
        setBlacklist((prev) => prev.filter((it) => it.id !== id));
    };

    const handleDelete = async (id) => {


        if (!window.confirm("Delete this blacklist record permanently?")) {

            return;
        }

        try {

            await adminBlacklistService.deleteBlacklistEntry(id);

            setBlacklist((prev) => {
                const updated = prev.filter((it) => it.id !== id);

                return updated;
            });
        } catch (error) {
            console.error("❌ Delete failed:", error);
        }
    };


    // Create form state
    const [form, setForm] = useState({
        entry_type: "Email",
        value: "",
        reason: "",
        flagged_by: "admin",
    });

    const [creating, setCreating] = useState(false);
const getCurrentUserId = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("currentUser") || "{}"
    );
    return user?.id || null;
  } catch {
    return null;
  }
};
    const handleCreate = async (e) => {
        e.preventDefault();



        if (!form.value || !form.reason) {

            alert("Value and reason are required");
            return;
        }

        try {
            setCreating(true);

           const adminId = getCurrentUserId();

const payload = {
  access_list: {
    entry_type: form.entry_type.toLowerCase(),
    value: form.value, // user being blocked
    reason: form.reason,
    flagged_by: form.flagged_by,
    blocked_at: new Date().toISOString(),
    user_id: adminId, // admin performing block action
  },
};

console.log("Blacklist Payload:", payload);

            const res = await adminBlacklistService.createBlacklistEntry(payload);



            const refreshed = await adminBlacklistService.getBlacklist();


            const normalized = (refreshed?.items || []).map((b) => ({
                id: b.id,
                type: b.entry_type.toLowerCase(),
                value: b.value,
                reason: b.reason,
                flaggedBy: b.flagged_by,
                createdAt: b.created_at,
            }));


            setBlacklist(normalized);

            setForm({
                entry_type: "Email",
                value: "",
                reason: "",
                flagged_by: "admin",
            });
        } catch (error) {
            console.error("❌ Create Blacklist Error:", error);
        } finally {
            setCreating(false);
        }
    };


    const fetchUsers = async () => {
        const data = await adminService.getAllUsers();
        setUsers(Array.isArray(data) ? data : []);
    };
    useEffect(() => {
        fetchUsers();
    }, []);
    // Generate chart data from blacklist data
    const chartTotalBlacklisted = useMemo(() => {
        // Create last 12 days trend
        const days = Array.from({ length: 12 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (11 - i));

            const count = blacklist.filter((item) => {
                const created = new Date(item.createdAt);
                return (
                    created.getFullYear() === date.getFullYear() &&
                    created.getMonth() === date.getMonth() &&
                    created.getDate() === date.getDate()
                );
            }).length;

            return { label: date.toLocaleDateString("en", { day: "2-digit" }), value: count };
        });

        return days;
    }, [blacklist]);


    // Blocked Today – Hourly Trend
    const chartBlockedToday = useMemo(() => {
        const hours = Array.from({ length: 12 }, (_, i) => {
            const hour = 24 - (11 - i);

            const count = blacklist.filter((item) => {
                const created = new Date(item.createdAt);
                const now = new Date();
                return (
                    created.getFullYear() === now.getFullYear() &&
                    created.getMonth() === now.getMonth() &&
                    created.getDate() === now.getDate() &&
                    created.getHours() === hour
                );
            }).length;

            return { label: `${hour}:00`, value: count };
        });
        return hours;
    }, [blacklist]);


    // Most common type trend
    const chartTypeTrend = useMemo(() => {
        const trendType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0]?.[0];

        if (!trendType) return [{ label: "None", value: 0 }];

        const days = Array.from({ length: 12 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (11 - i));

            const count = blacklist.filter((item) => {
                const created = new Date(item.createdAt);
                return (
                    item.type === trendType &&
                    created.getFullYear() === date.getFullYear() &&
                    created.getMonth() === date.getMonth() &&
                    created.getDate() === date.getDate()
                );
            }).length;

            return { label: date.toLocaleDateString("en", { day: "2-digit" }), value: count };
        });

        return days;
    }, [byType, blacklist]);



    // small utility for formatting
    const formatDate = (iso) => new Date(iso).toLocaleString();

    return (
        <div className="w-full">
            {/* header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                    <Ban className="text-red-600" />
                    Blacklist Management
                </h1>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRefresh}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
                    >
                        <RefreshCcw size={18} className={refreshing ? "animate-spin" : ""} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Top cards */}
            {/* Top Cards — Styled like Cashiers Dashboard */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                {/* Total Blacklisted */}
                <div className="bg-gradient-to-br from-[#EC3186] to-[#FD7BB2] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Total Blacklisted</p>
                            <p className="text-3xl font-bold text-white">{blacklist.length}</p>
                        </div>
                        <div className="p-3 bg-[#ffe4f0] rounded-xl">
                            <Ban className="text-[#EC3186] w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        {Math.round((blacklist.length / 100) * 12)}% increase vs last month
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartTotalBlacklisted}>
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#ffffff"
                                    fill="#ffffff30"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>

                    </div>
                </div>

                {/* Blocked Today */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Blocked Today</p>
                            <p className="text-3xl font-bold text-white">{blockedToday}</p>
                        </div>
                        <div className="p-3 bg-[#fff3e0] rounded-xl">
                            <Clock className="text-[#FF7A00] w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        {blockedToday === 0 ? "No new blocks today" : "+ New entries added"}
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartBlockedToday}>
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#ffffff"
                                    fill="#ffffff30"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>

                    </div>
                </div>

                {/* Most Common Type */}
                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Most Common Type</p>
                            <p className="text-3xl font-bold text-white capitalize">
                                {Object.keys(byType).length === 0
                                    ? "--"
                                    : Object.entries(byType).sort((a, b) => b[1] - a[1])[0][0]}
                            </p>
                        </div>
                        <div className="p-3 bg-[#eef6ff] rounded-xl">
                            <Users className="text-[#0B61FF] w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white mt-2">
                        {Object.keys(byType).length === 0
                            ? "No data yet"
                            : `${Object.entries(byType).sort((a, b) => b[1] - a[1])[0][1]} Entries`}
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartTypeTrend}>
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#ffffff"
                                    fill="#ffffff30"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>

                    </div>
                </div>

            </section>


            {/* Search & controls */}
            <div className="bg-white p-4 rounded-lg shadow-sm border mb-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex items-center gap-2 w-full sm:w-1/2">
                    <Search className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search type / value / reason / flaggedBy..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setPage(1);
                        }}
                        className="w-full outline-none bg-transparent text-gray-700"
                    />
                </div>

                <div className="flex items-center gap-2 ml-auto">
                    <label className="text-sm text-gray-600">Page size</label>
                    <select
                        value={pageSize}
                        onChange={(e) => {
                            setPageSize(Number(e.target.value));
                            setPage(1);
                        }}
                        className="border rounded px-2 py-1 text-sm"
                    >
                        {[5, 10, 20, 50].map((n) => (
                            <option key={n} value={n}>
                                {n}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            {/* Create Blacklist Entry */}
            <div className="bg-white p-5 rounded-lg shadow-sm border mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Ban className="text-red-600" />
                    Add to Blacklist
                </h3>

                <form
                    onSubmit={handleCreate}
                    className="grid grid-cols-1 md:grid-cols-5 gap-4"
                >
                    {/* Entry Type */}
                    <select
                        value={form.entry_type}
                        onChange={(e) =>
                            setForm({ ...form, entry_type: e.target.value })
                        }
                        className="border rounded px-3 py-2 text-sm"
                    >
                        <option>Email</option>
                        <option>User</option>
                    </select>

                    {/* Value */}
                    {/* Value */}

                    {form.entry_type === "User" ? (
                        <select
                            value={form.value}
                            onChange={(e) =>
                                setForm({ ...form, value: e.target.value })
                            }
                            className="border rounded px-3 py-2 text-sm"
                        >
                            <option value="">Select User</option>

                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name || user.full_name || user.email}
                                </option>
                            ))}
                        </select>
                    ) : (
                         <select
                            value={form.value}
                            onChange={(e) =>
                                setForm({ ...form, value: e.target.value })
                            }
                            className="border rounded px-3 py-2 text-sm"
                        >
                            <option value="">Select User</option>

                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    { user.email}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Reason */}
                    <input
                        type="text"
                        placeholder="Reason (Fraud, Spam, etc)"
                        value={form.reason}
                        onChange={(e) =>
                            setForm({ ...form, reason: e.target.value })
                        }
                        className="border rounded px-3 py-2 text-sm"
                    />

                    {/* Flagged By */}
                    <input
                        type="text"
                        value={form.flagged_by}
                        onChange={(e) =>
                            setForm({ ...form, flagged_by: e.target.value })
                        }
                        className="border rounded px-3 py-2 text-sm"
                    />

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={creating}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition disabled:opacity-60"
                    >
                        {creating ? "Adding..." : "Block"}
                    </button>
                </form>
            </div>


            {/* Table */}
            <div className="bg-white shadow rounded-lg border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-100 text-sm text-gray-600">
                        <tr>
                            <th className="px-4 py-3 w-40">Type</th>
                            <th className="px-4 py-3">Value</th>
                            <th className="px-4 py-3">Reason</th>
                            <th className="px-4 py-3">Flagged By</th>
                            <th className="px-4 py-3">Blocked At</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="py-8 text-center text-gray-500">
                                    Loading…
                                </td>
                            </tr>
                        ) : paginated.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="py-8 text-center text-gray-500">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            paginated.map((item) => (
                                <tr key={item.id} className="border-t hover:bg-gray-50 transition">
                                    <td className="px-4 py-3 capitalize font-medium">{item.type}</td>
                                    <td className="px-4 py-3 break-words max-w-xs">{item.value}</td>
                                    <td className="px-4 py-3 text-sm text-gray-700">{item.reason}</td>
                                    <td className="px-4 py-3 text-sm">{item.flaggedBy}</td>
                                    <td className="px-4 py-3 text-sm">{formatDate(item.createdAt)}</td>
                                    <td className="px-4 py-3 flex justify-center gap-2">
                                        <button title="View" className="p-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200">
                                            <Eye size={16} />
                                        </button>

                                        <button
                                            onClick={() => {
                                                handleUnban(item.id);
                                            }}
                                            title="Unban"
                                            className="p-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200"
                                        >
                                            <XCircle size={16} />
                                        </button>

                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            title="Delete"
                                            className="p-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                    Showing <strong>{Math.min((page - 1) * pageSize + 1, total || 0)}</strong> to{" "}
                    <strong>{Math.min(page * pageSize, total)}</strong> of <strong>{total}</strong> entries
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }).map((_, i) => {
                            const p = i + 1;
                            return (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    className={`px-3 py-1 rounded ${p === page ? "bg-indigo-600 text-white" : "border"}`}
                                >
                                    {p}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

/* helpers */
function formatDate(iso) {
    try {
        return new Date(iso).toLocaleString();
    } catch {
        return iso;
    }
}
