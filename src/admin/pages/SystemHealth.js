import React, { useEffect, useMemo, useState } from "react";
import {
    Activity,
    Server,
    Database,
    Cpu,
    HardDrive,
    Clock,
    AlertTriangle,
    Download,
    ShieldAlert,
    ShieldCheck,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

/* ✅ SIDE-EFFECT IMPORTS — DO NOT CALL THEM */
import "highcharts/highcharts-more";
import "highcharts/highcharts-3d";
import "highcharts/modules/solid-gauge";
import systemHealthService from "../../services/systemHealthService";


import { Area, AreaChart, ResponsiveContainer } from "recharts";
import jsPDF from "jspdf";


/* ======================================================
   TOP SUMMARY CARD (ADMIN STANDARD)
====================================================== */
const TopCard = ({ title, value, subtitle, icon, gradient, spark }) => (
    <div className={`bg-gradient-to-br p-5 rounded-xl text-white shadow-sm ${gradient}`}>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm text-white/90">{title}</p>
                <p className="text-3xl font-bold mt-1">{value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
        </div>

        <p className="text-xs text-white/90 mt-2">{subtitle}</p>

        {spark?.length > 0 && (
            <div className="mt-4 h-[60px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={spark.map((v) => ({ v }))}>
                        <Area
                            type="monotone"
                            dataKey="v"
                            stroke="#ffffff"
                            fill="#ffffff30"
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        )}
    </div>
);

/* ======================================================
   MAIN PAGE
====================================================== */
export default function SystemHealth() {
    const [data, setData] = useState(EMPTY_HEALTH);
    const [jobFilter, setJobFilter] = useState("");
    const [activeIncident, setActiveIncident] = useState(null);
    const [healthRecords, setHealthRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        systemHealthService.getSystemHealthList().then(setHealthRecords);
    }, []);


    /* ---------------- LOAD DATA ---------------- */

    const loadSystemHealth = async () => {
        try {
            const [
                summaryRes,
                cpuRes,
                apiLatencyRes,
                dbLatencyRes,
                slaRes,
                jobsRes,
                securityRes,
                incidentsRes,
            ] = await Promise.all([
                systemHealthService.getSystemHealthSummary(),
                systemHealthService.getCpuMetrics(),
                systemHealthService.getApiLatencyMetrics(),
                systemHealthService.getDatabaseLatencyMetrics(),
                systemHealthService.getSlaMetrics(),
                systemHealthService.getBackgroundJobs(),
                systemHealthService.getSecurityEvents(),
                systemHealthService.getIncidents(),
            ]);

            setData({
                uptime: summaryRes.uptime_percentage || 0,
                apiLatency: summaryRes.api_latency_p95 || 0,
                errorRate: summaryRes.error_rate || 0,
                trends: {
                    cpu: cpuRes.map(m => m.used_percentage),
                    uptime: slaRes.map(m => m.uptime_percentage),
                    apiLatency: apiLatencyRes.map(m => m.p95_latency),
                    dbLatency: dbLatencyRes.map(
                        m => (m.read_latency + m.write_latency) / 2
                    ),
                    error: slaRes.map(m => (m.within_sla ? 0.2 : 1.5)),
                },
                infra: {
                    cpu: cpuRes.at(-1)?.used_percentage || 0,
                },
                jobs: jobsRes.map(j => ({
                    id: j.id,
                    name: j.job_name,
                    status: j.status,
                    lastRun: j.last_run_at,
                    duration: `${j.duration_seconds}s`,
                    retries: j.retry_count,
                })),
                security: {
                    failedLogins:
                        securityRes.find(e => e.event_type === "failed_login")?.count || 0,
                    rateLimits:
                        securityRes.find(e => e.event_type === "rate_limit")?.count || 0,
                },
                incidents: incidentsRes.map(i => ({
                    id: i.id,
                    title: i.title,
                    startedAt: i.started_at,
                    resolvedAt: i.ended_at,
                    summary: i.description,
                })),
            });
        } catch (e) {
            setData(EMPTY_HEALTH);
        }
    };


    useEffect(() => {
        loadSystemHealth();
        systemHealthService.getSystemHealthList().then(setHealthRecords);
    }, []);


    /* ---------------- SLA CHECK ---------------- */
    const slaBreached =
        data.uptime < 99.9 ||
        data.apiLatency > 300 ||
        data.errorRate > 1;

    /* ---------------- JOB FILTER ---------------- */
    const filteredJobs = useMemo(() => {
        if (!jobFilter) return data.jobs;
        return data.jobs.filter((j) =>
            j.name.toLowerCase().includes(jobFilter.toLowerCase())
        );
    }, [data.jobs, jobFilter]);

    /* ---------------- PDF EXPORT ---------------- */
    function exportPDF() {
        const pdf = new jsPDF();
        pdf.text("System Health Report", 20, 20);
        pdf.text(`Overall Status: ${slaBreached ? "Degraded" : "Healthy"}`, 20, 40);
        pdf.text(`Uptime: ${data.uptime}%`, 20, 50);
        pdf.text(`API Latency: ${data.apiLatency} ms`, 20, 60);
        pdf.text(`Failed Logins: ${data.security.failedLogins}`, 20, 70);
        pdf.text(`Rate Limit Hits: ${data.security.rateLimits}`, 20, 80);
        pdf.save("system-health-report.pdf");
    }

    /* ======================================================
       CHART CONFIGURATIONS (EXPLICIT & SEPARATE)
    ====================================================== */

    /* ---------- CPU 3D GAUGE ---------- */
    const cpuGauge3D = {
        chart: {
            type: "pie",
            options3d: { enabled: true, alpha: 55 },
            height: 300,
        },
        title: { text: "CPU Utilization" },
        plotOptions: {
            pie: {
                innerSize: "65%",
                depth: 45,
                dataLabels: {
                    enabled: true,
                    format: "{point.name}: {point.y}%",
                },
            },
        },
        series: [
            {
                name: "CPU",
                data: [
                    { name: "Used", y: data.infra.cpu, color: "#6366f1" },
                    { name: "Free", y: 100 - data.infra.cpu, color: "#e5e7eb" },
                ],
            },
        ],
        credits: { enabled: false },
    };

    /* ---------- API LATENCY (P50 / P95) ---------- */
    const apiLatencyChart = {
        chart: { type: "area", height: 300 },
        title: { text: "API Latency (P50 vs P95)" },
        xAxis: { title: { text: "Time" } },
        yAxis: {
            title: { text: "Milliseconds" },
            plotLines: [
                {
                    value: 300,
                    color: "#ef4444",
                    dashStyle: "Dash",
                    width: 2,
                    label: { text: "SLA Threshold" },
                },
            ],
        },
        series: [
            { name: "P50", data: data.trends.apiLatency.map(v => v * 0.75) },
            { name: "P95", data: data.trends.apiLatency },
        ],
        credits: { enabled: false },
    };

    /* ---------- DB LATENCY STACK ---------- */
    const dbLatencyChart = {
        chart: { type: "area", height: 320 },
        title: { text: "Database Latency Breakdown" },
        plotOptions: { area: { stacking: "normal" } },
        series: [
            { name: "Reads", data: data.trends.dbLatency.map(v => v * 0.6) },
            { name: "Writes", data: data.trends.dbLatency.map(v => v * 0.4) },
        ],
        credits: { enabled: false },
    };

    /* ---------- SLA HISTORY ---------- */
    const slaHistoryChart = {
        chart: { type: "line", height: 300 },
        title: { text: "SLA Compliance History (%)" },
        yAxis: {
            min: 98,
            max: 100,
            plotBands: [
                {
                    from: 99.9,
                    to: 100,
                    color: "#dcfce7",
                    label: { text: "Within SLA" },
                },
            ],
        },
        series: [{ name: "Uptime", data: data.trends.uptime }],
        credits: { enabled: false },
    };

    /* ---------- SECURITY TREND ---------- */
    const securityTrendChart = {
        chart: { type: "column", height: 300 },
        title: { text: "Security Events Trend" },
        xAxis: { categories: ["Day 1", "Day 2", "Day 3", "Day 4"] },
        series: [
            { name: "Failed Logins", data: [1, 3, 2, data.security.failedLogins] },
            { name: "Rate Limits", data: [0, 1, 1, data.security.rateLimits] },
        ],
        credits: { enabled: false },
    };

    function addCpuMetric(value) {
        systemHealthService.createCpuMetric({
            used_percentage: value
        }).then(loadSystemHealth);
    }

    const [selectedLatency, setSelectedLatency] = useState(null);

    function loadLatencyDetail(id) {
        systemHealthService.getApiLatencyMetric(id)
            .then(setSelectedLatency);
    }

    function updateSla(id, payload) {
        systemHealthService.updateSlaMetric(id, payload)
            .then(loadSystemHealth);
    }
    function resolveIncident(id) {
        systemHealthService.updateIncident(id, {
            ended_at: new Date()
        }).then(loadSystemHealth);
    }

    const COLOR_MAP = {
        red: "bg-red-50 border-red-200 text-red-800",
        yellow: "bg-yellow-50 border-yellow-200 text-yellow-800",
    };

    /* ======================================================
       RENDER
    ====================================================== */
    return (
        <div className="p-6 space-y-10">

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}
            <Header onExport={exportPDF} />

            {/* ================================================= */}
            {/* EXECUTIVE SUMMARY */}
            {/* ================================================= */}
            <Section
                
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <TopCard
                        title="System Status"
                        value={slaBreached ? "Degraded" : "Healthy"}
                        subtitle="SLA evaluation"
                        icon={<AlertTriangle />}
                        gradient={slaBreached ? "from-red-500 to-red-700" : "from-green-500 to-green-700"}
                        spark={data.trends.cpu}
                    />
                    <TopCard
                        title="Uptime"
                        value={`${data.uptime}%`}
                        subtitle="Rolling 30 days"
                        icon={<Server />}
                        gradient="from-indigo-500 to-indigo-700"
                        spark={data.trends.uptime}
                    />
                    <TopCard
                        title="API Latency"
                        value={`${data.apiLatency} ms`}
                        subtitle="Average P95"
                        icon={<Activity />}
                        gradient="from-blue-500 to-blue-700"
                        spark={data.trends.apiLatency}
                    />
                    <TopCard
                        title="Error Rate"
                        value={`${data.errorRate}%`}
                        subtitle="Request failures"
                        icon={<Database />}
                        gradient="from-orange-500 to-orange-700"
                        spark={data.trends.error}
                    />
                </div>
            </Section>
            <Section title="System Health Records" description="Raw health checks from services">
                <table className="w-full text-sm bg-white rounded-xl border">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-3">Service</th>
                            <th>Status</th>
                            <th>Checked At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {healthRecords.map(h => (
                            <tr key={h.id} className="border-t">
                                <td className="p-3">{h.service_name}</td>
                                <td>{h.status}</td>
                                <td>{h.checked_at}</td>
                                <td>
                                    <button onClick={() =>
                                        systemHealthService.deleteSystemHealth(h.id)
                                            .then(() => setHealthRecords(r => r.filter(x => x.id !== h.id)))
                                    }>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Section>

            {/* ================================================= */}
            {/* PERFORMANCE */}
            {/* ================================================= */}
            <Section
                title="Performance & Capacity"
                description="Infrastructure utilization and latency characteristics under load."
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={cpuGauge3D} />
                    </ChartCard>
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={apiLatencyChart} />
                    </ChartCard>
                </div>

                <div className="mt-6">
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={dbLatencyChart} />
                    </ChartCard>
                </div>
            </Section>

            <button onClick={() =>
                systemHealthService.createDatabaseLatencyMetric({
                    read_latency: 80,
                    write_latency: 90
                }).then(loadSystemHealth)
            }>
                Add DB Metric
            </button>

            {/* ================================================= */}
            {/* SLA */}
            {/* ================================================= */}
            <Section
                title="SLA & Reliability"
                description="Historical uptime compliance against contractual SLA thresholds."
            >
                <ChartCard>
                    <HighchartsReact highcharts={Highcharts} options={slaHistoryChart} />
                </ChartCard>
            </Section>
            <button onClick={() => addCpuMetric(55)}>
                Inject CPU Metric
            </button>


            {/* ================================================= */}
            {/* BACKGROUND JOBS */}
            {/* ================================================= */}

            <Section
                title="Background Jobs"
                description="Asynchronous workers and scheduled processes critical to system operations."
            >
                <div className="flex flex-row">
                    <button onClick={() =>
                        systemHealthService.updateBackgroundJob(job.id, { status: "Paused" })
                    }>
                        Pause
                    </button>
                    <button onClick={() =>
                        systemHealthService.createSecurityEvent({
                            event_type: "failed_login",
                            count: 1
                        }).then(loadSystemHealth)
                    }>
                        Simulate Failed Login
                    </button>
                </div>
                <div className="bg-white p-5 rounded-xl shadow border">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-semibold">Job Execution Status</h4>
                        <input
                            value={jobFilter}
                            onChange={(e) => setJobFilter(e.target.value)}
                            placeholder="Search jobs..."
                            className="border rounded-md px-3 py-1.5 text-sm"
                        />
                    </div>

                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-600">
                            <tr>
                                <th className="px-4 py-3">Job</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Last Run</th>
                                <th className="px-4 py-3">Duration</th>
                                <th className="px-4 py-3">Retries</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredJobs.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-6 text-center text-gray-500">
                                        No jobs found
                                    </td>
                                </tr>
                            ) : (
                                filteredJobs.map((job, idx) => (
                                    <tr key={idx} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{job.name}</td>

                                        <td className="px-4 py-3">
                                            <JobStatusBadge status={job.status} />
                                        </td>

                                        <td className="px-4 py-3 text-sm text-gray-600">
                                            {job.lastRun}
                                        </td>

                                        <td className="px-4 py-3 text-sm">
                                            {job.duration}
                                        </td>

                                        <td className="px-4 py-3 text-sm">
                                            {job.retries}
                                        </td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    systemHealthService.updateBackgroundJob(job.id, { status: "Paused" })
                                                        .then(loadSystemHealth)
                                                }
                                            >
                                                Pause
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Section>

            {/* ================================================= */}
            {/* SECURITY */}
            {/* ================================================= */}
            <Section
                title="Security Signals"
                description="Authentication failures, abuse detection, and rate limiting activity."
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SecurityMetric
                        title="Failed Logins"
                        value={data.security.failedLogins}
                        icon={<ShieldAlert />}
                        color="red"
                    />
                    <SecurityMetric
                        title="Rate Limit Hits"
                        value={data.security.rateLimits}
                        icon={<ShieldCheck />}
                        color="yellow"
                    />
                </div>

                <div className="mt-6">
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={securityTrendChart} />
                    </ChartCard>
                </div>
            </Section>

            {/* ================================================= */}
            {/* INCIDENTS */}
            {/* ================================================= */}
            <Section
                title="Incident Timeline"
                description="Operational incidents with resolution details and impact summaries."
            >
                <IncidentTimeline incidents={data.incidents} onSelect={setActiveIncident} />
            </Section>

            {activeIncident && (
                <IncidentDrawer
                    incident={activeIncident}
                    onClose={() => setActiveIncident(null)}
                    onResolve={resolveIncident}
                />

            )}
        </div>
    );
}

/* ======================================================
   REUSABLE UI COMPONENTS
====================================================== */
const JobStatusBadge = ({ status }) => {
    const map = {
        Healthy: "bg-green-100 text-green-700",
        Delayed: "bg-yellow-100 text-yellow-700",
        Failed: "bg-red-100 text-red-700",
    };

    return (
        <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-700"
                }`}
        >
            {status}
        </span>
    );
};


const Header = ({ onExport }) => (
    <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-3">
                <Activity className="text-indigo-600" /> System Health
            </h2>
            <p className="text-sm text-gray-500 mt-1">
                Enterprise observability dashboard across infrastructure, services, and security.
            </p>
        </div>
        <button
            onClick={onExport}
            className="px-4 py-2 bg-gray-900 text-white rounded-md flex items-center gap-2"
        >
            <Download size={16} /> Export
        </button>
    </div>
);

const Section = ({ title, description, children }) => (
    <div>
        <div className="mb-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        {children}
    </div>
);

const ChartCard = ({ children }) => (
    <div className="bg-white p-5 rounded-xl shadow border">{children}</div>
);

const SecurityMetric = ({ title, value, icon, color }) => (
    <div className={`bg-${color}-50 border border-${color}-200 rounded-xl p-5`}>
        <div className="flex items-center gap-2 text-sm font-medium">
            {icon}
            {title}
        </div>
        <div className={`text-3xl font-bold mt-2 text-${color}-800`}>{value}</div>
    </div>
);

const IncidentTimeline = ({ incidents, onSelect }) => (
    <ul className="space-y-4">
        {incidents.map((i) => (
            <li
                key={i.id}
                onClick={() => onSelect(i)}
                className="cursor-pointer bg-white border rounded-xl p-4 hover:bg-gray-50"
            >
                <div className="font-medium">{i.title}</div>
                <div className="text-xs text-gray-500">
                    {i.startedAt} → {i.resolvedAt}
                </div>
                <div className="text-sm mt-1">{i.summary}</div>
            </li>
        ))}
    </ul>
);

const IncidentDrawer = ({ incident, onClose, onResolve }) => (
    <div className="fixed inset-0 z-50 flex">
        <div className="flex-1 bg-black/40" onClick={onClose} />
        <div className="w-full sm:w-[520px] bg-white h-full p-6 overflow-auto">
            <h3 className="text-lg font-semibold">{incident.title}</h3>
            <p className="text-sm text-gray-500 mt-1">Incident Details</p>

            <div className="mt-4 space-y-4">
                <Info label="Duration" value={`${incident.startedAt} → ${incident.resolvedAt}`} />
                <Info label="Summary" value={incident.summary} />
                <Info label="Root Cause" value="Resource contention during maintenance window." />
            </div>

            <button onClick={onClose} className="mt-6 px-4 py-2 bg-gray-100 rounded-md">
                Close
            </button>
            <button onClick={() => onResolve(incident.id)}>
                Resolve Incident
            </button>


        </div>
    </div>
);

const Info = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm">{value}</p>
    </div>
);

/* ======================================================
   DATA
====================================================== */


const EMPTY_HEALTH = {
    uptime: 0,
    apiLatency: 0,
    errorRate: 0,
    trends: { cpu: [], uptime: [], apiLatency: [], dbLatency: [], error: [] },
    infra: { cpu: 0 },
    incidents: [],
    jobs: [],        // ✅ REQUIRED
    security: { failedLogins: 0, rateLimits: 0 },
};

const ENTERPRISE_DATA = {
    uptime: 99.97,
    apiLatency: 180,
    errorRate: 0.6,
    trends: {
        cpu: [40, 45, 50, 48, 46, 44],
        uptime: [99.9, 99.95, 99.97, 99.98],
        apiLatency: [160, 170, 180, 175, 168],
        dbLatency: [80, 85, 90, 88, 84],
        error: [0.5, 0.6, 0.7, 0.6],
    },
    infra: { cpu: 44 },
    security: { failedLogins: 3, rateLimits: 1 },
    incidents: [
        {
            id: 1,
            title: "Database latency spike",
            startedAt: "10:21 AM",
            resolvedAt: "10:43 AM",
            summary: "Index rebuild caused temporary read latency increase.",
        },
    ],
    jobs: [
        {
            name: "Settlement Processor",
            status: "Healthy",
            lastRun: "5 min ago",
            duration: "28s",
            retries: 0,
        },
        {
            name: "Email Sync Worker",
            status: "Delayed",
            lastRun: "12 min ago",
            duration: "45s",
            retries: 2,
        },
        {
            name: "Audit Log Archiver",
            status: "Healthy",
            lastRun: "1 hour ago",
            duration: "1m 12s",
            retries: 0,
        },
    ],

};

