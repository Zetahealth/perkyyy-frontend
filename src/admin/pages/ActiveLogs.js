// src/admin/pages/ActiveLogs.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FileClock,
    Search,
    Users,
    Activity,
    RefreshCcw,
    Eye,
    FileText,
    Download,
    X,
    Copy,
    Clock,
    CheckCircle,
    UserX,
    PlusCircle,
    AlertTriangle,
    Zap,
    Repeat,
    Tag,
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
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import activeLogsService from "../../services/activeLogsService";


/* ======================================================
   Utilities
   ====================================================== */
function downloadBlob(content, filename, type = "text/plain") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function mapBackendLog(l) {
    // Map backend naming to UI-friendly fields
    return {
        ...l,
        description: l.description || l.details || l.message || "",
        actor_email: l.actor_email || (l.actor_id ? `user${l.actor_id}@unknown` : "unknown"),
        actor_type: l.actor_type || "Unknown",
    };
}

function actionBadgeProps(action) {
    // returns { colorClass, label, icon }
    const a = (action || "").toLowerCase();
    if (a.includes("approve") || a.includes("create")) return { color: "bg-emerald-100", text: "Approved / Created", icon: CheckCircle };
    if (a.includes("ban") || a.includes("delete")) return { color: "bg-red-100", text: "Removed / Banned", icon: UserX };
    if (a.includes("fraud") || a.includes("risk")) return { color: "bg-yellow-100", text: "Risk", icon: AlertTriangle };
    if (a.includes("login") || a.includes("logout")) return { color: "bg-orange-100", text: "Auth", icon: Clock };
    if (a.includes("assign")) return { color: "bg-violet-100", text: "Role", icon: Tag };
    if (a.includes("export")) return { color: "bg-sky-100", text: "Export", icon: Download };
    return { color: "bg-gray-100", text: action.replace(/_/g, " "), icon: Zap };
}

/* ======================================================
   Main Component Part 1
   ====================================================== */
export default function ActiveLogs() {
    const navigate = useNavigate();

    // raw logs & loading
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    // UI state
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedActors, setSelectedActors] = useState([]);
    const [selectedActions, setSelectedActions] = useState([]);
    const [selectedRecordTypes, setSelectedRecordTypes] = useState([]);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);
    const [modalLog, setModalLog] = useState(null);
    const [filterOpen, setFilterOpen] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [summary, setSummary] = useState(null);
    const [actionBreakdownApi, setActionBreakdownApi] = useState([]);
    const [activityTrendApi, setActivityTrendApi] = useState([]);

    // sorting: field and direction
    const [sortBy, setSortBy] = useState({ field: "created_at", dir: "desc" });

    /* ------------------------------------------
       Load logs (API or dummy) + map fields
       ------------------------------------------ */
    useEffect(() => {
        let mounted = true;

        async function load() {
            setLoading(true);

            try {
                console.log("📡 Logs");
                const logsRes = await activeLogsService.getLogs();
                if (mounted) setLogs((logsRes || []).map(mapBackendLog));
            } catch (e) {
                console.error("❌ Logs failed", e);
                if (mounted) setLogs([]);
            }

            try {
                console.log("📡 Summary");
                const res = await activeLogsService.getSummary();
                if (mounted) setSummary(res);
            } catch (e) {
                console.error("❌ Summary failed", e);
            }

            try {
                console.log("📡 Actions breakdown");
                const res = await activeLogsService.getActionsBreakdown();
                if (mounted && res?.breakdown) {
                    const normalized = Object.entries(res.breakdown).map(
                        ([action, count]) => ({ action, count })
                    );
                    setActionBreakdownApi(normalized);
                }
            } catch (e) {
                console.error("❌ Actions breakdown failed", e);
            }

            try {
                console.log("📡 Activity trend");
                const res = await activeLogsService.getActivityTrend();

                if (mounted && res?.trend) {
                    const normalized = Object.entries(res.trend).map(
                        ([date, count]) => ({
                            date,
                            count,
                        })
                    );

                    setActivityTrendApi(normalized);
                }
            } catch (e) {
                console.warn("⚠️ Activity trend failed");
                if (mounted) setActivityTrendApi([]);
            }
            if (mounted) setLoading(false);
        }

        load();
        return () => { mounted = false; };
    }, []);


    /* ------------------------------------------
       Derived lists for filters
       ------------------------------------------ */
    const allActors = useMemo(() => {
        return Array.from(new Set(logs.map((l) => l.actor_email))).sort();
    }, [logs]);

    const allActions = useMemo(() => {
        return Array.from(new Set(logs.map((l) => l.action))).sort();
    }, [logs]);

    const allRecordTypes = useMemo(() => {
        return Array.from(new Set(logs.map((l) => l.record_type))).sort();
    }, [logs]);

    /* ------------------------------------------
       Filtering logic (search, date range, multi selects)
       ------------------------------------------ */
    const filtered = useMemo(() => {
        const s = (search || "").trim().toLowerCase();
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;
        if (end) end.setHours(23, 59, 59, 999);

        return logs.filter((l) => {
            // search
            if (s) {
                const matches =
                    (l.action || "").toLowerCase().includes(s) ||
                    (l.actor_email || "").toLowerCase().includes(s) ||
                    (l.description || "").toLowerCase().includes(s) ||
                    (l.record_type || "").toLowerCase().includes(s) ||
                    String(l.record_id || "").includes(s);
                if (!matches) return false;
            }

            // date
            if (start || end) {
                const created = new Date(l.created_at);
                if (start && created < start) return false;
                if (end && created > end) return false;
            }

            // multi selects
            if (selectedActors.length > 0 && !selectedActors.includes(l.actor_email)) return false;
            if (selectedActions.length > 0 && !selectedActions.includes(l.action)) return false;
            if (selectedRecordTypes.length > 0 && !selectedRecordTypes.includes(l.record_type)) return false;

            return true;
        });
    }, [logs, search, startDate, endDate, selectedActors, selectedActions, selectedRecordTypes]);

    /* ------------------------------------------
       Sorting
       ------------------------------------------ */
    const sorted = useMemo(() => {
        const s = [...filtered];
        const { field, dir } = sortBy;
        s.sort((a, b) => {
            let va = a[field], vb = b[field];
            if (field === "created_at") {
                va = new Date(va).getTime(); vb = new Date(vb).getTime();
            } else {
                va = (va || "").toString().toLowerCase();
                vb = (vb || "").toString().toLowerCase();
            }
            if (va < vb) return dir === "asc" ? -1 : 1;
            if (va > vb) return dir === "asc" ? 1 : -1;
            return 0;
        });
        return s;
    }, [filtered, sortBy]);

    /* ------------------------------------------
       Pagination
       ------------------------------------------ */
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages]);

    const paginated = useMemo(() => {
        const start = (page - 1) * pageSize;
        return sorted.slice(start, start + pageSize);
    }, [sorted, page, pageSize]);



    /* ------------------------------------------
       Top card metrics & sparkline
       ------------------------------------------ */
    const totalLogs = summary?.total_logs ?? logs.length;
    const todayLogs = summary?.logs_today ?? 0;
    const topActor = [
        summary?.top_actor?.email ?? "N/A",
        summary?.top_actor?.count ?? 0,
    ];


    const sparkline = useMemo(() => {
        // small synthetic series based on dayWiseActivity
        const arr = Array.from({ length: 8 }).map((_, i) => ({ value: (i * 3 + (total % 5)) % 10 }));
        return arr;
    }, [total]);

    // ✅ ADD THIS BLOCK
    const actionBreakdown = useMemo(() => {
        const map = {};
        logs.forEach((l) => {
            map[l.action] = (map[l.action] || 0) + 1;
        });
        return Object.entries(map).map(([action, count]) => ({
            action,
            count,
        }));
    }, [logs]);


    const activityLineOptions = {
        chart: {
            type: "spline",
            backgroundColor: "transparent",
            spacingTop: 0,
            spacingBottom: 0,
        },
        title: { text: null },

        xAxis: {
            categories: activityTrendApi.map(d => d.date),

            labels: { style: { color: "#7b8aa5" } },
            tickColor: "#eee",
        },

        yAxis: {
            title: { text: null },
            gridLineColor: "#f1f5f9",
        },

        series: [
            {
                name: "Activity",
                data: activityTrendApi.map(d => d.count),


                color: "#0B61FF",
                marker: { enabled: false },
                lineWidth: 3,
            },
        ],

        credits: { enabled: false },
        legend: { enabled: false },

        plotOptions: {
            spline: {
                lineWidth: 3,
            },
        },
    };


    const actionsBreakdown3DOptions = {
        chart: {
            type: "pie",
            options3d: { enabled: true, alpha: 45 },
            spacingTop: 0,
            spacingBottom: 0,
            spacingLeft: 0,
            spacingRight: 0,
            marginTop: 0,
        },
        title: { text: "" },
        plotOptions: {
            pie: {
                innerSize: 80,
                depth: 45,
                dataLabels: {
                    enabled: true,
                    format: "{point.name}: {point.y}",
                },
            },
        },
        series: [
            {
                name: "Actions",
                data: (actionBreakdownApi.length ? actionBreakdownApi : actionBreakdown).map(item => [
                    item.action.replace(/_/g, " "),
                    item.count,
                ]),

                colors: ["#d21616ff", "#9D7BFF", "#eda53aff", "#e82da3ff", "#000dffff"],
            },
        ],
    };


    /* ======================================================
       Main Component Part 2 - UI rendering + actions
       ====================================================== */

    const refresh = async () => {
        setRefreshing(true);
        try {
            const logsRes = await activeLogsService.getLogs();
            setLogs((logsRes || []).map(mapBackendLog));
        } catch (e) {
            console.error("❌ Refresh failed", e);
        } finally {
            setRefreshing(false);
        }
    };


    const exportFilteredCSV = async () => {
        try {
            const blob = await activeLogsService.exportLogs();
            downloadBlob(blob, "activity_logs_export.csv", "text/csv");
        } catch (e) {
            alert("Failed to export logs");
        }
    };


    const exportFilteredJSON = () => {
        downloadBlob(JSON.stringify(sorted, null, 2), "activity_logs_export.json", "application/json");
    };

    const openModal = (log) => setModalLog(log);
    const closeModal = () => setModalLog(null);
    const copyLog = (log) => {
        navigator.clipboard?.writeText(JSON.stringify(log, null, 2));
        alert("Copied log JSON to clipboard");
    };

    // timeline toggle
    const [showTimeline, setShowTimeline] = useState(false);

    /* ======================================================
       Render starts here
     ====================================================== */
    return (
        <div className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <FileClock className="text-purple-600" /> Active Logs
                </h1>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowTimeline((s) => !s)}
                        className="px-3 py-2 border rounded bg-white hover:bg-gray-50"
                        title="Toggle timeline view"
                    >
                        {showTimeline ? "Hide Timeline" : "Show Timeline"}
                    </button>

                    <button
                        onClick={refresh}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md"
                        title="Refresh logs"
                    >
                        <RefreshCcw className={refreshing ? "animate-spin" : ""} /> Refresh
                    </button>

                    <div className="flex items-center gap-2">
                        <button onClick={exportFilteredCSV} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
                            <Download /> CSV
                        </button>
                        <button onClick={exportFilteredJSON} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
                            <FileText /> JSON
                        </button>
                    </div>
                </div>
            </div>

            {/* Top Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-[#6C4AE5] to-[#9D7BFF] p-5 rounded-xl text-white shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Total Logs</p>
                            <p className="text-3xl font-bold">{totalLogs}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg"><Activity /></div>
                    </div>
                    <div className="mt-3 h-14">
                        <ResponsiveContainer width="100%" height="100%"><AreaChart data={sparkline}><Area dataKey="value" stroke="#fff" fill="#ffffff30" /></AreaChart></ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl text-white shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Logs Today</p>
                            <p className="text-3xl font-bold">{todayLogs}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg"><Users /></div>
                    </div>
                    <div className="mt-3 h-14">
                        <ResponsiveContainer width="100%" height="100%"><AreaChart data={sparkline}><Area dataKey="value" stroke="#fff" fill="#ffffff30" /></AreaChart></ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl text-white shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm">Top Actor</p>
                            <p className="text-lg font-bold">{topActor[0]}</p>
                            <p className="text-sm mt-1">{topActor[1]} actions</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-lg"><Users /></div>
                    </div>
                    <div className="mt-3 h-14">
                        <ResponsiveContainer width="100%" height="100%"><AreaChart data={sparkline}><Area dataKey="value" stroke="#fff" fill="#ffffff30" /></AreaChart></ResponsiveContainer>
                    </div>
                </div>
            </section>

            {/* Analytics charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">


                {/* Actions Breakdown Chart */}
                <div className="bg-white p-5 border rounded-xl shadow">
                    <h3 className="text-lg font-semibold">Actions Breakdown</h3>

                    <div className="flex items-center justify-center h-82">
                        <div className="w-full h-full overflow-hidden">
                            <HighchartsReact
                                highcharts={Highcharts}
                                options={actionsBreakdown3DOptions}
                            />
                        </div>
                    </div>
                </div>

                {/* Activity Chart */}
                <div className="bg-white p-5 border rounded-xl shadow">
                    <h3 className="text-lg font-semibold mb-3">Activity (last 12 days)</h3>

                    <div className="h-72">
                        <HighchartsReact
                            highcharts={Highcharts}
                            options={activityLineOptions}
                        />
                    </div>
                </div>

            </div>

            {/* Filters top (compact) */}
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

            {/* Timeline view */}
            {showTimeline ? (
                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Activity Timeline</h3>
                    <div className="space-y-3">
                        {sorted.slice(0, 50).map((item) => (
                            <div key={item.id} className="flex gap-4 items-start p-3 bg-white border rounded shadow-sm">
                                <div className="pt-1">
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
                                        {React.createElement(actionBadgeProps(item.action).icon, { className: "w-5 h-5 text-gray-700" })}
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm font-semibold">{item.actor_email} <span className="text-xs text-gray-500">({item.actor_type})</span></div>
                                            <div className="text-sm text-gray-700">{item.description}</div>
                                        </div>
                                        <div className="text-xs text-gray-500">{new Date(item.created_at).toLocaleString()}</div>
                                    </div>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className={`text-xs px-2 py-1 rounded ${actionBadgeProps(item.action).color}`}>{actionBadgeProps(item.action).text}</span>
                                        <button onClick={() => openModal(item)} className="text-xs px-2 py-1 border rounded">View</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            {/* Table */}
            <div className="bg-white border rounded-xl shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-sm text-gray-700">
                        <tr>
                            <th className="px-4 py-3">Actor</th>
                            <th className="px-4 py-3">Actor Type</th>
                            <th className="px-4 py-3">Action</th>
                            <th className="px-4 py-3">Record</th>
                            <th className="px-4 py-3">Description</th>
                            <th className="px-4 py-3">Timestamp</th>
                            <th className="px-4 py-3 text-center">View</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} className="text-center py-6">Loading...</td></tr>
                        ) : paginated.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-6 text-gray-500">No logs found.</td></tr>
                        ) : paginated.map((log) => (
                            <tr key={log.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3">{log.actor_email}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{log.actor_type || "N/A"}</td>
                                <td className="px-4 py-3">{log.action.replace(/_/g, " ")}</td>
                                <td className="px-4 py-3">{log.record_type} #{log.record_id}</td>
                                <td className="px-4 py-3 text-sm">{log.description}</td>
                                <td className="px-4 py-3 text-sm">{new Date(log.created_at).toLocaleString()}</td>
                                <td className="px-4 py-3 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button onClick={() => openModal(log)} className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200" title="View details"><Eye size={16} /></button>

                                        <button onClick={() => navigate(`/admin/users/${log.actor_id}`)} className="p-2 bg-green-100 text-green-700 rounded hover:bg-green-200" title="View actor">
                                            <Users size={16} />
                                        </button>

                                        <button onClick={() => {
                                            const type = (log.record_type || "").toLowerCase();
                                            if (type === "user") navigate(`/admin/users/${log.record_id}`);
                                            else if (type === "merchant") navigate(`/admin/merchants/${log.record_id}`);
                                            else if (type === "rule") navigate(`/admin/stamp-rules/${log.record_id}`);
                                            else navigate(`/admin/records/${log.record_id}`);
                                        }} className="p-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200" title="Open record"><FileText size={16} /></button>

                                        <button onClick={() => downloadBlob(JSON.stringify(log, null, 2), `log-${log.id}.json`, `application/json`)} className="p-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200" title="Export single log"><Download size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Pagination */}
            <div className="my-4 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                    Showing <strong>{Math.min((page - 1) * pageSize + 1, total)}</strong>–<strong>{Math.min(page * pageSize, total)}</strong> of <strong>{total}</strong>
                </span>

                <div className="flex items-center gap-2">
                    <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>

                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button key={i} onClick={() => setPage(i + 1)} className={`px-3 py-1 rounded ${page === i + 1 ? "bg-blue-600 text-white" : "border"}`}>{i + 1}</button>
                    ))}

                    <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                </div>
            </div>

            {/* Advanced Filter Drawer */}
            {/* {filterOpen && (
                <div className="fixed inset-0 z-50 flex">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
                    <div className="ml-auto bg-white w-full sm:w-96 h-full p-6 z-10 flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-semibold">Advanced Filters</h2>
                            <button onClick={() => setFilterOpen(false)} className="p-2 rounded hover:bg-gray-100"><X /></button>
                        </div>

                        <div className="space-y-4 overflow-y-auto flex-1">
                            <div>
                                <label className="text-xs text-gray-600">Date range</label>
                                <div className="flex gap-2 mt-2">
                                    <input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setPage(1); }} className="w-1/2 px-2 py-2 border rounded" />
                                    <input type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setPage(1); }} className="w-1/2 px-2 py-2 border rounded" />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs text-gray-600">Actors</label>
                                <div className="mt-2 max-h-40 overflow-auto border rounded p-2 bg-gray-50">
                                    {allActors.map(a => (
                                        <label key={a} className="flex items-center gap-2 py-1 cursor-pointer">
                                            <input type="checkbox" checked={selectedActors.includes(a)} onChange={() => toggleSelect(a, setSelectedActors, selectedActors)} />
                                            <span className="text-sm">{a}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedActors.map(a => (
                                        <span key={a} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded flex items-center gap-2">
                                            {a} <button onClick={() => toggleSelect(a, setSelectedActors, selectedActors)} className="text-blue-800">×</button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs text-gray-600">Actions</label>
                                <div className="mt-2 max-h-40 overflow-auto border rounded p-2 bg-gray-50">
                                    {allActions.map(a => (
                                        <label key={a} className="flex items-center gap-2 py-1 cursor-pointer">
                                            <input type="checkbox" checked={selectedActions.includes(a)} onChange={() => toggleSelect(a, setSelectedActions, selectedActions)} />
                                            <span className="text-sm">{a.replace(/_/g, " ")}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedActions.map(a => (
                                        <span key={a} className="bg-violet-100 text-violet-700 text-xs px-2 py-1 rounded flex items-center gap-2">
                                            {a.replace(/_/g, " ")} <button onClick={() => toggleSelect(a, setSelectedActions, selectedActions)} className="text-violet-800">×</button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs text-gray-600">Record Types</label>
                                <div className="mt-2 max-h-40 overflow-auto border rounded p-2 bg-gray-50">
                                    {allRecordTypes.map(t => (
                                        <label key={t} className="flex items-center gap-2 py-1 cursor-pointer">
                                            <input type="checkbox" checked={selectedRecordTypes.includes(t)} onChange={() => toggleSelect(t, setSelectedRecordTypes, selectedRecordTypes)} />
                                            <span className="text-sm">{t}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedRecordTypes.map(t => (
                                        <span key={t} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded flex items-center gap-2">
                                            {t} <button onClick={() => toggleSelect(t, setSelectedRecordTypes, selectedRecordTypes)} className="text-green-800">×</button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <button onClick={() => {
                                setSearch(""); setStartDate(""); setEndDate("");
                                setSelectedActors([]); setSelectedActions([]); setSelectedRecordTypes([]);
                                setPage(1);
                            }} className="text-red-600 font-medium">Reset All</button>

                            <div className="flex gap-2">
                                <button onClick={() => { setFilterOpen(false); }} className="px-4 py-2 border rounded">Cancel</button>
                                <button onClick={() => { setFilterOpen(false); setPage(1); }} className="px-4 py-2 bg-blue-600 text-white rounded">Apply</button>
                            </div>
                        </div>
                    </div>
                </div>
            )} */}

            {/* Modal */}
            {modalLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
                    <div className="relative bg-white rounded-xl shadow-lg max-w-3xl w-full p-6 z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Log Details</h3>
                            <div className="flex items-center gap-2">
                                <button onClick={() => copyLog(modalLog)} className="p-2 rounded bg-gray-100 hover:bg-gray-200"><Copy /></button>
                                <button onClick={closeModal} className="p-2 rounded bg-gray-100 hover:bg-gray-200"><X /></button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div><strong>Actor:</strong> {modalLog.actor_email}</div>
                            <div><strong>Actor Type:</strong> {modalLog.actor_type}</div>
                            <div><strong>Action:</strong> {modalLog.action}</div>
                            <div><strong>Record:</strong> {modalLog.record_type} #{modalLog.record_id}</div>
                            <div className="md:col-span-2"><strong>Description:</strong> {modalLog.description}</div>
                            <div><strong>Timestamp:</strong> {new Date(modalLog.created_at).toLocaleString()}</div>
                            <div className="md:col-span-2">
                                <strong>Meta:</strong>
                                <pre className="bg-gray-50 p-3 mt-2 rounded text-xs max-h-48 overflow-auto">{JSON.stringify(modalLog.meta, null, 2)}</pre>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <button onClick={() => downloadBlob(JSON.stringify(modalLog, null, 2), `log-${modalLog.id}.json`, `application/json`)} className="px-4 py-2 bg-gray-100 rounded">Export JSON</button>
                            <button onClick={() => copyLog(modalLog)} className="px-4 py-2 bg-blue-600 text-white rounded">Copy JSON</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    ); // end return
} // end component
