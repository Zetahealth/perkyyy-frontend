// src/admin/pages/Payouts.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
    DollarSign,
    Search,
    Calendar,
    UploadCloud,
    Clock,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Settings,
    ChevronRight,
} from "lucide-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HC_more from "highcharts/highcharts-more";
import HC_solidGauge from "highcharts/modules/solid-gauge";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import payoutService from "../../services/payoutService";

if (typeof HC_more === "function") HC_more(Highcharts);
if (typeof HC_solidGauge === "function") HC_solidGauge(Highcharts);

// --------------------------- Helpers ---------------------------
const currency = (n) =>
    (typeof n === "number" ? n : parseFloat(n || 0)).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    });

const samplePayouts = Array.from({ length: 28 }).map((_, i) => {
    const now = Date.now() - i * 86400000;
    return {
        id: `PO-${2025000 + i}`,
        merchant: { id: `M-${1000 + i}`, name: `Merchant ${i + 1}` },
        amount: Math.round((Math.random() * 150000 + 2000) * 100) / 100,
        method: ["NEFT", "IMPS", "UPI"][i % 3],
        status: ["pending", "processing", "paid", "failed"][i % 4],
        requestedAt: new Date(now).toISOString(),
        bankRef: `BANKREF${i + 1000}`,
        accountLast4: `xxxx${1000 + i}`,
        internalNotes: i % 4 === 0 ? "Manual review flagged" : "",
    };
});

// tiny sparkline data generator for KPI cards
const makeSpark = (base = 5) =>
    Array.from({ length: 7 }).map((_, i) => Math.max(1, base + Math.round(Math.random() * 6 - 3)));

// --------------------------- Small Components ---------------------------
const TopCard = ({ title, value, subtitle, icon, gradient, sparkData }) => {
    return (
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
};

const StatusBadge = ({ status }) => {
    const map = {
        pending: "bg-yellow-100 text-yellow-700",
        processing: "bg-blue-100 text-blue-700",
        paid: "bg-green-100 text-green-700",
        failed: "bg-red-100 text-red-700",
    };
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100"}`}>
            {status}
        </span>
    );
};

// --------------------------- Filters ---------------------------
const PayoutFilters = ({ filters, setFilters, reset }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow mb-6 border">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <Search className="w-4 h-4" />
                    Filters
                </div>
                <button onClick={reset} className="text-xs text-gray-500 hover:text-gray-700">Reset</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="col-span-1 md:col-span-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <input
                            value={filters.q}
                            onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                            placeholder="Search payout id, merchant, bank ref..."
                            className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm"
                        />
                    </div>
                </div>

                <select
                    value={filters.status}
                    onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
                    className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm"
                >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                </select>

                <select
                    value={filters.method}
                    onChange={(e) => setFilters((f) => ({ ...f, method: e.target.value }))}
                    className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm"
                >
                    <option value="">All Methods</option>
                    <option value="NEFT">NEFT</option>
                    <option value="IMPS">IMPS</option>
                    <option value="UPI">UPI</option>
                </select>
            </div>
        </div>
    );
};

// --------------------------- Table ---------------------------
const PayoutsTable = ({ list, onView, page, setPage }) => {
    const perPage = 10;
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    const start = (page - 1) * perPage;
    const slice = list.slice(start, start + perPage);

    return (
        <div className="bg-white border rounded-xl shadow overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs text-gray-700 uppercase tracking-wide">
                    <tr>
                        <th className="px-4 py-3">Payout</th>
                        <th className="px-4 py-3">Merchant</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Method</th>
                        <th className="px-4 py-3">Requested</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-center">Action</th>
                    </tr>
                </thead>

                <tbody className="text-sm">
                    {slice.length === 0 ? (
                        <tr>
                            <td colSpan={7} className="py-6 text-center text-gray-500">No payouts found.</td>
                        </tr>
                    ) : (
                        slice.map((p) => (
                            <tr key={p.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-3 font-mono text-xs">{p.id}</td>
                                <td className="px-4 py-3">
                                    <div className="font-medium">{p.merchant.name}</div>
                                    <div className="text-xs text-gray-500">{p.merchant.id}</div>
                                </td>
                                <td className="px-4 py-3 font-semibold">{currency(p.amount)}</td>
                                <td className="px-4 py-3">{p.method}</td>
                                <td className="px-4 py-3 text-xs text-gray-600">{new Date(p.requestedAt).toLocaleString()}</td>
                                <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                                <td className="px-4 py-3 text-center">
                                    <button onClick={() => onView(p)} className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-full border border-gray-300 hover:bg-gray-50">
                                        Review <ChevronRight className="w-3 h-3" />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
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

// --------------------------- Analytics ---------------------------
const AnalyticsSection = ({ volumes, statusCounts, methodCounts }) => {
    const volumeOptions = {
        chart: { type: "spline", height: 350 },
        title: { text: "Payout Volume (12 months)" },
        xAxis: { categories: Array.from({ length: 12 }, (_, i) => `M${i + 1}`) },
        series: [{ name: "Volume", data: volumes }],
        colors: ["#4f46e5"],
        credits: { enabled: false },
        legend: { enabled: false },
    };

    const statusOptions = {
        chart: { type: "pie", height: 320 },
        title: { text: "Status Distribution" },
        plotOptions: { pie: { innerSize: "50%", dataLabels: { enabled: true } } },
        series: [{ data: Object.entries(statusCounts).map(([k, v]) => ({ name: k, y: v })) }],
        colors: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"],
        credits: { enabled: false },
    };

    const methodOptions = {
        chart: { type: "bar", height: 320 },
        title: { text: "Method Breakdown" },
        xAxis: { categories: Object.keys(methodCounts) },
        series: [{ name: "Count", data: Object.values(methodCounts) }],
        colors: ["#6366f1"],
        credits: { enabled: false },
        legend: { enabled: false },
    };

    return (
        <div className="grid grid-cols-1 gap-6 mb-6">
            <div className="bg-white p-5 rounded-xl shadow border col-span-2">
                <HighchartsReact highcharts={Highcharts} options={volumeOptions} />
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={statusOptions} />
                </div>

                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={methodOptions} />
                </div>
            </div>
        </div>
    );
};

// --------------------------- Details Drawer ---------------------------
const PayoutDetailsDrawer = ({ payout, onClose, onApprove, onReject }) => {
    if (!payout) return null;

    const timeline = [
        { title: "Requested", by: payout.merchant.name, at: payout.requestedAt },
        { title: "Queued", by: "System", at: new Date(new Date(payout.requestedAt).getTime() + 1000 * 60 * 30).toISOString(), note: "Auto checks passed" },
    ];
    if (payout.status === "paid") timeline.push({ title: "Paid", by: "Bank", at: new Date().toISOString(), note: `Bank ref ${payout.bankRef}` });
    if (payout.status === "failed") timeline.push({ title: "Failed", by: "Bank", at: new Date().toISOString(), note: "Bank rejected transfer" });

    return (
        <div className="fixed inset-0 z-50 flex">
            <div className="flex-1 bg-black/40" onClick={onClose} />
            <div className="ml-auto w-full sm:w-[640px] bg-white h-full p-6 z-10 overflow-auto">
                <div className="flex items-start justify-between">
                    <div>
                        <div className="text-xs text-gray-400">Payout ID</div>
                        <div className="text-lg font-semibold">{payout.id}</div>
                        <div className="text-sm text-gray-500">{payout.merchant.name} • {payout.merchant.id}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-400">Amount</div>
                        <div className="text-xl font-semibold">{currency(payout.amount)}</div>
                        <div className="text-xs text-gray-400 mt-2">Method: {payout.method}</div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Account</div>
                        <div className="font-medium">**** {payout.accountLast4}</div>
                        <div className="text-xs text-gray-400 mt-2">Bank ref: {payout.bankRef}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Requested at</div>
                        <div className="font-medium">{new Date(payout.requestedAt).toLocaleString()}</div>
                        <div className="text-xs text-gray-400 mt-2">Notes: {payout.internalNotes || "—"}</div>
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="text-sm font-semibold">Timeline</h4>
                    <div className="mt-3 space-y-3">
                        {timeline.map((e, i) => (
                            <div key={i} className="flex gap-3 items-start">
                                <div className="w-2">
                                    <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1" />
                                    {i !== timeline.length - 1 && <div className="w-px h-full bg-gray-200 ml-1" />}
                                </div>
                                <div>
                                    <div className="text-sm font-medium">{e.title}</div>
                                    <div className="text-xs text-gray-500">{e.by} • {new Date(e.at).toLocaleString()}</div>
                                    {e.note && <div className="text-xs mt-1">{e.note}</div>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex gap-2">
                    {payout.status === "pending" && <button onClick={() => onApprove(payout)} className="px-4 py-2 bg-green-600 text-white rounded-md">Approve</button>}
                    {payout.status === "pending" && <button onClick={() => onReject(payout)} className="px-4 py-2 bg-red-50 text-red-700 rounded-md">Reject</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-gray-100 rounded-md">Close</button>
                </div>
            </div>
        </div>
    );
};

// --------------------------- Settings Card ---------------------------
const SettingsCard = ({ settings, setSettings, onSave }) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm">
            <h4 className="text-lg font-semibold flex items-center gap-2"><Settings size={18} /> Payout settings</h4>
            <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                    <label className="text-sm text-gray-600">Minimum payout amount</label>
                    <input type="number" value={settings.min} onChange={(e) => setSettings((s) => ({ ...s, min: Number(e.target.value) }))} className="w-full mt-2 border rounded-md px-3 py-2 text-sm" />
                </div>
                <div>
                    <label className="text-sm text-gray-600">Processing fee (%)</label>
                    <input type="number" value={settings.fee} onChange={(e) => setSettings((s) => ({ ...s, fee: Number(e.target.value) }))} className="w-full mt-2 border rounded-md px-3 py-2 text-sm" />
                </div>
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
};

// --------------------------- Main Page ---------------------------
export default function Payouts() {
    const [filters, setFilters] = useState({ q: "", status: "", method: "", from: "", to: "" });
    const [all, setAll] = useState([]);
    const [loading, setLoading] = useState(false);
    const [settingsId, setSettingsId] = useState(null);
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState(null);
    const [settings, setSettings] = useState({ min: 1000, fee: 0.5 });
    const [dashboard, setDashboard] = useState(null);


    useEffect(() => {
        loadInitialData();
    }, []);

    async function loadInitialData() {
        try {
            setLoading(true);

            // Load payouts
            const payouts = await payoutService.getAllPayouts();
            setAll(payouts || []);

            // Load payout settings
            const settingsRes = await payoutService.getPayoutSettings();

            if (settingsRes?.length) {
                const s = settingsRes[0];
                setSettings({
                    min: s.min_amount,
                    fee: s.processing_fee,
                });
                setSettingsId(s.id);
            }

        } catch (err) {
            console.error("❌ Failed to load payouts page data", err);
        } finally {
            setLoading(false);
        }
    }
    async function loadInitialData() {
        try {
            setLoading(true);

            // Parallel API calls
            const [
                payouts,
                settingsRes,
                dashboardRes,
            ] = await Promise.all([
                payoutService.getAllPayouts(),
                payoutService.getPayoutSettings(),
                payoutService.getPayoutDashboard(),
            ]);

            setAll(payouts || []);
            setDashboard(dashboardRes || null);

            if (settingsRes?.length) {
                const s = settingsRes[0];
                setSettings({
                    min: s.min_amount,
                    fee: s.processing_fee,
                });
                setSettingsId(s.id);
            }

        } catch (err) {
            console.error("❌ Failed to load payouts page data", err);
        } finally {
            setLoading(false);
        }
    }


    const kpis = useMemo(() => {
        if (!dashboard) {
            return {
                total: 0,
                pending: 0,
                failed: 0,
                volumes: [],
            };
        }

        return {
            total: dashboard.total_amount || 0,
            pending: dashboard.pending_count || 0,
            failed: dashboard.failed_count || 0,
            volumes: dashboard.monthly_volume || [],
        };
    }, [dashboard]);

    const statusCounts = useMemo(() => {
        return dashboard?.status_counts || {};
    }, [dashboard]);

    const methodCounts = useMemo(() => {
        return dashboard?.method_counts || {};
    }, [dashboard]);

    const filtered = useMemo(() => {
        const q = (filters.q || "").trim().toLowerCase();
        return all.filter((r) => {
            if (filters.status && r.status !== filters.status) return false;
            if (filters.method && r.method !== filters.method) return false;
            if (filters.from && new Date(r.requestedAt) < new Date(filters.from)) return false;
            if (filters.to && new Date(r.requestedAt) > new Date(filters.to)) return false;
            if (q) {
                if (!(r.id.toLowerCase().includes(q) || r.merchant.name.toLowerCase().includes(q) || (r.bankRef || "").toLowerCase().includes(q))) return false;
            }
            return true;
        });
    }, [all, filters]);

    function resetFilters() {
        setFilters({ q: "", status: "", method: "", from: "", to: "" });
        setPage(1);
    }

    function handleView(p) {
        setSelected(p);
    }

    async function handleApprove(p) {
        try {
            await payoutService.approvePayout(p.id);

            setAll(prev =>
                prev.map(x =>
                    x.id === p.id ? { ...x, status: "paid" } : x
                )
            );

            if (selected?.id === p.id) {
                setSelected(s => ({ ...s, status: "paid" }));
            }
        } catch (err) {
            console.error("❌ Approve payout failed", err);
        }
    }


    async function handleReject(p) {
        try {
            await payoutService.rejectPayout(p.id);

            setAll(prev =>
                prev.map(x =>
                    x.id === p.id ? { ...x, status: "failed" } : x
                )
            );

            if (selected?.id === p.id) {
                setSelected(s => ({ ...s, status: "failed" }));
            }
        } catch (err) {
            console.error("❌ Reject payout failed", err);
        }
    }

    async function saveSettings() {
        try {
            if (settingsId) {
                await payoutService.updatePayoutSettings(settingsId, {
                    payout_setting: {
                        min_amount: settings.min,
                        processing_fee: settings.fee,
                    },
                });
            } else {
                await payoutService.createPayoutSettings({
                    min_amount: settings.min,
                    processing_fee: settings.fee,
                });
            }

            alert("✅ Payout settings saved");
        } catch (err) {
            console.error("❌ Failed to save payout settings", err);
        }
    }

    const [showCreateModal, setShowCreateModal] = useState(false);

    const CreatePayoutModal = ({ open, onClose, onSubmit }) => {
        const [form, setForm] = useState({
            merchant_id: "",
            amount: "",
            method_type: 0,
            internal_notes: "",
        });

        if (!open) return null;

        function handleChange(e) {
            const { name, value } = e.target;
            setForm((prev) => ({ ...prev, [name]: value }));
        }

        function handleSubmit(e) {
            e.preventDefault();

            onSubmit({
                merchant_id: Number(form.merchant_id),
                amount: Number(form.amount),
                method_type: Number(form.method_type),
                internal_notes: form.internal_notes,
            });
        }

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40" onClick={onClose} />

                <div className="relative bg-white w-full max-w-md rounded-xl shadow-lg p-6 z-10">
                    <h3 className="text-lg font-semibold mb-4">Create Manual Payout</h3>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Merchant ID */}
                        <div>
                            <label className="text-sm text-gray-600">Merchant ID</label>
                            <input
                                name="merchant_id"
                                type="number"
                                required
                                value={form.merchant_id}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
                            />
                        </div>

                        {/* Amount */}
                        <div>
                            <label className="text-sm text-gray-600">Amount (₹)</label>
                            <input
                                name="amount"
                                type="number"
                                required
                                value={form.amount}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
                            />
                        </div>

                        {/* Method */}
                        <div>
                            <label className="text-sm text-gray-600">Payout Method</label>
                            <select
                                name="method_type"
                                value={form.method_type}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
                            >
                                <option value={0}>NEFT</option>
                                <option value={1}>IMPS</option>
                                <option value={2}>UPI</option>
                            </select>
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="text-sm text-gray-600">Internal Notes</label>
                            <textarea
                                name="internal_notes"
                                rows={3}
                                value={form.internal_notes}
                                onChange={handleChange}
                                className="w-full mt-1 border rounded-md px-3 py-2 text-sm"
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-2 pt-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 bg-gray-100 rounded-md"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md"
                            >
                                Create payout
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    async function handleCreatePayout(payload) {
        try {
            const res = await payoutService.createPayout(payload);

            // Optional: refresh payouts list
            const payouts = await payoutService.getAllPayouts();
            setAll(payouts);

            setShowCreateModal(false);
        } catch (err) {
            console.error("❌ Failed to create payout", err);
            alert("Failed to create payout");
        }
    }


    return (
        <div className="p-6 space-y-6">
            {/* header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-3"><DollarSign className="text-indigo-600" /> Payouts</h2>
                    <p className="text-sm text-gray-500 mt-1">Manage merchant settlements, reconcile bank responses and monitor payout health.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-white border rounded-md">Export CSV</button>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-md"
                    >
                        Create manual payout
                    </button>

                </div>
            </div>

            {/* Top cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2  gap-4">
                <TopCard
                    title="Total Payouts Volume"
                    value={currency(kpis.total)}
                    subtitle="Total processed value"
                    icon={<DollarSign />}
                    gradient="from-[#6C4AE5] to-[#9D7BFF]"
                    sparkData={makeSpark(60)}
                />

                <TopCard
                    title="Pending Requests"
                    value={kpis.pending}
                    subtitle="Need manual/auto processing"
                    icon={<Clock />}
                    gradient="from-[#0B61FF] to-[#4CC9FF]"
                    sparkData={makeSpark(8)}
                />

                <TopCard
                    title="Failed Payouts"
                    value={kpis.failed}
                    subtitle="Requires review"
                    icon={<AlertTriangle />}
                    gradient="from-[#FFB020] to-[#FF7A00]"
                    sparkData={makeSpark(3)}
                />

                {/* NEW — Using TopCard for Card 4 */}
                <TopCard
                    title="Payout Trend (12m)"
                    value={currency(kpis.volumes.reduce((a, b) => a + b, 0))}
                    subtitle="12-month payout trend"
                    icon={<DollarSign />}
                    gradient="from-[#22C55E] to-[#0EA44A]"  // subtle gray gradient
                    sparkData={makeSpark(30)}
                />
            </div>


            {/* analytics */}
            <AnalyticsSection volumes={kpis.volumes} statusCounts={statusCounts} methodCounts={methodCounts} />

            <div className="grid grid-cols-2 gap-6 mb-6">
                <SettingsCard
                    settings={settings}
                    setSettings={setSettings}
                    onSave={saveSettings}
                />


                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h4 className="text-sm font-semibold">Quick actions</h4>
                    <div className="mt-3 flex flex-col gap-2">
                        <button
                            onClick={payoutService.runPendingPayouts}
                            className="px-3 py-2 bg-green-600 text-white rounded-md"
                        >
                            Run pending payouts
                        </button>

                        <button
                            onClick={payoutService.rerunFailedPayouts}
                            className="px-3 py-2 bg-yellow-50 text-yellow-700 rounded-md"
                        >
                            Rerun failed payouts
                        </button>

                        <button
                            onClick={async () => {
                                const res = await payoutService.downloadSettlementFile();
                                const blob = new Blob([res], { type: "text/csv" });
                                const url = window.URL.createObjectURL(blob);

                                const a = document.createElement("a");
                                a.href = url;
                                a.download = "settlement.csv";
                                a.click();
                            }}
                            className="px-3 py-2 bg-white border rounded-md"
                        >
                            Download settlement file
                        </button>

                    </div>
                </div>
            </div>
            {/* filters */}
            <PayoutFilters filters={filters} setFilters={setFilters} reset={resetFilters} />

            <div className=" gap-4">
                <div className="lg:col-span-2">
                    <PayoutsTable list={filtered} onView={handleView} page={page} setPage={setPage} />
                </div>


            </div>

            {selected && <PayoutDetailsDrawer payout={selected} onClose={() => setSelected(null)} onApprove={handleApprove} onReject={handleReject} />}
            {loading && (
                <div className="text-center text-gray-500 py-10">
                    Loading payouts...
                </div>
            )}
            <CreatePayoutModal
                open={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onSubmit={handleCreatePayout}
            />


        </div>
    );
}
