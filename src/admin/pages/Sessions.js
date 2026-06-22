// src/admin/pages/Sessions.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
    Monitor,
    Search,
    RefreshCcw,
    Eye,
    X,
    Download,
    LogOut,
    Cpu,
    Globe,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import highcharts3d from "highcharts/highcharts-3d";
import highchartsMore from "highcharts/highcharts-more";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import adminSessionService from "../../services/adminSessionService";

/*
  Sessions.jsx
  - Sessions module with Highcharts analytics (Option C: Full width + 2 half-width)
  - TailwindCSS styling consistent with your project
  - Dummy data generator + API toggle (USE_API) so it runs offline and is API-ready
*/

// ========== CONFIG ==========
const USE_API = false;
const API_URL = "/api/v1/sessions";

// ========== Highcharts modules init (robust) ==========
const initHighchartsModules = (HighchartsInstance) => {
    const modules = [highcharts3d, highchartsMore];
    modules.forEach((mod) => {
        try {
            if (typeof mod === "function") mod(HighchartsInstance);
            else if (mod && typeof mod.default === "function") mod.default(HighchartsInstance);
            else {
                const first = Object.values(mod)[0];
                if (typeof first === "function") first(HighchartsInstance);
            }
        } catch (err) {
            // non-fatal
            // console.warn("Highcharts init failed:", err);
        }
    });
};
initHighchartsModules(Highcharts);

// ========== Dummy data generator ==========
function generateDummySessions(count = 40) {
    const browsers = ["Chrome", "Firefox", "Edge", "Safari", "Mobile Safari"];
    const devices = ["Windows", "macOS", "Linux", "Android", "iOS"];
    const locations = ["New York, USA", "Bengaluru, IN", "London, UK", "Berlin, DE", "Sydney, AU"];

    return Array.from({ length: count }).map((_, i) => {
        const created = new Date();
        created.setMinutes(created.getMinutes() - i * 12);
        const lastActive = new Date(created.getTime() + (Math.random() * 60 * 60 * 1000));
        return {
            id: 1000 + i,
            user_id: 200 + (i % 8),
            user_email: `user${(i % 8) + 1}@example.com`,
            ip: `192.168.${i % 255}.${(i * 7) % 255}`,
            browser: browsers[i % browsers.length],
            device: devices[i % devices.length],
            platform: Math.random() > 0.7 ? "Mobile" : "Desktop",
            location: locations[i % locations.length],
            created_at: created.toISOString(),
            last_active_at: lastActive.toISOString(),
            active: i % 3 !== 0,
            persistent: Math.random() > 0.8,
            user_agent: `UA-${i}-SAMPLE`,
        };
    });
}

// ========== utilities ==========
function downloadBlob(content, filename, type = "text/plain") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export default function Sessions() {
    const navigate = useNavigate();
    const didFetchRef = useRef(false);

    const [summary, setSummary] = useState(null);
    const [activityData, setActivityData] = useState([]);
    const [platformData, setPlatformData] = useState([]);
    const [devicesData, setDevicesData] = useState([]);

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // UI state
    const [search, setSearch] = useState("");
    const [platformFilter, setPlatformFilter] = useState("");
    const [activeOnly, setActiveOnly] = useState(false);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [modalSession, setModalSession] = useState(null);

    // sorting
    const [sortBy, setSortBy] = useState({ field: "last_active_at", dir: "desc" });

    const getCurrentUserId = () => {
        try {
            const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
            return user?.id || null;
        } catch {
            return null;
        }
    };

    const fetchSessionsData = async () => {
        try {
            const userId = getCurrentUserId();
            if (!userId) {
                console.warn("⚠️ [Sessions] No current user found in localStorage");
                return;
            }

            console.log("👤 [Sessions] Fetching sessions data for user:", userId);
            setLoading(true);

            console.log("📡 [Sessions] Calling session-related APIs...");

            const [
                summaryRes,
                activityRes,
                platformRes,
                devicesRes,
                sessionsRes
            ] = await Promise.all([
                adminSessionService.getSessionSummary({ user_id: userId }),
                adminSessionService.getSessionActivity({ user_id: userId }),
                adminSessionService.getPlatformDistribution({ user_id: userId }),
                adminSessionService.getDeviceDistribution({ user_id: userId }),
                adminSessionService.getAllSessions({ user_id: userId }),
            ]);

            console.log("✅ [Sessions] Summary response:", summaryRes);
            console.log("✅ [Sessions] Activity response:", activityRes);
            console.log("✅ [Sessions] Platform distribution response:", platformRes);
            console.log("✅ [Sessions] Device distribution response:", devicesRes);
            console.log("✅ [Sessions] Raw sessions response:", sessionsRes);

            const rawSessions = sessionsRes || [];
            console.log("📦 [Sessions] Raw sessions count:", rawSessions.length);

            const normalizedSessions = rawSessions.map((s, index) => ({
                ...s,
                _rowKey:
                    s.id ??
                    s.session_id ??
                    `${s.user_id}-${s.ip}-${s.created_at}-${index}`,
            }));

            console.log("🧩 [Sessions] Normalized sessions:", normalizedSessions);

            setSessions(normalizedSessions);
            console.log("🧾 [Sessions] Sessions state updated");

            setPlatformData(platformRes || []);
            console.log("📊 [Sessions] Platform data state updated");

            setDevicesData(devicesRes || []);
            console.log("💻 [Sessions] Devices data state updated");

            setActivityData(activityRes || {});
            console.log("✅ [Sessions] Activity response:", activityRes);

            console.log("🎉 [Sessions] Sessions module loaded successfully");
        } catch (err) {
            console.error("❌ [Sessions] Failed to fetch sessions module", err);
        } finally {
            setLoading(false);
            console.log("⏹️ [Sessions] Loading state set to false");
        }
    };


    useEffect(() => {
        if (didFetchRef.current) return;

        didFetchRef.current = true;
        fetchSessionsData();
    }, []);

    const exportCSV = async () => {
        try {
            const userId = getCurrentUserId();
            if (!userId) return;

            console.log("📥 Exporting sessions CSV for user:", userId);

            const res = await adminSessionService.exportSessions(userId, "csv");
            downloadBlob(res.data, "sessions_export.csv", "text/csv");
        } catch (err) {
            console.error("❌ Sessions export failed", err);
        }
    };



    // useEffect(() => {
    //     let mounted = true;
    //     async function load() {
    //         setLoading(true);
    //         try {
    //             if (USE_API) {
    //                 const res = await fetch(API_URL);
    //                 const data = await res.json();
    //                 const items = Array.isArray(data.sessions) ? data.sessions : Array.isArray(data) ? data : [];
    //                 if (mounted) setSessions(items);
    //             } else {
    //                 const fake = generateDummySessions(48);
    //                 if (mounted) setSessions(fake);
    //             }
    //         } catch (err) {
    //             console.error("Failed to load sessions", err);
    //             if (mounted) setSessions([]);
    //         } finally {
    //             if (mounted) setLoading(false);
    //         }
    //     }
    //     load();
    //     return () => {
    //         mounted = false;
    //     };
    // }, []);

    const allPlatforms = useMemo(() => {
        return Array.from(new Set(sessions.map((s) => s.platform))).sort();
    }, [sessions]);

    const filtered = useMemo(() => {
        const s = (search || "").trim().toLowerCase();
        return sessions
            .filter((sess) => {
                if (!sess) return false;
                if (platformFilter && sess.platform !== platformFilter) return false;
                if (activeOnly && !sess.active) return false;
                if (!s) return true;
                return (
                    (sess.user_email || "").toLowerCase().includes(s) ||
                    (sess.ip || "").toLowerCase().includes(s) ||
                    (sess.browser || "").toLowerCase().includes(s) ||
                    (sess.device || "").toLowerCase().includes(s) ||
                    (sess.location || "").toLowerCase().includes(s)
                );
            })
            .sort((a, b) => {
                const { field, dir } = sortBy;
                let va = a[field] || "";
                let vb = b[field] || "";
                if (field.includes("at")) {
                    va = new Date(va).getTime();
                    vb = new Date(vb).getTime();
                }
                if (va < vb) return dir === "asc" ? -1 : 1;
                if (va > vb) return dir === "asc" ? 1 : -1;
                return 0;
            });
    }, [sessions, search, platformFilter, activeOnly, sortBy]);

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages]);

    const paginated = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    const refresh = async () => {
        setRefreshing(true);
        if (USE_API) {
            try {
                setLoading(true);
                const res = await fetch(API_URL);
                const data = await res.json();
                const items = Array.isArray(data.sessions) ? data.sessions : Array.isArray(data) ? data : [];
                setSessions(items);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        } else {
            // small shuffle simulation
            setSessions((prev) => prev.slice().reverse());
        }
        setTimeout(() => setRefreshing(false), 600);
    };

    const terminateSession = (id) => {
        // local simulation: mark inactive
        setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, active: false } : s)));
        if (modalSession && modalSession.id === id) setModalSession({ ...modalSession, active: false });
    };

    // const exportCSV = () => {
    //     if (!filtered || filtered.length === 0) return alert("No sessions to export");
    //     const headers = ["id", "user_email", "ip", "browser", "device", "platform", "location", "created_at", "last_active_at", "active"];
    //     const rows = filtered.map((r) => headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(","));
    //     const csv = [headers.join(","), ...rows].join("\n");
    //     downloadBlob(csv, "sessions_export.csv", "text/csv");
    // };


    const exportJSON = () => {
        downloadBlob(JSON.stringify(filtered, null, 2), "sessions_export.json", "application/json");
    };

    // ---------------------------
    // Highcharts options (inside component so they can use `sessions`)
    // ---------------------------

    const activityChartData = useMemo(() => {
        const days = Array.from({ length: 12 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (11 - i));

            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, "0");
            const dd = String(d.getDate()).padStart(2, "0");

            return `${yyyy}-${mm}-${dd}`; // LOCAL YYYY-MM-DD
        });

        const categories = days.map((d) =>
            new Date(d + "T00:00:00").toLocaleDateString("en", {
                day: "2-digit",
                month: "short",
            })
        );

        const seriesData = days.map((d) => {
            const value = activityData?.[d] ?? 0;
            return Number(value);
        });

        console.log("📊 [Sessions] Activity chart mapping:", {
            days,
            activityData,
            seriesData,
        });

        return { categories, seriesData };
    }, [activityData]);


    // Full-width activity over last 12 days (spline)
    const activityOverTimeOptions = {
        chart: {
            type: "spline",
            backgroundColor: "transparent",
            height: "35%",
        },
        title: { text: null },
        xAxis: {
            categories: activityChartData.categories,
            labels: { style: { color: "#7b8aa5" } },
            tickColor: "#eee",
        },
        yAxis: {
            title: { text: null },
            gridLineColor: "#f1f5f9",
            allowDecimals: false,
        },
        series: [
            {
                name: "Sessions",
                data: activityChartData.seriesData,
                color: "#6b46c1",
                marker: { enabled: false },
                lineWidth: 3,
            },
        ],
        credits: { enabled: false },
        legend: { enabled: false },
    };

    const sessionsSparkline = Array.from({ length: 10 }).map((_, i) => ({
        value: Math.floor(Math.random() * 10) + (sessions.length % 5),
    }));

    const devicesSparkline = Array.from({ length: 10 }).map((_, i) => ({
        value: Math.floor(Math.random() * 8) + 2,
    }));

    const locationsSparkline = Array.from({ length: 10 }).map((_, i) => ({
        value: Math.floor(Math.random() * 6) + 1,
    }));


    // Platform distribution (donut)
    const platformDonutOptions = useMemo(() => {
        const map = {};
        sessions.forEach((s) => { map[s.platform] = (map[s.platform] || 0) + 2; });
        const data = Object.entries(map).map(([k, v]) => ({ name: k, y: v }));
        return {
            chart: { type: "pie", options3d: { enabled: true, alpha: 35 }, spacingTop: 4 },
            title: { text: null },
            plotOptions: { pie: { innerSize: 120, depth: 60, dataLabels: { enabled: false } } },
            series: [{ name: "Platforms", data, colors: ["#6C4AE5", "#0B61FF", "#10B981", "#F59E0B"] }],
            credits: { enabled: false },
            legend: { enabled: true, align: "right", verticalAlign: "middle", layout: "vertical" },
        };
    }, [sessions]);

    // Devices breakdown (column)
    const devicesBarOptions = useMemo(() => {
        const map = {};
        sessions.forEach((s) => { map[s.device] = (map[s.device] || 0) + 1; });
        const categories = Object.keys(map);
        const data = categories.map((c) => map[c]);
        return {
            chart: { type: "column", backgroundColor: "transparent", spacingTop: 6 },
            title: { text: null },
            xAxis: { categories, labels: { style: { color: "#6b7280" } } },
            yAxis: { title: { text: null }, allowDecimals: false },
            series: [{ name: "Devices", data, colorByPoint: true }],
            credits: { enabled: false },
        };
    }, [sessions]);

    return (
      <div className="w-full overflow-x-hidden">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <Monitor className="text-indigo-600" /> Sessions
                </h1>

                <div className="flex items-center gap-2">
                    <button
                        onClick={refresh}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md"
                        title="Refresh sessions"
                    >
                        <RefreshCcw className={refreshing ? "animate-spin" : ""} /> Refresh
                    </button>

                    <div className="flex items-center gap-2">
                        <button onClick={exportCSV} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
                            <Download /> CSV
                        </button>
                        <button onClick={exportJSON} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
                            <Download /> JSON
                        </button>
                    </div>
                </div>
            </div>

            {/* Top summary cards */}
            {/* Top cards */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                {/* Active Sessions */}
                <div className="bg-gradient-to-br from-[#6C4AE5] to-[#9D7BFF] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Active Sessions</p>
                            <p className="text-3xl font-bold text-white">
                                {sessions.filter((s) => s.active).length}
                            </p>
                        </div>

                        <div className="p-3 bg-white/20 rounded-xl">
                            <Monitor className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        {Math.round((sessions.filter((s) => s.active).length / sessions.length) * 100) || 0}% active now
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sessionsSparkline}>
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

                {/* Devices */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Unique Devices</p>
                            <p className="text-3xl font-bold text-white">
                                {Array.from(new Set(sessions.map((s) => s.device))).length}
                            </p>
                        </div>

                        <div className="p-3 bg-white/20 rounded-xl">
                            <Cpu className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        Device diversity tracked across sessions
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={devicesSparkline}>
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

                {/* Locations */}
                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Unique Locations</p>
                            <p className="text-3xl font-bold text-white">
                                {Array.from(new Set(sessions.map((s) => s.location))).length}
                            </p>
                        </div>

                        <div className="p-3 bg-white/20 rounded-xl">
                            <Globe className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        Geo-distribution based on IP detection
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={locationsSparkline}>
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


            {/* ---------------------- */}
            {/* Analytics Section      */}
            {/* ---------------------- */}
            <div className="grid grid-cols-1 gap-6 mb-8">

                {/* Full-width Activity Chart */}
                <div className="bg-white p-5 rounded-xl shadow border">
                    <h3 className="text-lg font-semibold mb-3">Activity Over Time</h3>
                    <div className="h-92 w-full">
                        <HighchartsReact highcharts={Highcharts} options={activityOverTimeOptions} />
                    </div>
                </div>

                {/* 2 Half-width Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Platform Donut */}
                    <div className="bg-white p-5 rounded-xl shadow border">
                        <h3 className="text-lg font-semibold mb-3">Platform Distribution</h3>
                        <div className="h-94 w-full">
                            <HighchartsReact highcharts={Highcharts} options={platformDonutOptions} />
                        </div>
                    </div>

                    {/* Devices Bar */}
                    <div className="bg-white p-5 rounded-xl shadow border">
                        <h3 className="text-lg font-semibold mb-3">Devices Breakdown</h3>
                        <div className="h-72 w-full">
                            <HighchartsReact highcharts={Highcharts} options={devicesBarOptions} />
                        </div>
                    </div>

                </div>
            </div>


            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow mb-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div className="lg:col-span-2 relative">
                        <Search className="absolute left-3 top-3 text-gray-400" />
                        <input
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search by user, ip, device, location..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200"
                        />
                    </div>

                    <select value={platformFilter} onChange={(e) => { setPlatformFilter(e.target.value); setPage(1); }} className="px-3 py-2 rounded-lg border border-gray-200">
                        <option value="">All Platforms</option>
                        {allPlatforms.map((p) => (
                            <option key={p} value={p}>
                                {p}
                            </option>
                        ))}

                    </select>

                    <div className="flex items-center gap-2">
                        <input id="activeOnly" checked={activeOnly} onChange={(e) => { setActiveOnly(e.target.checked); setPage(1); }} type="checkbox" className="mr-2" />
                        <label htmlFor="activeOnly" className="text-sm">Active only</label>
                    </div>
                </div>
            </div>

            {/* Sessions table */}
          <div className="bg-white border rounded-xl shadow overflow-x-auto">
               <table className="w-full min-w-0 table-fixed text-left">
                    <thead className="bg-gray-50 text-sm text-gray-700">
                        <tr>
                            <th className="px-4 py-3">User</th>
                            <th className="px-4 py-3">IP</th>
                            <th className="px-4 py-3">Device</th>
                            <th className="px-4 py-3">Platform</th>
                            <th className="px-4 py-3">Location</th>
                            <th className="px-4 py-3">Last Active</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={7} className="text-center py-6">Loading...</td></tr>
                        ) : paginated.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-6 text-gray-500">No sessions found.</td></tr>
                        ) : paginated.map((s) => (
                            <tr key={s._rowKey} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3">
                                    <div className="text-sm font-medium">{s.user}</div>
                                    <div className="text-xs text-gray-500">id: {s.user.id}</div>
                                </td>
                                <td className="px-4 py-3 text-sm">{s.ip}</td>
                                <td className="px-4 py-3 text-sm">{s.browser} / {s.device}</td>
                                <td className="px-4 py-3 text-sm">{s.platform}</td>
                               <td className="px-4 py-3 text-sm truncate max-w-[150px]">
  {s.location}
</td>
                                <td className="px-4 py-3 text-sm">{new Date(s.last_active_at).toLocaleString()}</td>
                                <td className="px-4 py-3 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button onClick={() => setModalSession(s)} className="p-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200" title="View details"><Eye size={16} /></button>
                                        <button onClick={() => terminateSession(s.id)} className={`p-2 ${s.active ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-gray-100 text-gray-600'} rounded`} title="Terminate session"><LogOut size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="my-4 flex justify-between items-center">
                <span className="text-sm text-gray-600">Showing <strong>{Math.min((page - 1) * pageSize + 1, total)}</strong>–<strong>{Math.min(page * pageSize, total)}</strong> of <strong>{total}</strong></span>

                <div className="flex items-center gap-1 overflow-x-auto max-w-[400px]">
                    <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>

                   {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                            key={`page-${i}`}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 rounded ${page === i + 1 ? "bg-blue-600 text-white" : "border"}`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                </div>
            </div>

            {/* Modal */}
            {modalSession && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setModalSession(null)} />
                    <div className="relative bg-white rounded-xl shadow-lg max-w-2xl w-full p-6 z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Session details</h3>
                            <div className="flex items-center gap-2">
                                <button onClick={() => downloadBlob(JSON.stringify(modalSession, null, 2), `session-${modalSession.id}.json`, 'application/json')} className="p-2 rounded bg-gray-100 hover:bg-gray-200"><Download /></button>
                                <button onClick={() => setModalSession(null)} className="p-2 rounded bg-gray-100 hover:bg-gray-200"><X /></button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div><strong>User:</strong> {modalSession.user_email} (id: {modalSession.user_id})</div>
                            <div><strong>IP:</strong> {modalSession.ip}</div>
                            <div><strong>Browser:</strong> {modalSession.browser}</div>
                            <div><strong>Device:</strong> {modalSession.device}</div>
                            <div><strong>Platform:</strong> {modalSession.platform}</div>
                            <div><strong>Location:</strong> {modalSession.location}</div>
                            <div><strong>Created:</strong> {new Date(modalSession.created_at).toLocaleString()}</div>
                            <div><strong>Last active:</strong> {new Date(modalSession.last_active_at).toLocaleString()}</div>
                            <div className="md:col-span-2"><strong>User Agent:</strong> 
                          <pre className="bg-gray-50 p-2 rounded text-xs overflow-auto break-all">
  {modalSession.user_agent}
</pre>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <button onClick={() => { terminateSession(modalSession.id); }} className="px-4 py-2 bg-red-600 text-white rounded">Terminate</button>
                            <button onClick={() => { navigator.clipboard?.writeText(JSON.stringify(modalSession, null, 2)); alert('Copied session JSON'); }} className="px-4 py-2 bg-gray-100 rounded">Copy</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
