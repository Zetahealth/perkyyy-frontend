// src/admin/pages/RefundsAnalyticsHeavy.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
    RotateCcw,
    Search,
    Calendar,
    UploadCloud,
    Clock,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Settings,
    ChevronRight,
    FileText,
    TrendingUp,
    BarChart2,
    ShieldOff,
} from "lucide-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HC_more from "highcharts/highcharts-more";
import HC_solidGauge from "highcharts/modules/solid-gauge";
import HC_exporting from "highcharts/modules/exporting";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import adminRefundService from "../../services/adminRefundService";
import { useToast } from "../../components/Toast/toastContext";


if (typeof HC_more === "function") HC_more(Highcharts);
if (typeof HC_solidGauge === "function") HC_solidGauge(Highcharts);
if (typeof HC_exporting === "function") HC_exporting(Highcharts);

// --------------------------- Helpers & Dummy Data ---------------------------
const currency = (n) =>
    (typeof n === "number" ? n : parseFloat(n || 0)).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    });

// Generate sample refunds + disputes + chargebacks
function generateSampleRefunds(count = 60) {
    const statuses = ["pending", "processing", "refunded", "disputed", "failed"];
    const methods = ["Card", "UPI", "Wallet", "NEFT"];
    const reasons = ["Customer request", "Duplicate charge", "Merchant error", "Fraud", "Delivery issue"];
    const merchants = Array.from({ length: 12 }).map((_, i) => ({ id: `M-${100 + i}`, name: `Merchant ${i + 1}` }));
    return Array.from({ length: count }).map((_, i) => {
        const now = Date.now() - i * 3600 * 1000 * 6; // 6-hour spacing
        const status = statuses[i % statuses.length];
        return {
            id: `RF-${2027000 + i}`,
            txnId: `TXN-${90000 + i}`,
            customer: { id: `C-${200 + i}`, name: `Customer ${i + 1}` },
            merchant: merchants[i % merchants.length],
            amount: Math.round((Math.random() * 3000 + 50) * 100) / 100,
            method: methods[i % methods.length],
            status,
            reason: reasons[i % reasons.length],
            requestedAt: new Date(now).toISOString(),
            evidence: Math.random() > 0.6 ? [{ type: "screenshot", url: "#" }] : [],
            internalNotes: Math.random() > 0.8 ? "Escalate to risk team" : "",
            isSuspectedFraud: Math.random() > 0.92,
            resolutionTimeHours: Math.round(Math.random() * 120),
            chargeback: Math.random() > 0.88, // some are chargebacks
            disputeOutcome: Math.random() > 0.7 ? "won" : Math.random() > 0.5 ? "lost" : "pending",
        };
    });
}

const sampleRefunds = generateSampleRefunds(120);

const makeSpark = (base = 5) =>
    Array.from({ length: 7 }).map(() => Math.max(1, base + Math.round(Math.random() * 6 - 3)));

// --------------------------- Small UI pieces ---------------------------
const TopCard = ({ title, value, subtitle, icon, gradient, sparkData }) => (
    <div className={`bg-gradient-to-br p-5 rounded-xl text-white shadow-sm ${gradient}`}>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm text-white/90">{title}</p>
                <p className="text-3xl font-bold mt-1">{value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
        </div>
        <p className="text-xs text-white/90 mt-2">{subtitle}</p>
        {Array.isArray(sparkData) && (
            <div className="mt-4" style={{ height: 60 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData.map((v) => ({ value: v }))}>
                        <Area type="monotone" dataKey="value" stroke="#ffffff" fill="#ffffff30" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        )}
    </div>
);

const StatusBadge = ({ status }) => {
    const map = {
        pending: "bg-yellow-100 text-yellow-700",
        processing: "bg-blue-100 text-blue-700",
        refunded: "bg-green-100 text-green-700",
        disputed: "bg-amber-100 text-amber-700",
        failed: "bg-red-100 text-red-700",
    };
    return <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100"}`}>{status}</span>;
};

// --------------------------- Filters ---------------------------
const Filters = ({ filters, setFilters, reset }) => (
    <div className="bg-white p-4 rounded-xl shadow mb-6 border">
        <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <RotateCcw className="w-4 h-4" /> Filters
            </div>
            <button onClick={reset} className="text-xs text-gray-500 hover:text-gray-700">Reset</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="col-span-1 md:col-span-2">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                    <input value={filters.q} onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))} placeholder="Search refund id, txn, customer, merchant..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm" />
                </div>
            </div>

            <select value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))} className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm">
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="refunded">Refunded</option>
                <option value="disputed">Disputed</option>
                <option value="failed">Failed</option>
            </select>

            <select value={filters.method} onChange={(e) => setFilters((f) => ({ ...f, method: e.target.value }))} className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm">
                <option value="">All Methods</option>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
                <option value="Wallet">Wallet</option>
                <option value="NEFT">NEFT</option>
            </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-2">
                <Calendar className="text-gray-400" />
                <input type="date" value={filters.from || ""} onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))} className="text-sm" />
                <span className="text-gray-300">—</span>
                <input type="date" value={filters.to || ""} onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))} className="text-sm" />
            </div>

            <div className="flex items-center gap-2 ml-auto">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <UploadCloud className="text-gray-400" />
                    <input type="file" className="hidden" />
                    Bulk upload
                </label>

                <button className="px-3 py-1 text-sm rounded-md bg-indigo-600 text-white flex items-center gap-2">
                    <Settings size={16} /> Settings
                </button>
            </div>
        </div>
    </div>
);

// --------------------------- Table ---------------------------
const Table = ({ data, onView, page, setPage }) => {
    const perPage = 10;
    const total = data.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    const start = (page - 1) * perPage;
    const slice = data.slice(start, start + perPage);

    return (
        <div className="bg-white border rounded-xl shadow overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs text-gray-700 uppercase tracking-wide">
                    <tr>
                        <th className="px-4 py-3">Refund</th>
                        <th className="px-4 py-3">Txn / Customer</th>
                        <th className="px-4 py-3">Merchant</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Method</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-center">Action</th>
                    </tr>
                </thead>

                <tbody className="text-sm">
                    {slice.length === 0 ? (
                        <tr><td colSpan={7} className="py-6 text-center text-gray-500">No records</td></tr>
                    ) : slice.map((r) => (
                        <tr key={r.id} className="border-t hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                            <td className="px-4 py-3">
                                <div className="text-sm font-medium">{r.txnId}</div>
                                <div className="text-xs text-gray-500">{r.customer.name} • {r.customer.id}</div>
                            </td>
                            <td className="px-4 py-3"><div className="text-sm font-medium">{r.merchant.name}</div><div className="text-xs text-gray-500">{r.merchant.id}</div></td>
                            <td className="px-4 py-3 font-semibold">{currency(r.amount)}</td>
                            <td className="px-4 py-3">{r.method}</td>
                            <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                            <td className="px-4 py-3 text-center">
                                <button onClick={() => onView(r)} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-full border border-gray-300 hover:bg-gray-50">Review <ChevronRight className="w-3 h-3" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex items-center justify-between px-4 py-3 text-sm">
                <span>Showing {start + 1}–{Math.min(start + perPage, total)} of {total}</span>
                <div className="flex gap-2">
                    <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 border rounded disabled:opacity-40">Prev</button>
                    <button disabled={page === pages} onClick={() => setPage((p) => Math.min(pages, p + 1))} className="px-3 py-1 border rounded disabled:opacity-40">Next</button>
                </div>
            </div>
        </div>
    );
};

// --------------------------- Heavy Analytics Section ---------------------------
const HeavyAnalytics = ({ refunds, analytics }) => {
    // monthly volumes for the last 12 months
    const monthlyVolumes = Array.isArray(analytics?.refundVolume)
        ? analytics.refundVolume
        : [];

    // dispute outcomes over time
    const disputeOutcomes = useMemo(() => {
        const raw = analytics?.disputeOutcomes || {};
        const dates = Object.keys(raw);

        return {
            months: dates,
            won: dates.map(d => raw[d]?.won ?? 0),
            lost: dates.map(d => raw[d]?.lost ?? 0),
            pending: dates.map(d => raw[d]?.pending ?? 0),
        };
    }, [analytics.disputeOutcomes]);


    // fraud metrics
    const fraudRate = useMemo(() => {
        const suspect = refunds.filter(r => r.isSuspectedFraud).length;
        return Math.round((suspect / Math.max(1, refunds.length)) * 100 * 100) / 100; // percent
    }, [refunds]);

    const topFraudReasons = useMemo(() => {
        const map = {};
        refunds.filter(r => r.isSuspectedFraud).forEach(r => map[r.reason] = (map[r.reason] || 0) + 1);
        return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
    }, [refunds]);

    // SLA metrics
    const slaOnTimePct = useMemo(() => {
        const resolved = refunds.filter(r => r.status === 'refunded' || r.status === 'failed');
        if (resolved.length === 0) return 100;
        const onTime = resolved.filter(r => r.resolutionTimeHours <= 48).length;
        return Math.round((onTime / resolved.length) * 10000) / 100;
    }, [refunds]);

    // Highcharts options
    const volumeRaw = analytics.refundVolumeRaw || {};

    const volumeOpts = {
        chart: { type: 'spline', height: 320 },
        title: { text: 'Refund Volume (12 months)' },
        xAxis: {
            categories: Object.keys(volumeRaw), // ✅ real dates
        },
        series: [{
            name: 'Refund Volume',
            data: Object.values(volumeRaw),
        }],
        credits: { enabled: false },
    };


    // const chargebackByChannel = analytics?.chargebacksByChannel || { months: [], channels: {} };

    const chargebackByChannel = analytics?.chargebacksByChannel || {};

    const chargebackStackOpts = {
        chart: { type: 'column', height: 320 },
        title: { text: 'Chargebacks by Channel' },
        xAxis: {
            categories: Object.keys(chargebackByChannel || {}),
        },
        series: [{
            name: 'Chargebacks',
            data: Object.values(chargebackByChannel || {}),
        }],
        credits: { enabled: false },
    };


    const disputeStackOpts = {
        chart: { type: 'areaspline', height: 320 },
        title: { text: 'Dispute Outcomes Over Time' },
        xAxis: { categories: disputeOutcomes.months },
        series: [
            { name: 'Won', data: disputeOutcomes.won },
            { name: 'Lost', data: disputeOutcomes.lost },
            { name: 'Pending', data: disputeOutcomes.pending },
        ],
        credits: { enabled: false },
    };

    const aging = analytics?.refundAging || {};

    const agingOpts = {
        chart: { type: 'column', height: 320 },
        title: { text: 'Pending Refunds Aging' },
        xAxis: { categories: ['0-24h', '24-72h', '>72h'] },
        series: [{
            name: 'Pending',
            data: [
                aging['0-24h'] ?? 0,
                aging['24-72h'] ?? 0,
                aging['>72h'] ?? 0,
            ],
        }],
        credits: { enabled: false },
    };


    const slaOpts = {
        chart: { type: 'bar', height: 320 },
        title: { text: 'SLA Performance' },
        xAxis: { categories: ['On-time %', 'Avg Resolution (hrs)'] },
        series: [{ name: 'SLA', data: [slaOnTimePct, Math.round(refunds.reduce((s, r) => s + (r.resolutionTimeHours || 0), 0) / Math.max(1, refunds.length))] }],
        credits: { enabled: false },
        tooltip: { valueSuffix: ' hrs / %' },
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white p-5 rounded-xl shadow border lg:col-span-2">
                    <HighchartsReact highcharts={Highcharts} options={volumeOpts} />
                </div>

                <div className="bg-white p-5 rounded-xl shadow border">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Fraud rate</p>
                            <p className="text-2xl font-semibold">{fraudRate}%</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">SLA on-time</p>
                            <p className="text-2xl font-semibold">{slaOnTimePct}%</p>
                        </div>
                    </div>

                    <div className="mt-4">
                        <p className="text-xs text-gray-500">Top fraud reasons</p>
                        <ul className="mt-2 space-y-1 text-sm">
                            {topFraudReasons.length === 0 ? <li className="text-xs text-gray-400">No flagged frauds</li> :
                                topFraudReasons.map(([reason, count], idx) => <li key={idx} className="flex justify-between"><span>{reason}</span><span className="text-gray-500 text-xs">{count}</span></li>)
                            }
                        </ul>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl shadow border ">
                    <HighchartsReact highcharts={Highcharts} options={chargebackStackOpts} />
                </div>

                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={disputeStackOpts} />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={agingOpts} />
                </div>

                {/* <div className="bg-white p-5 rounded-xl shadow border">
                            <HighchartsReact highcharts={Highcharts} options={slaOpts} />
                            </div> */}

                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={{
                        chart: { type: 'pie', height: 260 },
                        title: { text: 'Method Chargeback Share' },
                        series: [{ data: Object.entries(refunds.reduce((acc, r) => { acc[r.method] = (acc[r.method] || 0) + (r.chargeback ? 1 : 0); return acc; }, {})).map(([k, v]) => ({ name: k, y: v })) }],
                        credits: { enabled: false }
                    }} />
                </div>
            </div>
        </div>
    );
};

// --------------------------- Details Drawer ---------------------------
const DetailsDrawer = ({ item, onClose, onApprove, onReject, onEscalate }) => {
    if (!item) return null;
    const timeline = [
        { title: "Requested", by: item.customer.name, at: item.requestedAt },
        { title: "Auto-validated", by: "System", at: new Date(new Date(item.requestedAt).getTime() + 1000 * 60 * 10).toISOString() }
    ];
    if (item.chargeback) timeline.push({ title: "Chargeback", by: "Bank", at: new Date().toISOString(), note: "Chargeback opened" });
    if (item.status === 'refunded') timeline.push({ title: "Refunded", by: "Gateway", at: new Date().toISOString() });

    return (
        <div className="fixed inset-0 z-50 flex">
            <div className="flex-1 bg-black/40" onClick={onClose} />
            <div className="ml-auto w-full sm:w-[720px] bg-white h-full p-6 z-10 overflow-auto">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="text-xs text-gray-400">Refund ID</div>
                        <div className="text-lg font-semibold">{item.id}</div>
                        <div className="text-sm text-gray-500">{item.txnId}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-400">Amount</div>
                        <div className="text-xl font-semibold">{currency(item.amount)}</div>
                        <div className="text-xs text-gray-400 mt-2">Method: {item.method}</div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Customer</div>
                        <div className="font-medium">{item.customer.name}</div>
                        <div className="text-xs text-gray-400 mt-2">ID: {item.customer.id}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Merchant</div>
                        <div className="font-medium">{item.merchant.name}</div>
                        <div className="text-xs text-gray-400 mt-2">ID: {item.merchant.id}</div>
                    </div>
                </div>

                <div className="mt-4">
                    <h4 className="text-sm font-semibold">Reason & Evidence</h4>
                    <div className="mt-2 text-sm text-gray-700">{item.reason}</div>
                    <div className="mt-3 flex gap-2">
                        {item.evidence.length === 0 ? <div className="text-xs text-gray-400">No evidence uploaded.</div> : item.evidence.map((e, i) => (<div key={i} className="p-2 border rounded text-xs">{e.type}</div>))}
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="text-sm font-semibold">Internal notes</h4>
                    <div className="mt-2 text-sm text-gray-700">{item.internalNotes || "—"}</div>
                </div>

                <div className="mt-6">
                    <h4 className="text-sm font-semibold">Timeline</h4>
                    <div className="mt-3 space-y-3">
                        {timeline.map((t, i) => (
                            <div key={i} className="flex gap-3 items-start">
                                <div className="w-2"><div className="w-2 h-2 rounded-full bg-indigo-600 mt-1" />{i !== timeline.length - 1 && <div className="w-px h-full bg-gray-200 ml-1" />}</div>
                                <div><div className="text-sm font-medium">{t.title}</div><div className="text-xs text-gray-500">{t.by} • {new Date(t.at).toLocaleString()}</div>{t.note && <div className="text-xs mt-1">{t.note}</div>}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex gap-2">
                    {item.status === "pending" && <button onClick={() => onApprove(item)} className="px-4 py-2 bg-green-600 text-white rounded-md">Approve Refund</button>}
                    {item.status === "pending" && <button onClick={() => onReject(item)} className="px-4 py-2 bg-red-50 text-red-700 rounded-md">Reject</button>}
                    {item.status === "disputed" && <button onClick={() => onEscalate(item)} className="px-4 py-2 bg-yellow-600 text-white rounded-md">Escalate</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded-md">Close</button>
                </div>
            </div>
        </div>
    );
};

// --------------------------- Settings Card ---------------------------
const SettingsCard = ({ settings, setSettings, onSave }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm">
        <h4 className="text-lg font-semibold flex items-center gap-2"><Settings size={18} /> Refund settings</h4>
        <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
                <label className="text-sm text-gray-600">Auto-refund threshold</label>
                <input type="number"
                    value={settings.autoThreshold ?? 0}
                    onChange={(e) =>
                        setSettings((s) => ({ ...s, autoThreshold: Number(e.target.value) }))
                    } className="w-full mt-2 border rounded-md px-3 py-2 text-sm" />
            </div>
            <div>
                <label className="text-sm text-gray-600">Max manual approval amount</label>
                <input type="number" value={settings.maxManual} onChange={(e) => setSettings((s) => ({ ...s, maxManual: Number(e.target.value) }))} className="w-full mt-2 border rounded-md px-3 py-2 text-sm" />
            </div>
        </div>
        <div className="mb-3 p-3 bg-gray-50 rounded-md text-sm text-gray-600">
            <p>
                <strong>Auto Refund:</strong>{" "}
                Refunds ≤ ₹{settings.autoThreshold.toLocaleString()} will be processed automatically.
            </p>
            <p className="mt-1">
                <strong>Manual Approval:</strong>{" "}
                Refunds up to ₹{settings.maxManual.toLocaleString()} require admin review.
            </p>
        </div>
        <div className="mt-4 text-right">
            <button
                onClick={onSave}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md"
            >
                Save settings
            </button>
        </div>
    </div>
);

// --------------------------- Main Component ---------------------------
export default function RefundsAnalyticsHeavy() {
    const [filters, setFilters] = useState({ q: "", status: "", method: "", from: "", to: "" });
    const [all, setAll] = useState([]);
    const { showToast } = useToast();
    const [analytics, setAnalytics] = useState({
        summary: {},
        refundVolume: [],
        chargebacksByChannel: {},
        disputeOutcomes: {},
        refundAging: [],
    });
    const [settings, setSettings] = useState({
        autoThreshold: 0,
        maxManual: 0,
    });
    const [loading, setLoading] = useState(false);

    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState(null);
    // const [settings, setSettings] = useState({ autoThreshold: 500, maxManual: 5000 });
    const fetchRefundsDashboard = async () => {
        setLoading(true);

        try {
            const results = await Promise.allSettled([
                adminRefundService.getRefunds(),
                adminRefundService.getDashboardSummary(),
                adminRefundService.getRefundVolume(),
                adminRefundService.getChargebacksByChannel(),
                adminRefundService.getDisputeOutcomes(),
                adminRefundService.getRefundAging(),
                adminRefundService.getRefundSettings(),
            ]);

            const [
                refundsRes,
                summaryRes,
                volumeRes,
                channelRes,
                disputeRes,
                agingRes,
                settingsRes,
            ] = results;

            /* ---------------- Refunds list ---------------- */
            if (refundsRes.status === "fulfilled") {
                console.log("🟢 Refunds API:", refundsRes.value);
                setAll(refundsRes.value);
            } else {
                console.error("🔴 Refunds API failed", refundsRes.reason);
            }

            /* ---------------- Dashboard summary ---------------- */
            if (summaryRes.status === "fulfilled") {
                console.log("🟢 Refund Summary API:", summaryRes.value);
                setAnalytics((a) => ({ ...a, summary: summaryRes.value }));
            }

            /* ---------------- Refund volume (chart) ---------------- */
            if (volumeRes.status === "fulfilled") {
                console.log("🟢 Refund Volume RAW:", volumeRes.value);

                const raw = volumeRes.value;
                const normalized = Array.isArray(raw)
                    ? raw
                    : Object.values(raw || {});

                console.log("🟢 Refund Volume NORMALIZED:", normalized);

                setAnalytics((a) => ({
                    ...a,
                    refundVolume: normalized,
                    refundVolumeRaw: volumeRes.value,
                }));
            }

            /* ---------------- Chargebacks by channel ---------------- */
            if (channelRes.status === "fulfilled") {
                console.log("🟢 Chargebacks By Channel API:", channelRes.value);
                setAnalytics((a) => ({
                    ...a,
                    chargebacksByChannel: channelRes.value,
                }));
            }

            /* ---------------- Dispute outcomes ---------------- */
            if (disputeRes.status === "fulfilled") {
                console.log("🟢 Dispute Outcomes API:", disputeRes.value);
                setAnalytics((a) => ({
                    ...a,
                    disputeOutcomes: disputeRes.value,
                }));
            }

            /* ---------------- Refund aging ---------------- */
            if (agingRes.status === "fulfilled") {
                console.log("🟢 Refund Aging API:", agingRes.value);
                setAnalytics((a) => ({
                    ...a,
                    refundAging: agingRes.value,
                }));
            }

            /* ---------------- Refund settings ---------------- */
            if (settingsRes.status === "fulfilled") {
                console.log("🟢 Refund Settings API:", settingsRes.value);

                setSettings({
                    autoThreshold: Number(settingsRes.value.auto_refund_threshold ?? 0),
                    maxManual: Number(settingsRes.value.max_manual_approval_amount ?? 0),
                });
            }
        } catch (err) {
            console.error("❌ Refund dashboard load failed", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRefundsDashboard();
    }, []);

    const handleRerunFailed = async () => {
        try {
            const res = await adminRefundService.rerunFailedPayouts();

            showToast(
                res?.message || "Failed payouts re-queued successfully ✅",
                "success"
            );

        } catch (err) {
            showToast(
                err?.response?.data?.message || "Something went wrong ❌",
                "error"
            );
        }
    };


    const handleMoveToProcessing = async () => {
        try {
            const res = await adminRefundService.moveToProcessingPayouts();

            showToast(
                res || "Payouts moved to processing ✅",
                "success"
            );

        } catch (err) {
            showToast(
                err?.response?.data?.message || "Failed to move payouts ❌",
                "error"
            );
        }
    };

    async function handleApprove(r) {
        await adminRefundService.processRefund(r.id);
        fetchRefundsDashboard();
    }

    async function handleReject(r) {
        await adminRefundService.updateRefundStatus(r.id, { status: "failed" });
        fetchRefundsDashboard();
    }

    async function handleEscalate(r) {
        await adminRefundService.createDispute({
            dispute: {
                refund_id: r.id,
                outcome: "pending",
                reason: "Escalated by admin",
            },
        });
        fetchRefundsDashboard();
    }

    async function saveSettings() {
        await adminRefundService.updateRefundSettings({
            refund_setting: {
                auto_refund_threshold: settings.autoThreshold,
                max_manual_approval_amount: settings.maxManual,
            },
        });
    }


    const kpis = useMemo(() => {
        const totalVolume = all.reduce((s, r) => s + r.amount, 0);
        const pending = all.filter((r) => r.status === "pending").length;
        const disputed = all.filter((r) => r.status === "disputed").length;
        const refunded = all.filter((r) => r.status === "refunded").length;
        const volumes = Array.from({ length: 12 }).map(() => Math.round(Math.random() * 40000));
        return { totalVolume, pending, disputed, refunded, volumes };
    }, [all]);

    // const statusCounts = useMemo(() => all.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] || 0) + 1 }), {}), [all]);
    // const methodCounts = useMemo(() => all.reduce((acc, r) => ({ ...acc, [r.method]: (acc[r.method] || 0) + 1 }), {}), [all]);

    const filtered = useMemo(() => {
        const q = (filters.q || "").trim().toLowerCase();
        const from = filters.from ? new Date(filters.from) : null;
        const to = filters.to ? new Date(filters.to) : null;
        if (to) to.setHours(23, 59, 59, 999);
        return all.filter((r) => {
            if (filters.status && r.status !== filters.status) return false;
            if (filters.method && r.method !== filters.method) return false;
            if (from && new Date(r.requestedAt) < from) return false;
            if (to && new Date(r.requestedAt) > to) return false;
            if (q) {
                if (!(r.id.toLowerCase().includes(q) || r.txnId.toLowerCase().includes(q) || r.customer.name.toLowerCase().includes(q) || r.merchant.name.toLowerCase().includes(q))) return false;
            }
            return true;
        });
    }, [all, filters]);

    function resetFilters() { setFilters({ q: "", status: "", method: "", from: "", to: "" }); setPage(1); }
    function handleView(r) { setSelected(r); }
    // function handleApprove(r) { setAll(prev => prev.map(x => x.id === r.id ? { ...x, status: 'processing' } : x)); setTimeout(() => setAll(prev => prev.map(x => x.id === r.id ? { ...x, status: 'refunded' } : x)), 1200); if (selected?.id === r.id) setSelected(s => ({ ...s, status: 'refunded' })); }
    // function handleReject(r) { setAll(prev => prev.map(x => x.id === r.id ? { ...x, status: 'failed' } : x)); if (selected?.id === r.id) setSelected(s => ({ ...s, status: 'failed' })); }
    // function handleEscalate(r) { setAll(prev => prev.map(x => x.id === r.id ? { ...x, status: 'disputed' } : x)); if (selected?.id === r.id) setSelected(s => ({ ...s, status: 'disputed' })); }

    const exportCSV = () => {
        if (!filtered.length) {
            alert("No data to export");
            return;
        }

        const headers = [
            "Refund ID",
            "Transaction ID",
            "Customer",
            "Merchant",
            "Amount",
            "Method",
            "Status",
            "Date"
        ];

        const rows = filtered.map(r => [
            r.id,
            r.txnId,
            r.customer.name,
            r.merchant.name,
            r.amount,
            r.method,
            r.status,
            new Date(r.requestedAt).toLocaleString()
        ]);

        const csv = [
            headers.join(","),
            ...rows.map(row => row.map(val => `"${val}"`).join(","))
        ].join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "refunds.csv");

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
    };



    const processHighPriority = () => {
        alert("Processing high-priority refunds...");
    };

    const escalateMerchants = () => {
        alert("Escalating suspicious merchants...");
    };

    const downloadChargebackReport = () => {
        alert("Downloading report...");
    };

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3"><RotateCcw className="text-indigo-600" /> Refunds & Disputes — Analytics</h2>
                    <p className="text-sm text-gray-500 mt-1">Heavy analytics: chargebacks, dispute outcomes, fraud metrics, SLA dashboards.</p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={exportCSV}
                        className="px-4 py-2 bg-white border rounded-md"
                    >
                        Export CSV
                    </button>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-md">Create manual refund</button>
                </div>
            </div>

            {/* Top cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4  gap-4">
                <TopCard title="Total Refunds Volume" value={currency(kpis.totalVolume)} subtitle="Total refunded value" icon={<FileText />} gradient="from-[#6C4AE5] to-[#9D7BFF]" sparkData={makeSpark(120)} />
                <TopCard title="Pending Refunds" value={kpis.pending} subtitle="Awaiting review" icon={<Clock />} gradient="from-[#0B61FF] to-[#4CC9FF]" sparkData={makeSpark(8)} />
                <TopCard title="Disputes" value={kpis.disputed} subtitle="Active disputes" icon={<AlertTriangle />} gradient="from-[#FFB020] to-[#FF7A00]" sparkData={makeSpark(4)} />
                <TopCard title="Successful Refunds" value={kpis.refunded} subtitle="Completed refunds" icon={<CheckCircle2 />} gradient="from-[#10B981] to-[#34D399]" sparkData={makeSpark(30)} />
            </div>

            {/* Heavy analytics */}
            <HeavyAnalytics refunds={all} analytics={analytics} />

            {/* Settings + Quick actions */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <SettingsCard settings={settings} setSettings={setSettings} onSave={saveSettings} />
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h4 className="text-sm font-semibold">Quick actions</h4>
                    <div className="mt-3 flex flex-col gap-2">
                        <button
                            onClick={processHighPriority}
                            className="px-3 py-2 bg-green-600 text-white rounded-md"
                        >
                            Process high-priority refunds
                        </button>

                        <button
                            onClick={escalateMerchants}
                            className="px-3 py-2 bg-yellow-50 text-yellow-700 rounded-md"
                        >
                            Escalate suspicious merchants
                        </button>

                        <button
                            onClick={downloadChargebackReport}
                            className="px-3 py-2 bg-white border rounded-md"
                        >
                            Download chargeback report
                        </button>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <Filters filters={filters} setFilters={setFilters} reset={resetFilters} />

            {/* Table */}
            <div className="grid grid-cols-1 gap-4">
                <div className="lg:col-span-2">
                    <Table data={filtered} onView={handleView} page={page} setPage={setPage} />
                </div>
            </div>

            {/* Drawer */}
            {selected && <DetailsDrawer item={selected} onClose={() => setSelected(null)} onApprove={handleApprove} onReject={handleReject} onEscalate={handleEscalate} />}
        </div>
    );
}
