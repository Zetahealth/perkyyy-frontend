import React, { useEffect, useMemo, useState } from "react";
import {
    AlertTriangle,
    ShieldAlert,
    ShieldCheck,
    User,
    Globe,
    FileWarning,
    Download,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import "highcharts/highcharts-more";
import riskMonitorService from "../../services/riskMonitorService";


import { Area, AreaChart, ResponsiveContainer } from "recharts";

import jsPDF from "jspdf";

/* ======================================================
   TOP SUMMARY CARD
====================================================== */
/* ======================================================
   TOP SUMMARY CARD (ADMIN STANDARD – WITH SPARKLINE)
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
export default function RiskMonitor() {
    const [data, setData] = useState(EMPTY_RISK);
    const [selectedRisk, setSelectedRisk] = useState(null);
    const [filter, setFilter] = useState("");
    const [auditLogs, setAuditLogs] = useState([]);


    useEffect(() => {
        let mounted = true;

        async function loadRiskMonitor() {
            try {
                console.log("📡 Risk Monitor | Loading all APIs in parallel...");

                const [
                    summaryRes,
                    severityRes,
                    trendRes,
                    risksRes,
                    auditRes,
                ] = await Promise.all([
                    riskMonitorService.getDashboardSummary(),
                    riskMonitorService.getSeverityDistribution(),
                    riskMonitorService.getRiskEventsTrend(),
                    riskMonitorService.getRisks({ severity: "high" }),
                    riskMonitorService.getAuditLogs(),
                ]);

                console.log("✅ Summary:", summaryRes);
                console.log("✅ Severity:", severityRes);
                console.log("✅ Trend:", trendRes);
                console.log("✅ Risks:", risksRes);
                console.log("✅ Audit Logs:", auditRes);

                if (!mounted) return;

                const trendArray = Array.isArray(trendRes)
                    ? trendRes
                    : Object.values(trendRes || {});

                setData({
                    summary: {
                        critical: summaryRes.critical_risks || 0,
                        high: summaryRes.high_risks || 0,
                        medium: 0,
                        low: 0,
                        blocked: summaryRes.blocked_entities || 0,
                        safe: summaryRes.safe_actions || 0,
                    },

                    trends: {
                        critical: trendArray.map(d => d.count || 0),
                        high: trendArray.map(d => d.count || 0),
                        blocked: [],
                        safe: [],
                    },

                    rules: [],

                    highRiskEntities: (Array.isArray(risksRes) ? risksRes : risksRes?.data || []).map(r => ({
                        id: r.id,
                        name: r.entity_name || r.name,
                        type: r.entity_type || "Unknown",
                        level: r.severity || "Low",
                        score: r.risk_score || 0,
                        blocked: r.blocked || false,
                        lastSeen: r.last_seen || "-",
                        reason: r.reason || "-",
                        triggeredRule: r.rule_name || "-",
                    })),
                });

                setAuditLogs(auditRes || []);
            } catch (err) {
                console.error("❌ Risk Monitor | API load failed", err);
                if (mounted) setData(EMPTY_RISK);
            }
        }

        loadRiskMonitor();
        return () => {
            mounted = false;
        };
    }, []);


    const filteredEntities = useMemo(() => {
        if (!filter) return data.highRiskEntities;
        return data.highRiskEntities.filter((e) =>
            e.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [filter, data.highRiskEntities]);

    function blockEntity(entity) {
        setData(prev => ({
            ...prev,
            highRiskEntities: prev.highRiskEntities.map(e =>
                e.id === entity.id ? { ...e, blocked: true } : e
            ),
        }));

        setAuditLogs(prev => [
            {
                time: new Date().toLocaleString(),
                action: "BLOCK_ENTITY",
                entity: entity.name,
                actor: "Admin",
            },
            ...prev,
        ]);
    }

    /* ---------------- PDF EXPORT ---------------- */
    function exportPDF() {
        const pdf = new jsPDF();
        pdf.text("Risk Monitor Report", 20, 20);
        pdf.text(`Critical Risks: ${data.summary.critical}`, 20, 40);
        pdf.text(`High Risks: ${data.summary.high}`, 20, 50);
        pdf.text(`Blocked Entities: ${data.summary.blocked}`, 20, 60);
        pdf.save("risk-monitor-report.pdf");
    }

    /* ======================================================
       CHARTS
    ====================================================== */

    const riskDistributionChart = {
        chart: { type: "pie", height: 320 },
        title: { text: "Risk Severity Distribution" },
        plotOptions: {
            pie: {
                innerSize: "55%",
                dataLabels: { enabled: true },
            },
        },
        series: [
            {
                name: "Risks",
                data: [
                    { name: "Critical", y: data.summary.critical, color: "#ef4444" },
                    { name: "High", y: data.summary.high, color: "#f97316" },
                    { name: "Medium", y: data.summary.medium, color: "#facc15" },
                    { name: "Low", y: data.summary.low, color: "#22c55e" },
                ],
            },
        ],
        credits: { enabled: false },
    };

    const riskTrendChart = {
        chart: { type: "column", height: 320 },
        title: { text: "Risk Events Trend (Last 7 Days)" },
        xAxis: {
            categories: data.trends.high.map((_, i) => `Day ${i + 1}`),
        },

        series: [
            { name: "Critical", data: data.trends.critical },
            { name: "High", data: data.trends.high },
        ],
        credits: { enabled: false },
    };

    return (
        <div className="p-6 space-y-6">

            {/* HEADER */}
            <Header onExport={exportPDF} />

            {/* EXECUTIVE SUMMARY */}
            <Section
            //   title="Risk Overview"
            //   description="Real-time view of platform risks across users, IPs, and transactions."
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <TopCard
                        title="Critical Risks"
                        value={data.summary.critical}
                        subtitle="Immediate action required"
                        icon={<AlertTriangle />}
                        gradient="from-red-500 to-red-700"
                        spark={data.trends.critical}   // ✅ sparkline
                    />

                    <TopCard
                        title="High Risks"
                        value={data.summary.high}
                        subtitle="Closely monitored"
                        icon={<FileWarning />}
                        gradient="from-orange-500 to-orange-700"
                        spark={data.trends.high}       // ✅ sparkline
                    />

                    <TopCard
                        title="Blocked Entities"
                        value={data.summary.blocked}
                        subtitle="System enforced blocks"
                        icon={<ShieldAlert />}
                        gradient="from-indigo-500 to-indigo-700"
                        spark={data.trends.blocked}    // ✅ optional
                    />

                    <TopCard
                        title="Safe Actions"
                        value={data.summary.safe}
                        subtitle="Auto-mitigated risks"
                        icon={<ShieldCheck />}
                        gradient="from-green-500 to-green-700"
                        spark={data.trends.safe}       // ✅ optional
                    />
                </div>
            </Section>


            {/* RISK ANALYTICS */}
            <Section
                title="Risk Analytics"
                description="Distribution and trend analysis of detected risk events."
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={riskDistributionChart} />
                    </ChartCard>
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={riskTrendChart} />
                    </ChartCard>
                </div>
            </Section>
            <Section
                title="Rule Engine"
                description="Active detection rules used to identify risky behavior."
            >
                <div className="bg-white p-5 rounded-xl border shadow">
                    {data.rules.map(rule => (
                        <div key={rule.id} className="border-b py-3">
                            <p className="font-medium">{rule.name}</p>
                            <p className="text-sm text-gray-600">{rule.condition}</p>
                            <RiskBadge level={rule.severity} />
                        </div>
                    ))}
                </div>
            </Section>

            {/* HIGH RISK ENTITIES */}
            <Section
                title="High Risk Entities"
                description="Users, IPs, or merchants flagged for suspicious behavior."
            >
                <div className="bg-white p-5 rounded-xl shadow border">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-semibold">Entities</h4>
                        <input
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            placeholder="Search entity..."
                            className="border rounded-md px-3 py-1.5 text-sm"
                        />
                    </div>

                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-600">
                            <tr>
                                <th className="px-4 py-3">Entity</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3">Risk Level</th>
                                <th className="px-4 py-3">Last Seen</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEntities.map((e, i) => (
                                <tr
                                    key={i}
                                    onClick={() => setSelectedRisk(e)}
                                    className="border-t hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="px-4 py-3 font-medium">{e.name}</td>
                                    <td className="px-4 py-3">{e.type}</td>
                                    <td className="px-4 py-3">
                                        <RiskBadge level={e.level} />
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">
                                        {e.lastSeen}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Section>

            {/* INCIDENT DRAWER */}
            {selectedRisk && (
                <RiskDrawer risk={selectedRisk} onClose={() => setSelectedRisk(null)} />
            )}
            <Section
                title="Audit Trail"
                description="Administrative actions taken on risky entities."
            >
                <div className="bg-white p-5 rounded-xl border shadow">
                    {auditLogs.length === 0 ? (
                        <p className="text-sm text-gray-500">No actions recorded</p>
                    ) : (
                        auditLogs.map((log, i) => (
                            <div key={i} className="border-b py-2 text-sm">
                                <strong>{log.actor}</strong> performed <strong>{log.action}</strong> on{" "}
                                <strong>{log.entity}</strong>
                                <div className="text-xs text-gray-500">{log.time}</div>
                            </div>
                        ))
                    )}
                </div>
            </Section>

        </div>
    );
}

/* ======================================================
   UI COMPONENTS
====================================================== */

const Header = ({ onExport }) => (
    <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-3">
                <AlertTriangle className="text-red-600" /> Risk Monitor
            </h2>
            <p className="text-sm text-gray-500 mt-1">
                Detect, analyze, and mitigate operational and security risks.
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

const RiskBadge = ({ level }) => {
    const map = {
        Critical: "bg-red-100 text-red-700",
        High: "bg-orange-100 text-orange-700",
        Medium: "bg-yellow-100 text-yellow-700",
        Low: "bg-green-100 text-green-700",
    };
    return (
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${map[level]}`}>
            {level}
        </span>
    );
};
const RiskScore = ({ score }) => {
    const color =
        score > 80 ? "bg-red-500" : score > 60 ? "bg-orange-500" : "bg-green-500";

    return (
        <div>
            <p className="text-xs text-gray-500 mb-1">Risk Score</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div className={`${color} h-2 rounded-full`} style={{ width: `${score}%` }} />
            </div>
            <p className="text-xs mt-1">{score}/100</p>
        </div>
    );
};

const RiskDrawer = ({ risk, onClose }) => (
    <div className="fixed inset-0 z-50 flex">
        <div className="flex-1 bg-black/40" onClick={onClose} />
        <div className="w-full sm:w-[540px] bg-white h-full p-6 overflow-auto">

            <h3 className="text-lg font-semibold">{risk.name}</h3>
            <p className="text-sm text-gray-500 mb-4">Risk Details</p>

            <div className="space-y-4">
                <Info label="Type" value={risk.type} />
                <Info label="Severity" value={risk.level} />
                <RiskScore score={risk.score} />
                <Info label="Triggered Rule" value={risk.triggeredRule} />
                <Info label="Reason" value={risk.reason} />
            </div>

            {!risk.blocked ? (
                <button
                    onClick={() => blockEntity(risk)}
                    className="mt-6 w-full bg-red-600 text-white py-2 rounded-md"
                >
                    Auto-Block Entity
                </button>
            ) : (
                <div className="mt-6 text-green-600 font-medium text-center">
                    Entity is blocked
                </div>
            )}

            <button onClick={onClose} className="mt-3 w-full bg-gray-100 py-2 rounded-md">
                Close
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

const EMPTY_RISK = {
    summary: { critical: 0, high: 0, medium: 0, low: 0, blocked: 0, safe: 0 },
    trends: {
        critical: [],
        high: [],
        blocked: [],
        safe: [],
    },

    trends: { critical: [], high: [] },
    rules: [],              // ✅ FIX
    auditLogs: [],          // ✅ future-safe
    highRiskEntities: [],
};

const RISK_DATA = {
    summary: {
        critical: 3,
        high: 7,
        medium: 12,
        low: 24,
        blocked: 5,
        safe: 98,
    },
    trends: {
        critical: [1, 0, 2, 1, 3, 2, 3],
        high: [3, 4, 5, 6, 7, 6, 7],
    },
    rules: [
        {
            id: "R-OTP-01",
            name: "OTP Abuse Detection",
            condition: "Failed OTP attempts > 5 in 10 mins",
            severity: "Critical",
        },
        {
            id: "R-RATE-02",
            name: "Rate Limit Breach",
            condition: "Requests > 100/min",
            severity: "High",
        },
    ],
    auditLogs: [],
    highRiskEntities: [
        {
            id: "U-48291",
            name: "User #48291",
            type: "User",
            level: "Critical",
            score: 92,
            blocked: false,
            lastSeen: "10 min ago",
            reason: "Multiple failed OTP attempts",
            triggeredRule: "R-OTP-01",
        },
        {
            id: "IP-14",
            name: "192.168.14.22",
            type: "IP Address",
            level: "High",
            score: 76,
            blocked: false,
            lastSeen: "30 min ago",
            reason: "Rate limit abuse",
            triggeredRule: "R-RATE-02",
        },
    ],
};

