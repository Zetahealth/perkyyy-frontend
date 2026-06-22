// src/admin/pages/Transactions.jsx
// Modern, enterprise-grade Transactions page (frontend-only, dummy data)
// Features:
// - Premium gradient top cards (pink -> purple) with sparklines
// - Multiple charts: Composed (area+bar), PaymentMethod Pie, Status Donut
// - Filters, search, CSV export
// - Table with responsive layout, pagination
// - Transaction detail drawer
// Tailwind CSS required. Recharts + react-icons required.

import React, { useEffect, useMemo, useState } from "react";
import {
    FiSearch,
    FiDownload,
    FiX,
    FiChevronLeft,
    FiChevronRight,
    FiFilter,
    FiClock,
    FiCalendar,
} from "react-icons/fi";
import { BsFillClockFill } from "react-icons/bs";
import {
    ResponsiveContainer,
    ComposedChart,
    Area,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    AreaChart,
    BarChart,
} from "recharts";
import adminTransactionService from "../../services/adminTransactionService";


/* ---------------------------
   Styling: premium skeleton (CSS-in-JS)
   --------------------------- */
const skeletonStyles = `
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.skel {
  background: linear-gradient(90deg, #f0f0f0 8%, #e6e6e6 18%, #f0f0f0 33%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
}
`;

/* ---------------------------
   Colors & small helpers
   --------------------------- */
const BRAND = "#EC3186";
const GRAD_A = "linear-gradient(135deg,#EC3186,#6C4AE5)";
const CARD_GRAD = "bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]";

const currency = (v) => `₹${Number(v).toLocaleString()}`;

/* ---------------------------
   Dummy data generators
   --------------------------- */
function makeTransactions(count = 60) {
    const merchants = ["Tech World", "DailyMart", "TasteHub", "Studio 9", "CafeX"];
    const users = ["Rajesh", "Priya", "Aman", "Sita", "Kavita", "Sohan"];
    const methods = ["UPI", "Card", "Cash"];
    const statuses = ["success", "pending", "failed"];

    return new Array(count).fill(0).map((_, i) => {
        const date = new Date(Date.now() - i * 1000 * 60 * 60 * 24);
        return {
            id: 5000 + i,
            user: users[i % users.length] + ` ${Math.floor(Math.random() * 90) + 10}`,
            merchant: merchants[i % merchants.length],
            amount: Math.floor(100 + Math.random() * 1500),
            points: Math.floor(1 + Math.random() * 100),
            payment_method: methods[i % methods.length],
            status: statuses[i % statuses.length],
            created_at: date.toISOString().slice(0, 10),
            notes: Math.random() > 0.8 ? "Manual adjustment" : "",
        };
    });
}

function makeSeries(days = 30) {
    return new Array(days).fill(0).map((_, i) => ({
        date: new Date(Date.now() - (days - 1 - i) * 24 * 3600 * 1000).toISOString().slice(5, 10),
        revenue: Math.floor(400 + Math.random() * 2000),
        points: Math.floor(20 + Math.random() * 120),
    }));
}

/* colors for charts */
const PAYMENT_COLORS = ["#6C4AE5", "#EC3186", "#FFB020"];
const STATUS_COLORS = ["#22C55E", "#FBBF24", "#EF4444"];

/* ---------------------------
   Main component
   --------------------------- */
export default function Transactions() {

    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({});
    const [amountTrend, setAmountTrend] = useState([]);
    const [pointsTrend, setPointsTrend] = useState([]);
    const [loading, setLoading] = useState(false);


    // filters & UI state
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [methodFilter, setMethodFilter] = useState("all");
    const [merchantFilter, setMerchantFilter] = useState("all");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");

    // table + pagination
    const pageSize = 12;
    const [page, setPage] = useState(1);

    // selection & drawer
    const [selected, setSelected] = useState(null);

    // // skeleton simulation
    // useEffect(() => {
    //     const t = setTimeout(() => setLoading(false), 900);
    //     return () => clearTimeout(t);
    // }, []);

    const fetchTransactionsData = async () => {
        setLoading(true);

        try {
            const results = await Promise.allSettled([
                adminTransactionService.getTransactions({
                    page,
                    status: statusFilter !== "all" ? statusFilter : undefined,
                    method: methodFilter !== "all" ? methodFilter : undefined,
                }),
                adminTransactionService.getTransactionSummary(),
                adminTransactionService.getAmountTrend(),
                adminTransactionService.getPointsTrend(),
            ]);

            const [
                transactionsRes,
                summaryRes,
                amountTrendRes,
                pointsTrendRes,
            ] = results;

            // Transactions list
            if (transactionsRes.status === "fulfilled") {
                const list = Array.isArray(transactionsRes.value)
                    ? transactionsRes.value
                    : transactionsRes.value?.data || [];

                setTransactions(list);

            }

            // Summary cards
            if (summaryRes.status === "fulfilled") {
                setSummary(summaryRes.value);
            }

            // Charts
            // Amount trend normalization
            if (amountTrendRes.status === "fulfilled") {
                const raw = amountTrendRes.value || {};

                const normalized = Array.isArray(raw)
                    ? raw
                    : Object.entries(raw).map(([date, amount]) => ({
                        date,
                        amount,
                    }));

                setAmountTrend(normalized);
            }

            // Points trend normalization
            if (pointsTrendRes.status === "fulfilled") {
                const raw = pointsTrendRes.value || {};

                const normalized = Array.isArray(raw)
                    ? raw
                    : Object.entries(raw).map(([date, points]) => ({
                        date,
                        points,
                    }));

                setPointsTrend(normalized);
            }

        } catch (err) {
            console.error("❌ [Transactions] Failed to fetch data", err);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchTransactionsData();
    }, [page, statusFilter, methodFilter]);

    /* ---------------------------
       Derived lists for filters
       --------------------------- */
    const merchants = useMemo(() => Array.from(new Set(transactions.map((t) => t.merchant))), [transactions]);
    const methods = useMemo(() => Array.from(new Set(transactions.map((t) => t.payment_method))), [transactions]);

    /* ---------------------------
       Filtered rows
       --------------------------- */
    const filtered = useMemo(() => {
        return transactions.filter((t) => {
            const q = query.trim().toLowerCase();
            if (q) {
                const hay = `${t.user} ${t.merchant} ${t.payment_method} ${t.status} ${t.id}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            if (statusFilter !== "all" && t.status !== statusFilter) return false;
            if (methodFilter !== "all" && t.payment_method !== methodFilter) return false;
            if (merchantFilter !== "all" && t.merchant !== merchantFilter) return false;
            if (dateFrom && new Date(t.created_at) < new Date(dateFrom)) return false;
            if (dateTo && new Date(t.created_at) > new Date(dateTo)) return false;
            return true;
        });
    }, [transactions, query, statusFilter, methodFilter, merchantFilter, dateFrom, dateTo]);

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

    /* ---------------------------
       Chart aggregates
       --------------------------- */
    const paymentSeries = useMemo(() => {
        const map = {};
        transactions.forEach((t) => (map[t.payment_method] = (map[t.payment_method] || 0) + 1));
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [transactions]);

    const statusSeries = useMemo(() => {
        const map = {};
        transactions.forEach((t) => (map[t.status] = (map[t.status] || 0) + 1));
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [transactions]);

    /* ---------------------------
       CSV Export
       --------------------------- */
    const exportCSV = async () => {
        try {
            const res = await adminTransactionService.exportTransactions();

            const url = window.URL.createObjectURL(new Blob([res]));
            const a = document.createElement("a");
            a.href = url;
            a.download = "transactions_export.csv";
            a.click();
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error("❌ Export failed", err);
        }
    };


    /* ---------------------------
       Small UI subcomponents
       --------------------------- */
    function TopCard({ title, value, subtitle, icon, sparkData, gradientClass, sparkColor = "#FFFFFF" }) {
        return (
            <div className={`p-4 rounded-xl text-white shadow-lg ${gradientClass}`}>
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="text-sm opacity-90">{title}</div>
                        <div className="text-2xl font-bold mt-1">{value}</div>
                        <div className="text-xs opacity-80 mt-1">{subtitle}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/20">
                        {icon}
                    </div>
                </div>

                {sparkData && (
                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparkData}>
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke={sparkColor}                   // white bold stroke
                                    strokeWidth={2}
                                    fill={`${sparkColor}20`}             // transparent white fill
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        );
    }


    /* small loader skeleton for cards/table */
    function SkeletonGrid() {
        return (
            <div>
                <style>{skeletonStyles}</style>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    {new Array(4).fill(0).map((_, i) => (
                        <div key={i} className="p-4 rounded-xl skel h-28" />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="skel rounded-xl h-64" />
                    <div className="skel rounded-xl h-64" />
                    <div className="skel rounded-xl h-64" />
                </div>

                <div className="mt-6 skel rounded-lg h-64" />
            </div>
        );
    }

    /* ---------------------------
       Render
       --------------------------- */
    return (
        <div className="min-h-screen">
            <style>{skeletonStyles}</style>

            <div className="flex items-center justify-between mb-3">
                <div>
                    <h1 className="text-3xl font-extrabold">Transactions</h1>
                    <p className="text-gray-600 mt-1">Full redemption & stamp-point transactions overview.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={exportCSV} className="px-3 py-2 rounded border bg-white text-gray-700 flex items-center gap-2">
                        <FiDownload /> Export CSV
                    </button>
                </div>
            </div>

            {loading ? (
                <SkeletonGrid />
            ) : (
                <>
                    {/* Top summary cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <TopCard
                            title="Total Redemptions"
                            value={summary.total || 0}
                            subtitle="All-time (filtered)"
                            icon={<BsFillClockFill className="w-6 h-6" />}
                            sparkData={amountTrend.slice(-8).map(d => ({ revenue: d.amount }))}
                            gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
                        />

                        <TopCard
                            title="Total Points Redeemed"
                            value={summary.points || 0}
                            subtitle="Points redeemed (filtered)"
                            icon={<FiFilter className="w-6 h-6" />}
                            sparkData={pointsTrend.slice(-8).map(d => ({ revenue: d.points }))}
                            gradientClass="bg-gradient-to-br from-[#3B82F6] to-[#7C3AED]"
                        />

                        <TopCard
                            title="Successful Txns"
                            value={summary.success || 0}
                            subtitle="Completed redemptions"
                            icon={<FiClock className="w-6 h-6" />}
                            sparkData={amountTrend.slice(-8).map(d => ({ revenue: Math.round(d.amount * 0.7) }))}
                            gradientClass="bg-gradient-to-br from-[#F97316] to-[#FFB020]"
                        />


                        {/* <TopCard
                            title="Avg Amount"
                            value={currency(Math.round(filtered.reduce((s, r) => s + r.amount, 0) / (filtered.length || 1)))}
                            subtitle="Average redemption amount"
                            icon={<FiCalendar className="w-6 h-6" />}
                            sparkData={trend.map((d) => ({ revenue: Math.round(d.revenue / 10) }))}
                            gradientClass="bg-gradient-to-br from-[#06B6D4] to-[#0EA5A7]"
                        /> */}
                    </div>

                    {/* Charts Section — Only 2 Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

                        {/* --- Split into two charts --- */}
                        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">

                            {/* Chart 1 - Amount (Area) */}
                            <div className="bg-white p-4 rounded-xl shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <h3 className="text-lg font-semibold">Amount Trend (30 days)</h3>
                                        <div className="text-sm text-gray-500">Area chart — daily redemption amounts</div>
                                    </div>
                                </div>

                                <div style={{ height: 260 }} className="rounded p-2 bg-[#fff8f9]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={amountTrend}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="amount"

                                                stroke="#EC3186"
                                                fill="#EC318620"
                                                strokeWidth={3}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Chart 2 - Points (Bars) */}
                            <div className="bg-white p-4 rounded-xl shadow-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <div>
                                        <h3 className="text-lg font-semibold">Points Trend (30 days)</h3>
                                        <div className="text-sm text-gray-500">Bar chart — points earned or redeemed</div>
                                    </div>
                                </div>

                                <div style={{ height: 260 }} className="rounded p-2 bg-[#fff8f9]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={pointsTrend}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar dataKey="points" barSize={18} fill="#6C4AE5" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                        </div>
                    </div>


                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm overflow-auto mb-4">
                        <div className="pt-2 mt-2 p-6">
                            <h4 className="text-sm font-semibold mb-2">Filters</h4>

                            <div className="space-y-2">
                                <div>
                                    <input
                                        className="w-full px-3 py-2 border rounded"
                                        placeholder="Search user, merchant or id..."
                                        value={query}
                                        onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <select className="px-3 py-2 border rounded" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
                                        <option value="all">All Status</option>
                                        <option value="success">Success</option>
                                        <option value="pending">Pending</option>
                                        <option value="failed">Failed</option>
                                    </select>

                                    <select className="px-3 py-2 border rounded" value={methodFilter} onChange={(e) => { setMethodFilter(e.target.value); setPage(1); }}>
                                        <option value="all">All Methods</option>
                                        {methods.map((m) => <option key={m} value={m}>{m}</option>)}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <select className="px-3 py-2 border rounded" value={merchantFilter} onChange={(e) => { setMerchantFilter(e.target.value); setPage(1); }}>
                                        <option value="all">All Merchants</option>
                                        {merchants.map((m) => <option key={m} value={m}>{m}</option>)}
                                    </select>

                                    <div className="flex gap-2">
                                        <input type="date" className="px-3 py-2 border rounded w-full" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                                        <input type="date" className="px-3 py-2 border rounded w-full" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button onClick={() => { setQuery(""); setStatusFilter("all"); setMethodFilter("all"); setMerchantFilter("all"); setDateFrom(""); setDateTo(""); setPage(1); }} className="px-3 py-2 border rounded">Reset</button>
                                    <button onClick={exportCSV} className="px-3 py-2 bg-[#EC3186] text-white rounded">Export</button>
                                </div>
                            </div>
                        </div>
                        <table className="w-full min-w-[900px]">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3 text-left">Txn ID</th>
                                    <th className="p-3 text-left">User</th>
                                    <th className="p-3 text-left">Merchant</th>
                                    <th className="p-3 text-left">Amount</th>
                                    <th className="p-3 text-left">Points</th>
                                    <th className="p-3 text-left">Method</th>
                                    <th className="p-3 text-left">Status</th>
                                    <th className="p-3 text-left">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {pageRows.map((r) => (
                                    <tr key={r.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => setSelected(r)}>
                                        <td className="p-3 font-medium">#{r.id}</td>
                                        <td className="p-3">{r.user}</td>
                                        <td className="p-3">{r.merchant}</td>
                                        <td className="p-3">{currency(r.amount)}</td>
                                        <td className="p-3">{r.points}</td>
                                        <td className="p-3">{r.payment_method}</td>
                                        <td className="p-3 capitalize">
                                            <span className={`px-2 py-1 rounded-full text-xs ${r.status === "success" ? "bg-green-100 text-green-800" :
                                                r.status === "pending" ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800"
                                                }`}>{r.status}</span>
                                        </td>
                                        <td className="p-3">{r.created_at}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {pageRows.length === 0 && (
                            <div className="p-6 text-center text-gray-500">No transactions found</div>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-sm text-gray-600">Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}</div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => setPage(Math.max(1, page - 1))} className="p-2 border rounded" disabled={page === 1}><FiChevronLeft /></button>
                            <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>
                            <button onClick={() => setPage(Math.min(totalPages, page + 1))} className="p-2 border rounded" disabled={page === totalPages}><FiChevronRight /></button>
                        </div>
                    </div>

                    {/* Drawer */}
                    {selected && (
                        <div className="fixed inset-0 bg-black/30 flex items-end md:items-center justify-center z-50">
                            <div className="bg-white w-full md:max-w-2xl rounded-t-lg md:rounded-lg p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-semibold">Transaction #{selected.id}</h2>
                                        <div className="text-sm text-gray-600">{selected.user} • {selected.merchant}</div>
                                    </div>
                                    <div>
                                        <button onClick={() => setSelected(null)} className="px-3 py-2 border rounded">Close</button>
                                    </div>
                                </div>

                                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-sm text-gray-500">Amount</div>
                                        <div className="text-lg font-medium">{currency(selected.amount)}</div>
                                    </div>

                                    <div>
                                        <div className="text-sm text-gray-500">Points</div>
                                        <div className="text-lg font-medium">{selected.points}</div>
                                    </div>

                                    <div>
                                        <div className="text-sm text-gray-500">Payment Method</div>
                                        <div className="text-sm">{selected.payment_method}</div>
                                    </div>

                                    <div>
                                        <div className="text-sm text-gray-500">Status</div>
                                        <div className="text-sm capitalize">{selected.status}</div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <div className="text-sm text-gray-500">Date</div>
                                        <div className="text-sm">{selected.created_at}</div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <div className="text-sm text-gray-500">Notes</div>
                                        <div className="text-sm">{selected.notes || "—"}</div>
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-end gap-2">
                                    <button onClick={() => setSelected(null)} className="px-4 py-2 border rounded">Close</button>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
