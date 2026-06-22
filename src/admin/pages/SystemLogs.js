import React, { useEffect, useMemo, useState } from "react";
import {
    Bug,
    AlertTriangle,
    Info,
    ShieldAlert,
    Download,
    FileSpreadsheet,
    Eye,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import "highcharts/highcharts-more";
import systemLogsService from "../../services/systemLogsService";

import jsPDF from "jspdf";

/* ======================================================
   ROLE CONFIG
====================================================== */
const CURRENT_ROLE = "ADMIN";

const ROLE_VISIBILITY = {
    ADMIN: { canExport: true, showSecurity: true },
    ENGINEER: { canExport: true, showSecurity: false },
    VIEWER: { canExport: false, showSecurity: false },
};

/* ======================================================
   TOP SUMMARY CARD
====================================================== */
const TopCard = ({ title, value, icon, gradient, spark }) => (
    <div className={`bg-gradient-to-br p-5 rounded-xl text-white shadow-sm ${gradient}`}>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm text-white/90">{title}</p>
                <p className="text-3xl font-bold mt-1">{value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
        </div>

        {spark?.length > 0 && (
            <div className="mt-4 h-[60px]">
                <HighchartsReact
                    highcharts={Highcharts}
                    options={{
                        chart: { type: "areaspline", height: 60, backgroundColor: "transparent" },
                        title: { text: null },
                        xAxis: { visible: false },
                        yAxis: { visible: false },
                        legend: { enabled: false },
                        credits: { enabled: false },
                        exporting: { enabled: false },
                        tooltip: { enabled: false },
                        series: [{ data: spark, color: "#ffffff", fillOpacity: 0.3 }],
                    }}
                />
            </div>
        )}
    </div>
);

/* ======================================================
   MAIN PAGE
====================================================== */
export default function SystemLogs() {
    const [data, setData] = useState(EMPTY_LOGS);

    // filters
    const [search, setSearch] = useState("");
    const [levelFilter, setLevelFilter] = useState([]);
    const [sourceFilter, setSourceFilter] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [selectedLog, setSelectedLog] = useState(null);

    const role = ROLE_VISIBILITY[CURRENT_ROLE];

    useEffect(() => {
        let mounted = true;

        async function loadSystemLogs() {
            try {
                console.log("📡 SystemLogs | Loading all APIs...");

                const [
                    summaryRes,
                    trendRes,
                    topSourcesRes,
                    securityStatsRes,
                    logsRes,
                ] = await Promise.all([
                    systemLogsService.getSummary(),
                    systemLogsService.getSeverityTrend(),
                    systemLogsService.getTopSources(),
                    systemLogsService.getSecurityStats(),
                    systemLogsService.getLogs(),
                ]);

                /* -------- Severity Trend Transform -------- */
                const labels = [];
                const errors = [];
                const warnings = [];
                const info = [];

                Object.entries(trendRes || {}).forEach(([key, count]) => {
                    const [date, level] = key.split(",").map(s => s.trim());
                    labels.push(date);

                    if (level === "error") errors.push(count);
                    if (level === "warn") warnings.push(count);
                    if (level === "info") info.push(count);
                });

                setData({
                    summary: {
                        errors: summaryRes.errors || 0,
                        warnings: summaryRes.warnings || 0,
                        info: summaryRes.info || 0,
                        security: securityStatsRes.security || 0,
                    },
                    trends: { labels, errors, warnings, info },
                    logs: (logsRes || []).map(log => ({
                        id: log.id,
                        level: (log.level || "").toUpperCase(),
                        source: log.source,
                        traceId: log.trace || log.trace_id || "-",
                        message: log.message,
                        count: log.count || 1,
                        timestamp: log.occurred_at || log.timestamp || "",
                    })),

                });

                console.log("✅ SystemLogs | All APIs mapped successfully");
            } catch (err) {
                console.error("❌ SystemLogs | API load failed", err);
                setData(EMPTY_LOGS);
            }
        }

        loadSystemLogs();
        return () => {
            mounted = false;
        };
    }, []);

    /* ======================================================
       FILTER ENGINE
    ====================================================== */
    const filteredLogs = useMemo(() => {
        const q = search.toLowerCase();
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;
        if (end) end.setHours(23, 59, 59, 999);

        return data.logs.filter((l) => {
            if (
                q &&
                ![l.message, l.source, l.traceId].some((v) =>
                    v?.toLowerCase().includes(q)
                )
            )
                return false;

            const ts = new Date(l.timestamp);
            if (start && ts < start) return false;
            if (end && ts > end) return false;

            if (levelFilter.length && !levelFilter.includes(l.level)) return false;
            if (sourceFilter && l.source !== sourceFilter) return false;

            return true;
        });
    }, [data.logs, search, levelFilter, sourceFilter, startDate, endDate]);

    /* ======================================================
       ANALYTICS DATA
    ====================================================== */
    const logsOverTime = useMemo(() => {
        const map = {};
        data.logs.forEach((l) => {
            if (!l.timestamp) return;
            const d = l.timestamp.slice(0, 10);
            map[d] = (map[d] || 0) + 1;
        });
        return Object.entries(map).map(([d, c]) => [d, c]);
    }, [data.logs]);


    const sourceCounts = useMemo(() => {
        const map = {};
        data.logs.forEach((l) => (map[l.source] = (map[l.source] || 0) + 1));
        return Object.entries(map);
    }, [data.logs]);

    const securitySplit = [
        ["Security", data.summary.security],
        ["Non-Security", data.summary.errors + data.summary.warnings + data.summary.info],
    ];

    /* ======================================================
       CHARTS
    ====================================================== */
    const severityChart = {
        chart: { type: "column", height: 380 },
        title: { text: "Severity Trend" },
        xAxis: { categories: data.trends.labels },
        series: [
            { name: "Errors", data: data.trends.errors, color: "#ef4444" },
            { name: "Warnings", data: data.trends.warnings, color: "#f59e0b" },
            { name: "Info", data: data.trends.info, color: "#3b82f6" },
        ],
        credits: { enabled: false },
    };

    // const timeChart = {
    //     chart: { type: "areaspline", height: 280 },
    //     title: { text: "Logs Over Time" },
    //     xAxis: { type: "category" },
    //     series: [{ name: "Logs", data: logsOverTime, color: "#6366f1" }],
    //     credits: { enabled: false },
    // };

    const sourceChart = {
        chart: { type: "bar", height: 340 },
        title: { text: "Top Sources / Services" },
        xAxis: { categories: sourceCounts.map((s) => s[0]) },
        series: [{ name: "Logs", data: sourceCounts.map((s) => s[1]) }],
        credits: { enabled: false },
    };

    const securityChart = {
        chart: { type: "pie", height: 340 },
        title: { text: "Security vs Non-Security" },
        series: [{ data: securitySplit }],
        credits: { enabled: false },
    };

    /* ======================================================
       EXPORT
    ====================================================== */
async function exportCSV() {
    try {
        const res = await systemLogsService.exportCSV();

        // 🔥 handle raw response
        const csvString = res?.raw || "";

        if (!csvString) {
            alert("No data to export");
            return;
        }

        const blob = new Blob([csvString], {
            type: "text/csv;charset=utf-8;",
        });

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "system-logs.csv";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(url);

    } catch (err) {
        console.error("❌ CSV export failed", err);
    }
}

async function exportPDF() {
    try {
        const res = await systemLogsService.exportPDF();

        const pdfString = res?.raw || "";

        if (!pdfString) {
            alert("No PDF data");
            return;
        }

        // 🔥 convert string → Uint8Array
        const byteNumbers = new Array(pdfString.length)
            .fill(0)
            .map((_, i) => pdfString.charCodeAt(i));

        const byteArray = new Uint8Array(byteNumbers);

        const blob = new Blob([byteArray], {
            type: "application/pdf",
        });

        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "system-logs.pdf";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(url);

    } catch (err) {
        console.error("❌ PDF export failed", err);
    }
}


    /* ======================================================
       RENDER
    ====================================================== */
    return (
        <div className="p-6 space-y-10">

            <Header
                onCSV={role.canExport ? exportCSV : null}
                onPDF={role.canExport ? exportPDF : null}
            />

            {/* SUMMARY */}
            <Section title="System Log Overview">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <TopCard title="Errors" value={data.summary.errors} icon={<AlertTriangle />} gradient="from-red-500 to-red-700" spark={data.trends.errors} />
                    <TopCard title="Warnings" value={data.summary.warnings} icon={<Bug />} gradient="from-orange-500 to-orange-700" spark={data.trends.warnings} />
                    <TopCard title="Info Logs" value={data.summary.info} icon={<Info />} gradient="from-blue-500 to-blue-700" spark={data.trends.info} />
                    {role.showSecurity && (
                        <TopCard title="Security Events" value={data.summary.security} icon={<ShieldAlert />} gradient="from-indigo-500 to-indigo-700" />
                    )}
                </div>
            </Section>



            {/* ANALYTICS */}
            <Section title="Log Analytics">

                <HighchartsReact highcharts={Highcharts} options={severityChart} />
                {/* <HighchartsReact highcharts={Highcharts} options={timeChart} /> */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6  mt-8">
                    <HighchartsReact highcharts={Highcharts} options={sourceChart} />
                    <HighchartsReact highcharts={Highcharts} options={securityChart} />
                </div>
            </Section>

            {/* TABLE */}
            <Section>
                <div className="bg-white p-5 rounded-xl shadow border overflow-x-auto">
                    {/* FILTERS */}
                    <Section title="System Logs">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 ">
                            <input placeholder="Search message / source / trace" value={search} onChange={(e) => setSearch(e.target.value)} className="border px-3 py-2 rounded" />
                            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="border px-3 py-2 rounded" />
                            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="border px-3 py-2 rounded" />
                            <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} className="border px-3 py-2 rounded">
                                <option value="">All Sources</option>
                                {[...new Set(data.logs.map((l) => l.source))].map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </Section>
                    <div className="bg-white p-5 rounded-xl shadow border overflow-x-auto">
                        <table className="w-full text-md">
                            <thead className="bg-gray-50 text-lg uppercase text-gray-600">
                                <tr>
                                    <th className="px-4 py-3">Time</th>
                                    <th>Level</th>
                                    <th>Source</th>
                                    <th>Trace</th>
                                    <th>Message</th>
                                    <th>Count</th>
                                    <th className="text-center">View</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredLogs.map((log) => (
                                    <tr key={log.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-3">{log.timestamp}</td>
                                        <td><LogBadge level={log.level} /></td>
                                        <td>{log.source}</td>
                                        <td className="text-xs">{log.traceId}</td>
                                        <td className="truncate max-w-[360px]">{log.message}</td>
                                        <td className="text-center">{log.count}</td>
                                        <td className="text-center">
                                            <button onClick={() => setSelectedLog(log)}>
                                                <Eye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Section>

            {selectedLog && (
                <Drawer title="Log Details" onClose={() => setSelectedLog(null)}>
                    <InfoRow label="Timestamp" value={selectedLog.timestamp} />
                    <InfoRow label="Level" value={selectedLog.level} />
                    <InfoRow label="Source" value={selectedLog.source} />
                    <InfoRow label="Trace ID" value={selectedLog.traceId} />
                    <InfoRow label="Message" value={selectedLog.message} />
                </Drawer>
            )}
        </div>
    );
}

/* ======================================================
   SHARED UI
====================================================== */
const Header = ({ onPDF, onCSV }) => (
    <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex gap-2">
            <Bug className="text-red-600" /> System Logs
        </h2>
        <div className="flex gap-2 items-center">
            <button onClick={onCSV} className="px-6 py-1 bg-gray-100 rounded-md flex gap-1">
                <FileSpreadsheet size={24} /> CSV
            </button>
            <button onClick={onPDF} className="flex gap-2 px-6 py-1 bg-gray-900 text-white rounded-md">
                <Download size={24} /> PDF
            </button>
        </div>
    </div>
);

const Section = ({ title, children }) => (
    <div>
        <h3 className="text-lg font-semibold mb-4 rounded-xl">{title}</h3>
        {children}
    </div>
);

const LogBadge = ({ level }) => {
    const map = {
        ERROR: "bg-red-100 text-red-700",
        WARN: "bg-yellow-100 text-yellow-700",
        INFO: "bg-blue-100 text-blue-700",
        SECURITY: "bg-indigo-100 text-indigo-700",
    };
    return <span className={`px-2 py-1 rounded-full text-xs ${map[level]}`}>{level}</span>;
};

const Drawer = ({ title, children, onClose }) => (
    <div className="fixed inset-0 z-50 flex">
        <div className="flex-1 bg-black/40" onClick={onClose} />
        <div className="w-[520px] bg-white p-6 overflow-auto">
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="mt-4 space-y-3">{children}</div>
        </div>
    </div>
);

const InfoRow = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm">{value}</p>
    </div>
);

/* ======================================================
   DATA
====================================================== */
const EMPTY_LOGS = {
    summary: { errors: 0, warnings: 0, info: 0, security: 0 },
    trends: { labels: [], errors: [], warnings: [], info: [] },
    logs: [],
};

const SYSTEM_LOG_DATA = {
    summary: { errors: 12, warnings: 28, info: 340, security: 4 },
    trends: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        errors: [2, 1, 4, 3, 2],
        warnings: [5, 6, 4, 7, 6],
        info: [60, 70, 65, 75, 70],
    },
    logs: [
        {
            id: 1,
            timestamp: "2025-09-20 10:32:21",
            level: "ERROR",
            source: "Payments API",
            message: "Database timeout while processing transaction TXN-88345",
            traceId: "trace-8842",
        },
        {
            id: 2,
            timestamp: "2025-09-20 10:35:10",
            level: "WARN",
            source: "Auth Service",
            message: "Multiple failed login attempts detected",
            traceId: "trace-8843",
        },
        {
            id: 3,
            timestamp: "2025-09-20 10:40:02",
            level: "SECURITY",
            source: "Firewall",
            message: "IP blocked due to suspicious request rate",
            traceId: "trace-8844",
        },
        {
            id: 4,
            timestamp: "2025-09-20 10:45:45",
            level: "INFO",
            source: "Worker",
            message: "Settlement job completed successfully",
            traceId: "trace-8845",
        },
    ],
};
