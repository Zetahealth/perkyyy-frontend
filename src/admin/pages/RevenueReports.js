import React, { useEffect, useMemo, useState } from "react";
import {
    PieChart,
    TrendingUp,
    DollarSign,
    RefreshCcw,
    Download,
    CreditCard,
    Building2,
    FileSpreadsheet,
    Eye,
    RotateCcw,
    Edit,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import "highcharts/highcharts-more";
import adminRevenueService from "../../services/adminRevenueService";
import { buildMerchantRevenuePayload, buildRevenueTransactionPayload, buildSettlementPayload } from "../models/revenueModels";




import jsPDF from "jspdf";
import { IoTrashBin } from "react-icons/io5";

/* ======================================================
   ROLE CONFIG (ENTERPRISE)
====================================================== */
// const CURRENT_ROLE = "FINANCE"; // ADMIN | FINANCE | VIEWER

const ROLE_VISIBILITY = {
    ADMIN: {
        showFees: true,
        showSettlements: true,
        showPayouts: true,
    },
    FINANCE: {
        showFees: false,
        showSettlements: true,
        showPayouts: true,
    },
    VIEWER: {
        showFees: false,
        showSettlements: false,
        showPayouts: false,
    },
};

/* ======================================================
   TOP SUMMARY CARD (UNCHANGED)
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

        {subtitle && (
            <p className="text-xs text-white/90 mt-2">{subtitle}</p>
        )}

        {/* ✅ REQUIRED HEIGHT CONTAINER */}
        {spark?.length > 0 && (
            <div className="mt-4 h-[60px]">
                <HighchartsReact
                    highcharts={Highcharts}
                    options={{
                        chart: {
                            type: "areaspline",
                            height: 60,
                            backgroundColor: "transparent",
                        },
                        title: { text: null },
                        xAxis: { visible: false },
                        yAxis: { visible: false },
                        legend: { enabled: false },
                        credits: { enabled: false },
                        exporting: { enabled: false },
                        tooltip: { enabled: false },
                        series: [
                            {
                                data: spark,
                                color: "#ffffff",
                                fillOpacity: 0.3,
                            },
                        ],
                    }}
                />
            </div>
        )}
    </div>
);

function getCurrentUserRole() {
    try {
        const raw = localStorage.getItem("currentUser");
        if (!raw) return "VIEWER";

        const user = JSON.parse(raw);
        return user?.role?.toUpperCase() || "VIEWER";
    } catch (e) {
        console.error("Invalid user in localStorage", e);
        return "VIEWER";
    }
}


/* ======================================================
   MAIN PAGE
====================================================== */
export default function RevenueReports() {
    const [data, setData] = useState(EMPTY_REVENUE);
    const [filter, setFilter] = useState("");
    const [selectedTxn, setSelectedTxn] = useState(null);
    const [selectedMerchant, setSelectedMerchant] = useState(null);
    const [viewMode, setViewMode] = useState("monthly"); // daily | monthly
    const [modal, setModal] = useState(null);
    // modal = { type: "merchant" | "transaction" | "settlement", mode: "create" | "edit", data }

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const CURRENT_ROLE = getCurrentUserRole();

    const role = ROLE_VISIBILITY[CURRENT_ROLE] || ROLE_VISIBILITY.VIEWER;

    useEffect(() => {
        async function loadRevenueData() {
            try {
                console.log("🚀 Loading Revenue Dashboard APIs...");

                const [
                    merchantsRes,
                    transactionsRes,
                    summariesRes,
                    trendsRes,
                    breakdownsRes,
                    settlementsRes,
                ] = await Promise.all([
                    adminRevenueService.getMerchantRevenues(),
                    adminRevenueService.getRevenueTransactions(),
                    adminRevenueService.getRevenueSummaries(),
                    adminRevenueService.getRevenueTrends(),
                    adminRevenueService.getRevenueBreakdowns(),
                    adminRevenueService.getSettlements(),
                ]);

                /* =====================================================
                   🔍 RAW API RESPONSES (FULL)
                ===================================================== */
                console.group("📦 Revenue Dashboard API Responses");

                console.group("1️⃣ Merchant Revenues");
                console.log(merchantsRes);
                console.groupEnd();

                console.group("2️⃣ Revenue Transactions");
                console.log(transactionsRes);
                console.groupEnd();

                console.group("3️⃣ Revenue Summaries");
                console.log(summariesRes);
                console.groupEnd();

                console.group("4️⃣ Revenue Trends");
                console.log(trendsRes);
                console.groupEnd();

                console.group("5️⃣ Revenue Breakdowns");
                console.log(breakdownsRes);
                console.groupEnd();

                console.group("6️⃣ Settlements");
                console.log(settlementsRes);
                console.groupEnd();

                console.groupEnd(); // 📦 end

                /* =====================================================
                   🧹 SAFE NORMALIZATION
                ===================================================== */
                const merchants = Array.isArray(merchantsRes?.data)
                    ? merchantsRes.data
                    : Array.isArray(merchantsRes)
                        ? merchantsRes
                        : [];

                const transactions = Array.isArray(transactionsRes?.data)
                    ? transactionsRes.data
                    : Array.isArray(transactionsRes)
                        ? transactionsRes
                        : [];

                const summaries = Array.isArray(summariesRes?.data)
                    ? summariesRes.data
                    : Array.isArray(summariesRes)
                        ? summariesRes
                        : [];

                const trends = Array.isArray(trendsRes?.data)
                    ? trendsRes.data
                    : Array.isArray(trendsRes)
                        ? trendsRes
                        : [];

                const breakdowns = Array.isArray(breakdownsRes?.data)
                    ? breakdownsRes.data
                    : Array.isArray(breakdownsRes)
                        ? breakdownsRes
                        : [];

                const settlements = Array.isArray(settlementsRes?.data)
                    ? settlementsRes.data
                    : Array.isArray(settlementsRes)
                        ? settlementsRes
                        : [];

                /* =====================================================
                   📊 SUMMARY CALCULATION
                ===================================================== */
                const latestSummary = summaries.at?.(-1);

                const gross =
                    latestSummary?.gross_revenue ??
                    merchants.reduce((s, m) => s + (Number(m.revenue) || 0), 0);

                const refunds =
                    latestSummary?.refunds ??
                    transactions
                        .filter((t) => t.status === "Refunded")
                        .reduce((s, t) => s + (Number(t.amount) || 0), 0);

                const net = latestSummary?.net_revenue ?? gross - refunds;

                const totalTransactions =
                    latestSummary?.transactions ?? transactions.length;

                /* =====================================================
                   ✅ FINAL STATE SNAPSHOT
                ===================================================== */
                console.group("🧠 Final Normalized Revenue State");
                console.table({
                    gross,
                    net,
                    refunds,
                    totalTransactions,
                });
                console.log("Merchants:", merchants);
                console.log("Transactions:", transactions);
                console.log("Settlements:", settlements);
                console.groupEnd();

                setData({
                    summary: {
                        gross,
                        net,
                        refunds,
                        transactions: totalTransactions,
                    },
                    trends: buildTrends(trends),
                    breakdown: buildBreakdowns(breakdowns),
                    payouts: [],
                    settlements,
                    merchants,
                    transactions,
                });

                console.log("✅ Revenue Dashboard state updated successfully");
            } catch (error) {
                console.error("❌ Revenue Dashboard load failed", error);
            }
        }

        loadRevenueData();
    }, []);



    async function reloadRevenueData() {
        try {
            setLoading(true);
            console.log("🔄 Reloading Revenue Dashboard APIs...");

            const [
                merchantsRes,
                transactionsRes,
                summariesRes,
                trendsRes,
                breakdownsRes,
                settlementsRes,
            ] = await Promise.all([
                adminRevenueService.getMerchantRevenues(),
                adminRevenueService.getRevenueTransactions(),
                adminRevenueService.getRevenueSummaries(),
                adminRevenueService.getRevenueTrends(),
                adminRevenueService.getRevenueBreakdowns(),
                adminRevenueService.getSettlements(),
            ]);

            const merchants = merchantsRes?.data || merchantsRes || [];
            const transactions = transactionsRes?.data || transactionsRes || [];
            const summaries = summariesRes?.data || summariesRes || [];
            const trends = trendsRes?.data || trendsRes || [];
            const breakdowns = breakdownsRes?.data || breakdownsRes || [];
            const settlements = settlementsRes?.data || settlementsRes || [];

            const latestSummary = summaries.at?.(-1);

            const gross =
                Number(latestSummary?.gross_revenue) ||
                transactions.reduce(
                    (s, m) => s + Number(m.revenue || 0),
                    0
                );

            const refunds =
                Number(latestSummary?.refunds) ||
                transactions
                    .filter((t) => t.status === "Refunded")
                    .reduce((s, t) => s + Number(t.amount || 0), 0);

            const net =
                Number(latestSummary?.net_revenue) ||
                gross - refunds;

            const totalTransactions =
                Number(latestSummary?.transactions) || transactions.length;


            setData({
                summary: {
                    gross,
                    net,
                    refunds,
                    totalTransactions,
                      
                },
                trends: buildTrends(trends),
                breakdown: buildBreakdowns(breakdowns),
                payouts: [],
                settlements,
                merchants,
                transactions,
            });

            console.log("✅ Revenue data reloaded");
        } catch (err) {
            console.error("❌ Reload failed", err);
            setError("Failed to reload revenue data");
        } finally {
            setLoading(false);
        }
    }


    async function handleCreateMerchant(form) {
        try {
            setLoading(true);
            await adminRevenueService.createMerchantRevenue(
                buildMerchantRevenuePayload(form)
            );
            await reloadRevenueData();
            setModal(null);
        } finally {
            setLoading(false);
        }
    }

    async function handleUpdateMerchant(id, form) {
        await adminRevenueService.updateMerchantRevenue(
            id,
            buildMerchantRevenuePayload(form)
        );
        await reloadRevenueData();
    }


    async function handleDeleteMerchant(id) {
        if (!window.confirm("Delete this merchant revenue?")) return;
        await adminRevenueService.deleteMerchantRevenue(id);
        await reloadRevenueData();
    }

    async function handleCreateTransaction(form) {
        await adminRevenueService.createRevenueTransaction(
            buildRevenueTransactionPayload(form)
        );
        await reloadRevenueData();
    }


    async function handleRefund(t) {
        if (!window.confirm("Refund this transaction?")) return;

        await adminRevenueService.updateRevenueTransaction(t.id, {
            status: "Refunded",
        });

        await reloadRevenueData();
    }

    async function handleDeleteTransaction(id) {
        await adminRevenueService.deleteRevenueTransaction(id);
        await reloadRevenueData();
    }

    async function handleCreateSettlement(form) {
        await adminRevenueService.createSettlement(
            buildSettlementPayload(form)
        );
        await reloadRevenueData();
    }

    async function handleDeleteSettlement(id) {
        await adminRevenueService.deleteSettlement(id);
        await reloadRevenueData();
    }


    /* ---------------- FILTERED TRANSACTIONS ---------------- */
    const filteredTxns = useMemo(() => {
        if (!filter) return data.transactions;
        return data.transactions.filter((t) =>
            t.reference.toLowerCase().includes(filter.toLowerCase())
        );
    }, [filter, data.transactions]);

    /* ---------------- EXPORT PDF ---------------- */
    function exportPDF() {
        const pdf = new jsPDF();
        pdf.text("Revenue Report", 20, 20);
        pdf.text(`Gross: ₹${data.summary.gross}`, 20, 40);
        pdf.text(`Net: ₹${data.summary.net}`, 20, 50);
        pdf.text(`Refunds: ₹${data.summary.refunds}`, 20, 60);
        pdf.save("revenue-report.pdf");
    }

    /* ---------------- EXPORT CSV ---------------- */
    function exportCSV() {
        const rows = filteredTxns.map((t) =>
            [t.reference, t.type, t.amount, t.date, t.status].join(",")
        );
        const csv = ["Reference,Type,Amount,Date,Status", ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "revenue-transactions.csv";
        a.click();
    }

    /* ======================================================
       CHARTS
    ====================================================== */
    const trend = viewMode === "monthly" ? data.trends.monthly : data.trends.daily;

    const revenueTrendChart = {
        chart: { type: "line", height: 320 },
        title: { text: `Revenue Trend (${viewMode})` },
        xAxis: { categories: trend.labels },
        series: [
            { name: "Gross", data: trend.gross },
            { name: "Net", data: trend.net },
        ],
        credits: { enabled: false },
    };

    const revenueSplitChart = {
        chart: { type: "pie", height: 320 },
        title: { text: "Revenue Breakdown" },
        plotOptions: { pie: { innerSize: "60%" } },
        series: [
            {
                data: [
                    { name: "Payments", y: data.breakdown.payments },
                    { name: "Subscriptions", y: data.breakdown.subscriptions },
                    ...(role.showFees ? [{ name: "Fees", y: data.breakdown.fees }] : []),
                ],
            },
        ],
        credits: { enabled: false },
    };

    /* ======================================================
       RENDER
    ====================================================== */
    return (
        <div className="p-6 space-y-10">

            {/* HEADER */}
            <Header onPDF={exportPDF} onCSV={exportCSV} />

            {/* VIEW TOGGLE */}
            <div className="flex gap-2">
                {["daily", "monthly"].map((v) => (
                    <button
                        key={v}
                        onClick={() => setViewMode(v)}
                        className={`px-6 py-1.5 rounded-md text-sm ${viewMode === v ? "bg-indigo-600 text-white" : "bg-gray-100"
                            }`}
                    >
                        {v.toUpperCase()}
                    </button>
                ))}
            </div>


            {/* EXECUTIVE SUMMARY (UNCHANGED) */}
            <Section title="Revenue Overview">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    <TopCard
                        title="Gross Revenue"
                        value={`₹${data.summary.gross}`}
                        icon={<DollarSign />}
                        gradient="from-green-500 to-green-700"
                        spark={trend.gross}
                    />

                    <TopCard
                        title="Net Revenue"
                        value={`₹${data.summary.net}`}
                        icon={<TrendingUp />}
                        gradient="from-indigo-500 to-indigo-700"
                        spark={trend.net}
                    />

                    {/* ✅ REFUNDS SPARK */}
                    <TopCard
                        title="Refunds"
                        value={`₹${data.summary.refunds}`}
                        icon={<RefreshCcw />}
                        gradient="from-orange-500 to-orange-700"
                        spark={trend.refunds}
                    />

                    {/* ✅ TRANSACTIONS SPARK */}
                    <TopCard
                        title="Transactions"
                        value={data.summary.transactions}
                        icon={<CreditCard />}
                        gradient="from-blue-500 to-blue-700"
                        spark={trend.transactions}
                    />

                </div>
            </Section>


            {/* ANALYTICS */}
            <Section title="Revenue Analytics">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={revenueTrendChart} />
                    </ChartCard>
                    <ChartCard>
                        <HighchartsReact highcharts={Highcharts} options={revenueSplitChart} />
                    </ChartCard>
                </div>
            </Section>

            {/* PAYOUT REPORTS */}
            {role.showPayouts && (
                <Section title="Payout Reports">
                    <ChartCard>
                        <HighchartsReact
                            highcharts={Highcharts}
                            options={{
                                chart: { type: "column", height: 280 },
                                title: { text: "Payout Volume" },
                                series: [{ name: "Payouts", data: data.payouts }],
                                credits: { enabled: false },
                            }}
                        />
                    </ChartCard>
                </Section>
            )}

            {/* ================= SETTLEMENT REPORTS ================= */}
            {role.showSettlements && (
                <Section title="Settlement Reports">
                    {CURRENT_ROLE !== "VIEWER" && (
                        <div className="flex justify-end mb-4">
                            <button
                                onClick={() => setModal({ type: "settlement", mode: "create" })}
                                className="px-4 py-1.5 bg-indigo-600 text-white rounded-md text-sm"
                            >
                                + Create Settlement
                            </button>
                        </div>
                    )}

                    <div className="bg-white rounded-xl shadow border overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                                <tr>
                                    <th className="px-4 py-3 text-left">Settlement ID</th>
                                    <th className="px-4 py-3 text-left">Merchant</th>
                                    <th className="px-4 py-3 text-right">Amount</th>
                                    <th className="px-4 py-3 text-left">Method</th>
                                    <th className="px-4 py-3 text-left">Status</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-center">Actions</th>

                                </tr>
                            </thead>

                            <tbody>
                                {data.settlements.map((s) => (
                                    <tr key={s.id} className="border-t hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">SET-{s.id}</td>
                                        <td className="px-4 py-3">{s.merchant_name}</td>
                                        <td className="px-4 py-3 text-right font-semibold">
                                            ₹{s.amount.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3">Bank Transfer</td>

                                        {/* STATUS */}
                                        <td className="px-4 py-3">
                                            <select
                                                value={s.status}
                                                onChange={(e) =>
                                                    adminRevenueService
                                                        .updateSettlement(s.id, {
                                                            settlement: { status: e.target.value },
                                                        })
                                                        .then(reloadRevenueData)
                                                }
                                            >
                                                <option>Pending</option>
                                                <option>Success</option>
                                                <option>Failed</option>
                                            </select>
                                        </td>

                                        <td className="px-4 py-3 text-gray-600">{s.date}</td>

                                        {/* ✅ ACTIONS */}
                                        <td className="px-4 py-3 text-center">
                                            <div className="flex justify-center gap-3">
                                                {/* EDIT */}
                                                <button
                                                    onClick={() =>
                                                        setModal({ type: "settlement", mode: "edit", data: s })
                                                    }
                                                    className="text-indigo-600"
                                                    title="Edit settlement"
                                                >
                                                    <Edit size={16} />
                                                </button>

                                                {/* DELETE (ADMIN ONLY) */}
                                                {CURRENT_ROLE === "ADMIN" && (
                                                    <button
                                                        onClick={() => {
                                                            if (!window.confirm("Delete this settlement?")) return;
                                                            handleDeleteSettlement(s.id);
                                                        }}
                                                        className="text-red-600"
                                                        title="Delete settlement"
                                                    >
                                                        <IoTrashBin size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>

                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>
            )}


            {/* ================= MERCHANT REVENUE ================= */}
            <Section title="Merchant Revenue">
                {CURRENT_ROLE !== "VIEWER" && (
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => setModal({ type: "merchant", mode: "create" })}
                            className="px-4 py-1.5 bg-indigo-600 text-white rounded-md text-sm"
                        >
                            + Add Merchant
                        </button>
                    </div>
                )}

                <div className="bg-white rounded-xl shadow border overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                            <tr>
                                <th className="px-4 py-3 text-left">Merchant</th>
                                <th className="px-4 py-3 text-right">Revenue</th>
                                <th className="px-4 py-3 text-right">Transactions</th>
                                <th className="px-4 py-3 text-right">Avg Ticket</th>
                                <th className="px-4 py-3 text-center">Actions</th>

                            </tr>
                        </thead>

                        <tbody>
                            {data.merchants.map((m) => (
                                <tr
                                    key={m.id}
                                    onClick={() => setSelectedMerchant(m)}
                                    className="border-t hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="px-4 py-3 flex items-center gap-2 font-medium">
                                        <Building2 size={16} className="text-gray-500" />
                                        {m.merchant_name}
                                    </td>
                                    <td className="px-4 py-3 text-right font-semibold">
                                        ₹{m.revenue.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-right">{m.transactions}</td>
                                    <td className="px-4 py-3 text-right text-gray-600">
                                        ₹{Math.round(m.revenue / m.transactions)}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex justify-center gap-3">
                                            {/* Edit */}
                                            <button
                                                onClick={() =>
                                                    setModal({ type: "settlement", mode: "edit", data: s })
                                                }
                                                className="text-indigo-600"
                                            >
                                                <Edit size={16} />
                                            </button>

                                            {/* Delete (ADMIN only) */}
                                            {CURRENT_ROLE === "ADMIN" && (
                                                <button
                                                    onClick={() => {
                                                        if (!window.confirm("Delete this settlement?")) return;
                                                        handleDeleteMerchant(m.id);
                                                    }}
                                                    className="text-red-600"
                                                >
                                                    <IoTrashBin size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Section>


            {/* ================= TRANSACTIONS ================= */}
            <Section title="Revenue Transactions">
                {CURRENT_ROLE !== "VIEWER" && (
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => setModal({ type: "transaction", mode: "create" })}
                            className="px-4 py-1.5 bg-indigo-600 text-white rounded-md text-sm"
                        >
                            + Add Transaction
                        </button>
                    </div>
                )}

                <div className="bg-white p-5 rounded-xl shadow border">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm font-semibold">Transactions</h4>
                        <input
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            placeholder="Search reference..."
                            className="border rounded-md px-3 py-1.5 text-sm"
                        />
                    </div>

                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                            <tr>
                                <th className="px-4 py-3 text-left">Reference</th>
                                <th className="px-4 py-3 text-right">Amount</th>
                                <th className="px-4 py-3 text-left">Date</th>
                                <th className="px-4 py-3 text-left">Status</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTxns.map((t) => (
                                <tr
                                    key={t.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td
                                        className="px-4 py-3 font-medium cursor-pointer"
                                        onClick={() => setSelectedTxn(t)}
                                    >
                                        {t.reference}
                                    </td>

                                    <td className="px-4 py-3 text-right font-semibold">
                                        ₹{t.amount.toLocaleString()}
                                    </td>

                                    <td className="px-4 py-3 text-gray-600">{t.date}</td>

                                    <td className="px-4 py-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${t.status === "Success"
                                                ? "bg-green-100 text-green-700"
                                                : t.status === "Failed"
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {t.status}
                                        </span>
                                    </td>

                                    {/* ACTIONS */}
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex justify-center gap-3">
                                            <button
                                                onClick={() => setSelectedTxn(t)}
                                                className="text-indigo-600"
                                            >
                                                <Eye size={16} />
                                            </button>

                                            <button
                                                onClick={() => console.log("Download receipt", t.reference)}
                                                className="text-gray-600"
                                            >
                                                <Download size={16} />
                                            </button>

                                            {t.status === "Success" && CURRENT_ROLE !== "VIEWER" && (
                                                <button
                                                    onClick={() => handleRefund(t)}
                                                    className="text-orange-600"
                                                >
                                                    <RotateCcw size={16} />
                                                </button>
                                            )}

                                            {CURRENT_ROLE === "ADMIN" && (
                                                <button
                                                    onClick={() => {
                                                        if (!window.confirm("Delete this transaction?")) return;
                                                        handleDeleteTransaction(t.id);
                                                    }}
                                                    className="text-red-600"
                                                >
                                                    <IoTrashBin size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </Section>


            {selectedTxn && (
                <Drawer title="Transaction Details" onClose={() => setSelectedTxn(null)}>
                    <Info label="Reference" value={selectedTxn.reference} />
                    <Info label="Amount" value={`₹${selectedTxn.amount}`} />
                    <Info label="Status" value={selectedTxn.status} />
                </Drawer>
            )}

            {selectedMerchant && (
                <Drawer title={selectedMerchant.name} onClose={() => setSelectedMerchant(null)}>
                    <Info label="Revenue" value={`₹${selectedMerchant.revenue}`} />
                    <Info label="Transactions" value={selectedMerchant.txns} />
                </Drawer>
            )}

            {modal && (
                <FormModal
                    title={
                        modal.type === "merchant"
                            ? modal.mode === "edit"
                                ? "Edit Merchant Revenue"
                                : "Add Merchant Revenue"
                            : modal.type === "transaction"
                                ? "Add Transaction"
                                : "Create Settlement"
                    }
                    onClose={() => setModal(null)}
                >
                    {modal.type === "merchant" && (
                        <MerchantForm
                            initial={modal.data}
                            loading={loading}
                            onSubmit={(form) =>
                                modal.mode === "edit"
                                    ? handleUpdateMerchant(modal.data.id, form)
                                    : handleCreateMerchant(form)
                            }
                        />
                    )}

                    {modal.type === "transaction" && (
                        <TransactionForm
                            loading={loading}
                            onSubmit={handleCreateTransaction}
                        />
                    )}

                    {modal.type === "settlement" && (
                        <SettlementForm
                            initial={modal.data}
                            loading={loading}
                            onSubmit={(form) =>
                                modal.mode === "edit"
                                    ? adminRevenueService
                                        .updateSettlement(modal.data.id, buildSettlementPayload(form))
                                        .then(reloadRevenueData)
                                        .then(() => setModal(null))
                                    : handleCreateSettlement(form)
                            }
                        />
                    )}

                </FormModal>
            )}

        </div>
    );
}

/* ======================================================
   SHARED UI
====================================================== */
const Header = ({ onPDF, onCSV }) => (
    <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2">
            <PieChart className="text-indigo-600" /> Revenue Reports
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
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        {children}
    </div>
);

const ChartCard = ({ children }) => (
    <div className="bg-white p-5 rounded-xl shadow border">{children}</div>
);

const Drawer = ({ title, children, onClose }) => (
    <div className="fixed inset-0 z-50 flex">
        <div className="flex-1 bg-black/40" onClick={onClose} />
        <div className="w-[480px] bg-white p-6">
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="mt-4 space-y-3">{children}</div>
        </div>
    </div>
);

const Info = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm">{value}</p>
    </div>
);


function buildTrends(trends = []) {
    return {
        monthly: {
            labels: trends.map(t => t.period),
            gross: trends.map(t => t.gross_amount),
            net: trends.map(t => t.net_amount),
            refunds: [],
            transactions: [],
        },
        daily: {
            labels: [],
            gross: [],
            net: [],
            refunds: [],
            transactions: [],
        },
    };
}

function buildBreakdowns(breakdowns = []) {
    if (!Array.isArray(breakdowns)) {
        return { payments: 0, subscriptions: 0, fees: 0 };
    }

    return breakdowns.reduce(
        (acc, b) => {
            if (b.source === "Payments") acc.payments += b.amount || 0;
            if (b.source === "Subscription") acc.subscriptions += b.amount || 0;
            if (b.source === "Fees") acc.fees += b.amount || 0;
            return acc;
        },
        { payments: 0, subscriptions: 0, fees: 0 }
    );
}

const FormModal = ({ title, children, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
        />
        <div className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
                    ✕
                </button>
            </div>
            {children}
        </div>
    </div>
);

const MerchantForm = ({ initial = {}, onSubmit, loading }) => {
    const [form, setForm] = useState({
        merchant_name: initial.merchant_name || "",
        revenue: initial.revenue || "",
        transactions: initial.transactions || "",
        avg_ticket: initial.avg_ticket || "",
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="space-y-4"
        >
            <Input label="Merchant Name" name="merchant_name" value={form.merchant_name} onChange={handleChange} />
            <Input label="Revenue" name="revenue" type="number" value={form.revenue} onChange={handleChange} />
            <Input label="Transactions" name="transactions" type="number" value={form.transactions} onChange={handleChange} />
            <Input label="Avg Ticket" name="avg_ticket" type="number" value={form.avg_ticket} onChange={handleChange} />

            <Submit loading={loading} />
        </form>
    );
};

const TransactionForm = ({ onSubmit, loading }) => {
    const [form, setForm] = useState({
        reference: "",
        amount: "",
        status: "Success",
        transaction_date: "",
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="space-y-4"
        >
            <Input label="Reference" name="reference" value={form.reference}
                onChange={(e) => setForm({ ...form, reference: e.target.value })} />

            <Input label="Amount" type="number" name="amount" value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })} />

            <Select
                label="Status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                options={["Success", "Failed"]}
            />

            <Input
                label="Transaction Date"
                type="date"
                value={form.transaction_date}
                onChange={(e) =>
                    setForm({ ...form, transaction_date: e.target.value })
                }
            />

            <Submit loading={loading} />
        </form>
    );
};

const SettlementForm = ({ initial = {}, onSubmit, loading }) => {
    const [form, setForm] = useState({
        settlement_id: initial.settlement_id || "",
        merchant_name: initial.merchant_name || "",
        amount: initial.amount || "",
        method: initial.method || "Bank Transfer",
        status: initial.status || "Pending",
        date: initial.date || "",
    });


    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="space-y-4"
        >
            <Input label="Settlement ID" value={form.settlement_id}
                onChange={(e) => setForm({ ...form, settlement_id: e.target.value })} />

            <Input label="Merchant Name" value={form.merchant_name}
                onChange={(e) => setForm({ ...form, merchant_name: e.target.value })} />

            <Input label="Amount" type="number" value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })} />

            <Select
                label="Status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                options={["Pending", "Success", "Failed"]}
            />

            <Input label="Date" type="date" value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })} />

            <Submit loading={loading} />
        </form>
    );
};

const Input = ({ label, ...props }) => (
    <div>
        <label className="text-xs text-gray-500">{label}</label>
        <input
            {...props}
            className="w-full border rounded-md px-3 py-2 text-sm"
            required
        />
    </div>
);

const Select = ({ label, options, ...props }) => (
    <div>
        <label className="text-xs text-gray-500">{label}</label>
        <select
            {...props}
            className="w-full border rounded-md px-3 py-2 text-sm"
        >
            {options.map((o) => (
                <option key={o}>{o}</option>
            ))}
        </select>
    </div>
);

const Submit = ({ loading }) => (
    <button
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-2 rounded-md mt-4"
    >
        {loading ? "Saving..." : "Save"}
    </button>
);


/* ======================================================
   DATA (SAFE DEFAULTS)
====================================================== */

const EMPTY_REVENUE = {
    summary: { gross: 0, net: 0, refunds: 0, transactions: 0 },
    trends: {
        monthly: { labels: [], gross: [], net: [], refunds: [], transactions: [] },
        daily: { labels: [], gross: [], net: [], refunds: [], transactions: [] },
    },
    breakdown: { payments: 0, subscriptions: 0, fees: 0 },
    payouts: [],
    settlements: [],
    merchants: [],
    transactions: [],
};

