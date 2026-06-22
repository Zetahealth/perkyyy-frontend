// src/admin/pages/AuditLogs.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
    Search,
    FileClock,
    ShieldCheck,
    Users,
    Activity,
    RefreshCcw,
    Eye,
    Download,
    FileText,
    X,
    Copy,
} from "lucide-react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
} from "recharts";

import adminAuditLogsService from "../../services/adminAuditLogsService";


/* ============================
   CONFIG
   ============================ */
// Toggle to true if you want the component to fetch from real API.
const USE_API = true; // <-- set to true to enable API fetching
const API_URL = "/api/v1/activity_logs"; // replace with real endpoint

/* ============================
   Dummy logs generator
   (same structure as backend)
   ============================ */
function generateDummyLogs(count = 120) {
    const actions = [
        "approve_user",
        "ban_user",
        "fraud_alerts",
        "deactivate_account",
        "create_user",
        "delete_user",
        "assign_role",
        "logout",
        "login",
    ];
    const descriptions = [
        "Admin approved a user",
        "User account was banned",
        "Admin viewed fraud alerts",
        "Account was deactivated by admin",
        "New user created successfully",
        "User deleted permanently",
        "Role assigned to user",
        "User logged out",
        "User logged in",
    ];
    const recordTypes = ["User", "Merchant", "Rule", "Auth"];
    const data = [];
    for (let i = 1; i <= count; i++) {
        const idx = i % actions.length;
        const created = new Date();
        created.setDate(created.getDate() - (i % 14));
        created.setHours((created.getHours() - (i % 24) + 24) % 24);
        data.push({
            id: i,
            action: actions[idx],
            description: descriptions[idx],
            record_type: recordTypes[i % 4],
            record_id: 2000 + i,
            actor_email: `admin${(i % 8) + 1}@system.com`,
            created_at: created.toISOString(),
            meta: {
                ip: `192.168.${i % 255}.${(i * 7) % 255}`,
                details: { sample: true, index: i },
            },
        });
    }
    return data;
}

/* ============================
   Utility functions
   ============================ */
function exportToCSV(items, filename = "audit_logs.csv") {
    if (!items || items.length === 0) {
        alert("No data to export");
        return;
    }

    const headers = Object.keys(items[0]).filter((k) => k !== "meta");

    const csv = [
        headers.join(","),
        ...items.map((row) =>
            headers.map((field) => {
                let val = row[field];
                if (typeof val === "object") val = JSON.stringify(val);
                return `"${String(val).replace(/"/g, '""')}"`;
            }).join(",")
        ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);

    document.body.appendChild(link);   // ✅ IMPORTANT
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

function exportToJson(items, filename = "audit_logs.json") {
    if (!items || items.length === 0) {
        alert("No data to export");
        return;
    }

    const blob = new Blob(
        [JSON.stringify(items, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);

    document.body.appendChild(link);   // ✅ IMPORTANT
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}
/* ============================
   Main Component
   ============================ */
export default function AuditLogs() {
    // data state
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterOpen, setFilterOpen] = useState(false);


    // filters & UI state
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState(""); // yyyy-mm-dd
    const [endDate, setEndDate] = useState("");
    const [selectedActors, setSelectedActors] = useState([]); // array of actor_email
    const [selectedActions, setSelectedActions] = useState([]); // array of action
    const [selectedRecordTypes, setSelectedRecordTypes] = useState([]); // record_type
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);
    const [modalLog, setModalLog] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    // analytics state (API)
    const [summary, setSummary] = useState(null);
    const [activityFrequency, setActivityFrequency] = useState([]);
    const [actionsBreakdown, setActionsBreakdown] = useState([]);
    const [recordDistribution, setRecordDistribution] = useState([]);
    const [topActorsApi, setTopActorsApi] = useState([]);
    const [filterOptions, setFilterOptions] = useState({
        actors: [],
        actions: [],
        record_types: [],
    });

    // pagination meta (API)
    const [totalCount, setTotalCount] = useState(0);

    /* -----------------------
       Fetch logs (dummy or API)
       ----------------------- */
    useEffect(() => {
        let mounted = true;

        const loadAuditDashboard = async () => {
            setLoading(true);
            try {
                if (!USE_API) {
                    const data = generateDummyLogs(120);
                    if (mounted) setLogs(data);
                    return;
                }

                console.log("🚀 Loading admin audit dashboard...");

                const [
                    summaryRes,
                    freqRes,
                    actionsRes,
                    recordRes,
                    topActorsRes,
                    filtersRes,
                    logsRes,
                ] = await Promise.all([
                    adminAuditLogsService.getAuditSummary(),
                    adminAuditLogsService.getActivityFrequency(),
                    adminAuditLogsService.getActionsBreakdown(),
                    adminAuditLogsService.getRecordDistribution(),
                    adminAuditLogsService.getTopActors(),
                    adminAuditLogsService.getAuditFilters(),
                    adminAuditLogsService.getAuditLogs({
                        page,
                        per_page: pageSize,
                        search,
                        actor_email: selectedActors.join(","),
                        action: selectedActions.join(","),
                        record_type: selectedRecordTypes.join(","),
                        from_date: startDate || undefined,
                        to_date: endDate || undefined,
                    }),
                ]);

                if (!mounted) return;

                console.log("📊 Summary:", summaryRes);
                console.log("📈 Frequency:", freqRes);
                console.log("🧩 Actions:", actionsRes);
                console.log("📁 Records:", recordRes);
                console.log("👥 Top actors:", topActorsRes);
                console.log("🎛️ Filters:", filtersRes);
                console.log("📄 Logs:", logsRes);

                setSummary(summaryRes);
                const normalizedFrequency = (freqRes?.labels || []).map((label, i) => ({
                    day: label,
                    count: freqRes?.data?.[i] ?? 0,
                }));

                setActivityFrequency(normalizedFrequency);

                setActionsBreakdown(
                    Array.isArray(actionsRes) ? actionsRes : []
                );
                setRecordDistribution(
                    Array.isArray(recordRes) ? recordRes : []
                );

                setTopActorsApi(
                    Array.isArray(topActorsRes) ? topActorsRes : []
                );


                setFilterOptions({
                    actors: filtersRes?.actors || [],
                    actions: filtersRes?.actions || [],
                    record_types: filtersRes?.record_types || [],
                });

                setLogs(Array.isArray(logsRes?.data) ? logsRes.data : []);
                setTotalCount(logsRes?.meta?.total ?? 0);

            } catch (error) {
                console.error("❌ Failed loading audit dashboard:", error);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadAuditDashboard();
        return () => (mounted = false);
    }, [
        USE_API,
        page,
        pageSize,
        search,
        startDate,
        endDate,
        selectedActors,
        selectedActions,
        selectedRecordTypes,
    ]);


    /* -----------------------
       Derived lists for filters
       ----------------------- */
    /* -----------------------
     Derived lists for filters
     ----------------------- */

    // dummy-derived options (from logs)
    const dummyActors = useMemo(
        () => Array.from(new Set(logs.map((l) => l.actor_email))).sort(),
        [logs]
    );

    const dummyActions = useMemo(
        () => Array.from(new Set(logs.map((l) => l.action))).sort(),
        [logs]
    );

    const dummyRecordTypes = useMemo(
        () => Array.from(new Set(logs.map((l) => l.record_type))).sort(),
        [logs]
    );

    // final options (API vs dummy)
    const allActors = USE_API ? filterOptions.actors : dummyActors;
    const allActions = USE_API ? filterOptions.actions : dummyActions;
    const allRecordTypes = USE_API ? filterOptions.record_types : dummyRecordTypes;


    /* -----------------------
       Filtering logic
       ----------------------- */
    const filtered = useMemo(() => {
        const s = search.trim().toLowerCase();
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;
        if (end) {
            // include full day
            end.setHours(23, 59, 59, 999);
        }

        return logs.filter((l) => {
            // search across several fields
            if (
                s &&
                !(
                    (l.action || "").toLowerCase().includes(s) ||
                    (l.actor_email || "").toLowerCase().includes(s) ||
                    (l.description || "").toLowerCase().includes(s) ||
                    (l.record_type || "").toLowerCase().includes(s) ||
                    String(l.record_id || "").includes(s)
                )
            ) {
                return false;
            }

            // date range
            if (start || end) {
                const created = new Date(l.created_at);
                if (start && created < start) return false;
                if (end && created > end) return false;
            }

            // actors multi-select
            if (selectedActors.length > 0 && !selectedActors.includes(l.actor_email)) {
                return false;
            }

            // actions multi-select
            if (selectedActions.length > 0 && !selectedActions.includes(l.action)) {
                return false;
            }

            // record types
            if (selectedRecordTypes.length > 0 && !selectedRecordTypes.includes(l.record_type)) {
                return false;
            }

            return true;
        });
    }, [logs, search, startDate, endDate, selectedActors, selectedActions, selectedRecordTypes]);

    /* -----------------------
       Pagination
       ----------------------- */
    const total = USE_API ? totalCount : filtered.length;

    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages, page]);

    const paginated = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    /* -----------------------
       TopCards metrics
       ----------------------- */
    const totalLogs = summary?.total_logs ?? 0;
const todayLogs = summary?.logs_today ?? 0;

const topActor = [
  summary?.top_actor?.email ?? "N/A",
  summary?.top_actor?.count ?? 0,
];


    // const todayLogs = USE_API
    //     ? summary?.today_logs ?? 0
    //     : logs.filter(
    //         (l) =>
    //             new Date(l.created_at).toDateString() ===
    //             new Date().toDateString()
    //     ).length;

    // const topActor = useMemo(() => {
    //     if (USE_API) {
    //         return [
    //             summary?.top_actor_email ?? "N/A",
    //             summary?.top_actor_count ?? 0,
    //         ];
    //     }

    //     if (logs.length === 0) return ["N/A", 0];

    //     const map = {};
    //     logs.forEach((l) => {
    //         map[l.actor_email] = (map[l.actor_email] || 0) + 1;
    //     });

    //     const [email, count] =
    //         Object.entries(map).sort((a, b) => b[1] - a[1])[0] || [];

    //     return [email ?? "N/A", count ?? 0];
    // }, [USE_API, summary, logs]);


    const chartTotalActivity = activityFrequency;
const actionBreakdownData = actionsBreakdown;
const topActorsChart = topActorsApi;
const recordTypeData = recordDistribution;


    // sparkline per topcard (small synthetic data derived from filtered logs counts)
    const sparkline = useMemo(() => {
        const base = filtered.slice(0, 12).map((_, i) => ({ value: (i * 7) % 10 + (filtered.length % 5) }));
        if (base.length === 0) return Array.from({ length: 6 }, (_, i) => ({ value: i % 4 + 1 }));
        return base;
    }, [filtered]);

    /* -----------------------
       Charts derived datasets
       ----------------------- */
    /* -----------------------
       Dummy charts (from logs)
    ----------------------- */

    // Activity frequency (last days)
    const dummyChartTotalActivity = useMemo(() => {
        const map = {};

        logs.forEach((l) => {
            const day = new Date(l.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
            });
            map[day] = (map[day] || 0) + 1;
        });

        return Object.entries(map).map(([day, count]) => ({
            day,
            count,
        }));
    }, [logs]);

    // Actions breakdown
    const dummyActionBreakdownData = useMemo(() => {
        const map = {};
        logs.forEach((l) => {
            map[l.action] = (map[l.action] || 0) + 1;
        });

        return Object.entries(map).map(([action, count]) => ({
            action,
            count,
        }));
    }, [logs]);

    // Top actors
    const dummyTopActorsChart = useMemo(() => {
        const map = {};
        logs.forEach((l) => {
            map[l.actor_email] = (map[l.actor_email] || 0) + 1;
        });

        return Object.entries(map)
            .map(([email, count]) => ({ email, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 6);
    }, [logs]);

    // Record type distribution
    const dummyRecordTypeData = useMemo(() => {
        const map = {};
        logs.forEach((l) => {
            map[l.record_type] = (map[l.record_type] || 0) + 1;
        });

        return Object.entries(map).map(([type, count]) => ({
            type,
            count,
        }));
    }, [logs]);

    /* -----------------------
       Final charts (API vs Dummy)
    ----------------------- */
    // const chartTotalActivity = USE_API
    //     ? activityFrequency
    //     : dummyChartTotalActivity;

    // const actionBreakdownData = USE_API
    //     ? actionsBreakdown
    //     : dummyActionBreakdownData;

    // const topActorsChart = USE_API
    //     ? topActorsApi
    //     : dummyTopActorsChart;

    // const recordTypeData = USE_API
    //     ? recordDistribution
    //     : dummyRecordTypeData;



    /* -----------------------
       UI actions
       ----------------------- */
    const refresh = async () => {
        setRefreshing(true);
        // If using API, re-fetch here - for demo we just simulate
        if (USE_API) {
            try {
                setLoading(true);
                const res = await fetch(API_URL);
                const data = await res.json();
                setLogs(Array.isArray(data) ? data : []);
            } catch (e) {
                console.error("Failed fetching logs", e);
            } finally {
                setLoading(false);
            }
        } else {
            // simulate small shuffle
            setLogs((prev) => [...prev].reverse());
        }
        setTimeout(() => setRefreshing(false), 600);
    };

    const openModal = (log) => setModalLog(log);
    const closeModal = () => setModalLog(null);
    const copyLog = (log) => {
        const text = JSON.stringify(log, null, 2);
        navigator.clipboard?.writeText(text);
        alert("Log copied to clipboard");
    };

    /* -----------------------
       Export filtered data
       ----------------------- */
const handleExportCSV = async () => {
    try {
        if (!USE_API) return exportToCSV(filtered);

        const res = await adminAuditLogsService.exportAuditLogsCSV({
            search,
            actor_email: selectedActors.join(","),
            action: selectedActions.join(","),
            record_type: selectedRecordTypes.join(","),
            from_date: startDate,
            to_date: endDate,
        });

        const csvString = res?.raw || "";

        const rows = csvString.split("\n");

        // ✅ FIX: check if only header
        if (rows.length <= 1 || !rows[1].trim()) {
            alert("No logs available to export");
            return;
        }

        const blob = new Blob([csvString], {
            type: "text/csv;charset=utf-8;",
        });

        downloadBlob(blob, "audit_logs.csv");

    } catch (err) {
        console.error("❌ CSV export failed", err);
    }
};

const handleExportJSON = async () => {
    try {
        if (!USE_API) return exportToJson(filtered);

        const res = await adminAuditLogsService.exportAuditLogsJSON({
            search,
            actor_email: selectedActors.join(","),
            action: selectedActions.join(","),
            record_type: selectedRecordTypes.join(","),
            from_date: startDate,
            to_date: endDate,
        });

        const data = res?.raw || res;

        if (!data || (Array.isArray(data) && data.length === 0)) {
            alert("No logs available to export");
            return;
        }

        const blob = new Blob(
            [typeof data === "string" ? data : JSON.stringify(data, null, 2)],
            { type: "application/json" }
        );

        downloadBlob(blob, "audit_logs.json");

    } catch (err) {
        console.error("❌ JSON export failed", err);
    }
};

const downloadBlob = (blob, filename) => {
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
};


    /* -----------------------
       Helper: toggle select multi
       ----------------------- */
    const toggleMulti = (value, setFn, current) => {
        // if already selected remove else add
        if (current.includes(value)) setFn(current.filter((c) => c !== value));
        else setFn([...current, value]);
    };

    /* -----------------------
       Render
       ----------------------- */
    return (
        <div className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <FileClock className="text-purple-600" />
                    Audit Logs
                </h1>

                <div className="flex items-center gap-2">
                    <button
                        onClick={refresh}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700"
                        title="Refresh"
                    >
                        <RefreshCcw className={refreshing ? "animate-spin" : ""} />
                        Refresh
                    </button>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleExportCSV}
                            className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md hover:bg-gray-200"
                        >
                            <Download /> CSV
                        </button>
                        <button
                            onClick={handleExportJSON}
                            className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md hover:bg-gray-200"
                        >
                            <FileText /> JSON
                        </button>
                    </div>
                </div>
            </div>

            {/* Top Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-[#6C4AE5] to-[#9D7BFF] p-5 rounded-xl shadow text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Total Logs</p>
                            <p className="text-3xl font-bold">{totalLogs}</p>
                        </div>
                        <div className="p-3 bg-white/30 rounded-lg">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 h-14">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparkline}>
                                <Area dataKey="value" stroke="#fff" fill="#ffffff40" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Logs Today</p>
                            <p className="text-3xl font-bold">{todayLogs}</p>
                        </div>
                        <div className="p-3 bg-white/30 rounded-lg">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 h-14">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparkline}>
                                <Area dataKey="value" stroke="#fff" fill="#ffffff40" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl shadow text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Top Actor</p>
                            <p className="text-xl font-bold">{topActor[0]}</p>
                            <p className="text-sm mt-1">{topActor[1]} Actions</p>
                        </div>
                        <div className="p-3 bg-white/30 rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 h-14">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparkline}>
                                <Area dataKey="value" stroke="#fff" fill="#ffffff40" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </section>



            {/* Analytics charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white border rounded-xl shadow p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Activity className="text-blue-600" /> Activity Frequency (last 12 days)
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartTotalActivity}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="count" stroke="#0B61FF" fill="#0B61FF20" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white border rounded-xl shadow p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <ShieldCheck className="text-purple-600" /> Actions Breakdown
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={actionBreakdownData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="action" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="count" fill="#6C4AE5" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white border rounded-xl shadow p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Users className="text-green-600" /> Top Actors
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topActorsChart} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="email" type="category" />
                                <Tooltip />
                                <Bar dataKey="count" fill="#10B981" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white border rounded-xl shadow p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <FileClock className="text-red-600" /> Record Type Distribution
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Tooltip />
                                <Legend />
                                <Pie data={recordTypeData} dataKey="count" nameKey="type" outerRadius={90} innerRadius={45} label />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-5 rounded-xl shadow-sm border mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Filters</h3>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

                    {/* Search Bar */}
                    <div className="lg:col-span-2 pt-5 ">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by action, actor, description..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            />
                        </div>
                    </div>

                    {/* Start Date */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Start Date
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => {
                                setStartDate(e.target.value);
                                setPage(1);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                        />
                    </div>

                    {/* End Date */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            End Date
                        </label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => {
                                setEndDate(e.target.value);
                                setPage(1);
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                        />
                    </div>
                </div>

                {/* Multi-select dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">

                    {/* Actors */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Actors
                        </label>
                        <div className="relative">
                            <select
                                multiple
                                value={selectedActors}
                                onChange={(e) =>
                                    setSelectedActors(Array.from(e.target.selectedOptions, (o) => o.value))
                                }
                                className="
            w-full px-3 py-2 rounded-lg border border-gray-300
            focus:ring-2 focus:ring-blue-500 focus:outline-none transition
            h-28 overflow-auto bg-gray-50
          "
                            >
                                {allActors.map((actor) => (
                                    <option key={actor} value={actor} className="py-1">
                                        {actor}
                                    </option>
                                ))}
                            </select>

                            {/* Chips display */}
                            <div className="flex flex-wrap gap-1 mt-2">
                                {selectedActors.map((a) => (
                                    <span
                                        key={a}
                                        className="flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                                    >
                                        {a}
                                        <button
                                            onClick={() =>
                                                setSelectedActors((prev) => prev.filter((x) => x !== a))
                                            }
                                            className="text-blue-700 hover:text-blue-900"
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Actions
                        </label>
                        <select
                            multiple
                            value={selectedActions}
                            onChange={(e) =>
                                setSelectedActions(Array.from(e.target.selectedOptions, (o) => o.value))
                            }
                            className="
          w-full px-3 py-2 rounded-lg border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:outline-none transition
          h-28 overflow-auto bg-gray-50
        "
                        >
                            {allActions.map((action) => (
                                <option key={action} value={action}>
                                    {action.replace(/_/g, " ")}
                                </option>
                            ))}
                        </select>

                        {/* Chips */}
                        <div className="flex flex-wrap gap-1 mt-2">
                            {selectedActions.map((a) => (
                                <span
                                    key={a}
                                    className="flex items-center gap-1 bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full"
                                >
                                    {a.replace(/_/g, " ")}
                                    <button
                                        onClick={() =>
                                            setSelectedActions((prev) => prev.filter((x) => x !== a))
                                        }
                                        className="text-purple-700 hover:text-purple-900"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Record Types */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                            Record Types
                        </label>

                        <select
                            multiple
                            value={selectedRecordTypes}
                            onChange={(e) =>
                                setSelectedRecordTypes(Array.from(e.target.selectedOptions, (o) => o.value))
                            }
                            className="
          w-full px-3 py-2 rounded-lg border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:outline-none transition
          h-28 overflow-auto bg-gray-50
        "
                        >
                            {allRecordTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>

                        {/* Chips */}
                        <div className="flex flex-wrap gap-1 mt-2">
                            {selectedRecordTypes.map((t) => (
                                <span
                                    key={t}
                                    className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full"
                                >
                                    {t}
                                    <button
                                        onClick={() =>
                                            setSelectedRecordTypes((prev) => prev.filter((x) => x !== t))
                                        }
                                        className="text-green-700 hover:text-green-900"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>


            {/* Table */}
            <div className="bg-white shadow rounded-lg border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-100 text-sm text-gray-600">
                        <tr>
                            <th className="px-4 py-3">Actor</th>
                            <th className="px-4 py-3">Action</th>
                            <th className="px-4 py-3">Record</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Timestamp</th>
                            <th className="px-4 py-3 text-center">View</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-8 text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        ) : paginated.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-8 text-gray-500">
                                    No logs found.
                                </td>
                            </tr>
                        ) : (
                            paginated.map((log) => (
                                <tr key={log.id} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-3">{log.actor_email}</td>
                                    <td className="px-4 py-3 capitalize">{log.action.replace(/_/g, " ")}</td>
                                    <td className="px-4 py-3">{log.record_type} #{log.record_id}</td>
                                    <td className="px-4 py-3 text-sm">{log.description}</td>
                                    <td className="px-4 py-3 text-sm">{new Date(log.created_at).toLocaleString()}</td>
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={() => openModal(log)}
                                                className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                                                title="View details"
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    exportToCSV([log], `log-${log.id}.csv`);
                                                }}
                                                className="p-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                                                title="Export single log"
                                            >
                                                <Download size={16} />
                                            </button>
                                        </div>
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
                    Showing <strong>{Math.min((page - 1) * pageSize + 1, filtered.length || 0)}</strong> to{" "}
                    <strong>{Math.min(page * pageSize, filtered.length)}</strong> of <strong>{filtered.length}</strong>
                </div>

                <div className="flex items-center gap-2">
                    <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 border rounded disabled:opacity-50">
                        Prev
                    </button>

                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button key={i} onClick={() => setPage(i + 1)} className={`px-3 py-1 rounded ${page === i + 1 ? "bg-indigo-600 text-white" : "border"}`}>
                            {i + 1}
                        </button>
                    ))}

                    <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 border rounded disabled:opacity-50">
                        Next
                    </button>
                </div>
            </div>

            {/* Modal */}
            {modalLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
                    <div className="relative bg-white rounded-lg shadow-lg max-w-3xl w-full p-6 z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Log Details</h3>
                            <div className="flex items-center gap-2">
                                <button onClick={() => copyLog(modalLog)} className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                                    <Copy />
                                </button>
                                <button onClick={closeModal} className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                                    <X />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 text-sm">
                            <div>
                                <strong>Actor:</strong> {modalLog.actor_email}
                            </div>
                            <div>
                                <strong>Action:</strong> {modalLog.action}
                            </div>
                            <div>
                                <strong>Record:</strong> {modalLog.record_type} #{modalLog.record_id}
                            </div>
                            <div>
                                <strong>Description:</strong> {modalLog.description}
                            </div>
                            <div>
                                <strong>Timestamp:</strong> {new Date(modalLog.created_at).toLocaleString()}
                            </div>

                            <div>
                                <strong>Meta:</strong>
                                <pre className="mt-2 max-h-48 overflow-auto bg-gray-50 p-3 rounded text-xs">{JSON.stringify(modalLog.meta, null, 2)}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
