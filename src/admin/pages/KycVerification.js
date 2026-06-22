// src/admin/pages/KycVerification.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
    ShieldCheck,
    Search,
    Filter,
    Eye,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Clock,
    MapPin,

    Mail,
    Phone,
    Loader2,
    X,
} from "lucide-react";
// import Highcharts from "highcharts";
// import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import adminKycService from "../../services/adminKycService";

import HC_more from "highcharts/highcharts-more";
import HC_solidGauge from "highcharts/modules/solid-gauge";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";

if (typeof HC_more === "function") HC_more(Highcharts);
else if (HC_more?.default) HC_more.default(Highcharts);

if (typeof HC_solidGauge === "function") HC_solidGauge(Highcharts);
else if (HC_solidGauge?.default) HC_solidGauge.default(Highcharts);


/*
  KycVerification.jsx
  - Admin KYC module (Philippines-focused)
  - Features:
    • Top KYC summary cards
    • Top KYC Analytics charts (KYC Status, Risk Level, KYC Submissions, Pending KYC)
    • Filters (status, risk, date, search)
    • KYC requests table
    • Detail drawer with:
        - Basic info
        - Documents list
        - Risk & internal notes
        - Timeline / audit events
        - Status change actions (Approve / Reject / More Info)
  - Works with dummy data but is API-ready (USE_API toggle + placeholder endpoints)
  - Styling: TailwindCSS, same style family as Documents.jsx
*/

function generateDummyKyc(count = 10) {
    const statuses = ["pending", "approved", "rejected", "more_info"];
    const risks = ["low", "medium", "high"];
    const cities = ["Quezon City", "Makati", "Cebu City", "Davao City", "Pasig"];

    const businesses = [
        "Juan's Sari-Sari Store",
        "Luzon Tech Solutions",
        "Cebu Snack Corner",
        "Makati Coffee Hub",
        "Davao Fresh Mart",
    ];

    const legalNames = [
        "Juan Dela Cruz Trading",
        "Luzon Tech OPC",
        "Cebu Snack Corner Food Services",
        "Makati Coffee Hub Inc.",
        "Davao Fresh Mart Retail Corp.",
    ];

    const owners = [
        "Juan Dela Cruz",
        "Maria Santos",
        "Pedro Reyes",
        "Ana Dizon",
        "Carlos Garcia",
    ];

    const now = new Date();
    return Array.from({ length: count }).map((_, i) => {
        const created = new Date(now);
        created.setDate(created.getDate() - (i * 2 + 1));
        const updated = new Date(created);
        updated.setHours(updated.getHours() + (i % 6) * 3);

        const status = statuses[i % statuses.length];
        const risk = risks[i % risks.length];

        const businessName = businesses[i % businesses.length];
        const legalEntity = legalNames[i % legalNames.length];
        const owner = owners[i % owners.length];

        const historyBase = [
            {
                ts: created.toISOString(),
                actor: "system",
                action: "submitted",
                note: "KYC form submitted by merchant",
            },
        ];

        const extraEvents = [];
        if (status === "approved") {
            extraEvents.push({
                ts: updated.toISOString(),
                actor: "admin@perkyyy.com",
                action: "approved",
                note: "Verified documents (DTI, Mayor's Permit, BIR 2303)",
            });
        } else if (status === "rejected") {
            extraEvents.push({
                ts: updated.toISOString(),
                actor: "admin@perkyyy.com",
                action: "rejected",
                note: "BIR 2303 not matching TIN; resubmission required.",
            });
        } else if (status === "more_info") {
            extraEvents.push({
                ts: updated.toISOString(),
                actor: "compliance@perkyyy.com",
                action: "more_info",
                note: "Need clearer copy of Mayor's Permit.",
            });
        }

        return {
            id: 1000 + i,
            businessName,
            legalEntityName: legalEntity,
            ownerName: owner,
            email: `merchant${i + 1}@example.ph`,
            phone: `+63 9${Math.floor(100000000 + Math.random() * 899999999)}`,
            city: cities[i % cities.length],
            status,
            riskLevel: risk,
            submittedAt: created.toISOString(),
            updatedAt: updated.toISOString(),
            // In real app: store actual URLs (S3/CDN)
            documents: [
                {
                    type: "DTI Certificate",
                    uploadedAt: created.toISOString(),
                    status: "uploaded",
                    url: "#",
                },
                {
                    type: "Mayor's Permit",
                    uploadedAt: created.toISOString(),
                    status: "uploaded",
                    url: "#",
                },
                {
                    type: "BIR 2303",
                    uploadedAt: created.toISOString(),
                    status: "uploaded",
                    url: "#",
                },
                {
                    type: "Owner Valid ID",
                    uploadedAt: created.toISOString(),
                    status: "uploaded",
                    url: "#",
                },
            ],
            history: [...historyBase, ...extraEvents],
            internalNotes:
                status === "approved"
                    ? "Verified against public registry; low risk."
                    : "",
        };
    });
}

function formatDate(ts) {
    if (!ts) return "-";
    const d = new Date(ts);
    return d.toLocaleString("en-PH", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function statusBadge(status) {
    switch (status) {
        case "approved":
            return "bg-green-100 text-green-700";
        case "rejected":
            return "bg-red-100 text-red-700";
        case "more_info":
            return "bg-amber-100 text-amber-700";
        default:
            return "bg-blue-100 text-blue-700";
    }
}

function riskBadge(risk) {
    switch (risk) {
        case "high":
            return "bg-red-100 text-red-700";
        case "medium":
            return "bg-amber-100 text-amber-700";
        default:
            return "bg-emerald-100 text-emerald-700";
    }
}

export default function KycVerification() {
    const [kycList, setKycList] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate("");
    const [stats, setStats] = useState({});
    const [statusDist, setStatusDist] = useState([]);
    const [riskDist, setRiskDist] = useState([]);
    const [timeline, setTimeline] = useState([]);
    const [aging, setAging] = useState({});
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    // filters
    const [q, setQ] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [riskFilter, setRiskFilter] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    // pagination
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const [
                    statsRes,
                    statusRes,
                    riskRes,
                    timelineRes,
                    agingRes,
                ] = await Promise.all([
                    adminKycService.getDashboardStats(),
                    adminKycService.getStatusDistribution(),
                    adminKycService.getRiskBreakdown(),
                    adminKycService.getSubmissionsOverTime(),
                    adminKycService.getPendingAging(),
                ]);

                setStats(statsRes);
                setStatusDist(statusRes);
                setRiskDist(riskRes);
                setTimeline(timelineRes);
                setAging(agingRes);
            } catch (err) {
                console.error("Dashboard load failed", err);
            }
        }

        loadDashboard();
    }, []);

    useEffect(() => {
        async function loadKycList() {
            setLoading(true);
            try {
                const res = await adminKycService.getKycList({
                    search: q,
                    status: statusFilter,
                    risk_level: riskFilter,
                    page,
                    per_page: pageSize,
                });

                setKycList(res.data || []);

                setTotalPages(res.meta?.total_pages || 1);
                setTotalRecords(res.meta?.total_count || 0);

                console.log("Current Page:", res.meta?.current_page);
                console.log("Total Pages:", res.meta?.total_pages);
                console.log("📦 FULL RESPONSE", res);
                console.log("📦 META", res.meta);

            } catch (err) {
                console.error("❌ Failed to load KYC list", err);
                setKycList([]);
            } finally {
                setLoading(false);
            }
        }

        loadKycList();
    }, [q, statusFilter, riskFilter, page, pageSize]);


    // useEffect(() => {
    //     let mounted = true;
    //     async function load() {
    //         setLoading(true);
    //         try {
    //             if (USE_API) {
    //                 const res = await fetch(API_LIST_URL);
    //                 const data = await res.json();
    //                 if (!mounted) return;
    //                 setKycList(Array.isArray(data) ? data : data.items || []);
    //             } else {
    //                 const dummy = generateDummyKyc(14);
    //                 if (mounted) setKycList(dummy);
    //             }
    //         } catch (err) {
    //             console.error("Failed to load KYC requests", err);
    //             if (mounted) setKycList([]);
    //         } finally {
    //             if (mounted) setLoading(false);
    //         }
    //     }
    //     load();
    //     return () => {
    //         mounted = false;
    //     };
    // }, []);

    const total = stats.total || 0;
    const pendingCount = stats.pending || 0;
    const approvedCount = stats.approved || 0;
    const rejectedCount = stats.rejected || 0;
    const moreInfoCount = stats.more_info || 0;


    const filtered = useMemo(() => {
        const search = q.trim().toLowerCase();

        return kycList.filter((k) => {
            if (statusFilter && k.status !== statusFilter) return false;
            if (riskFilter && k.risk_level !== riskFilter) return false;

            if (search) {
                const haystack = `
        ${k.business_name}
        ${k.owner_name || ""}
        ${k.email || ""}
        ${k.phone || ""}
      `.toLowerCase();

                if (!haystack.includes(search)) return false;
            }

            return true;
        });
    }, [kycList, q, statusFilter, riskFilter]);


    const paginated = filtered;
    console.log("Current Page:", page);
    console.log("Records:", filtered.length);
    console.log("Total Pages:", totalPages);
    const resetFilters = () => {
        setQ("");
        setStatusFilter("");
        setRiskFilter("");
        setFromDate("");
        setToDate("");
        setPage(1);
    };

    const kycSparklineTotal = [
        { value: total },
        { value: total - 2 },
        { value: total + 3 },
        { value: total - 1 },
    ];

    const kycSparklinePending = [
        { value: pendingCount },
        { value: pendingCount + 1 },
        { value: pendingCount - 1 },
        { value: pendingCount + 2 },
    ];

    const kycSparklineApproved = [
        { value: approvedCount - 1 },
        { value: approvedCount },
        { value: approvedCount + 2 },
        { value: approvedCount - 2 },
    ];

    const kycSparklineRejected = [
        { value: rejectedCount + moreInfoCount },
        { value: rejectedCount + moreInfoCount - 1 },
        { value: rejectedCount + moreInfoCount + 1 },
        { value: rejectedCount + moreInfoCount - 2 },
    ];



    const kycStatusOptions = {
        chart: { type: "pie", height: 350 },
        title: { text: "KYC Status Distribution" },
        plotOptions: {
            pie: {
                innerSize: "60%",
                dataLabels: { enabled: true, format: "<b>{point.name}</b>: {point.y}" },
            },
        },
        colors: ["#6366f1", "#10b981", "#ef4444", "#f59e0b"],
        series: [{
            data: statusDist.map(s => ({
                name: s.status,
                y: s.count
            }))
        }]
        ,
        credits: { enabled: false },
    };
    const riskChartOptions = {
        chart: { type: "column", height: 350 },
        title: { text: "Risk Level Breakdown" },
        xAxis: { categories: ["Low", "Medium", "High"] },
        yAxis: { title: { text: "Merchants" } },
        colors: ["#10b981"],
        series: [{
            data: riskDist.map(r => r.count)
        }]
        ,
        credits: { enabled: false },
    };

    const submissionsOverTime = () => {
        const map = {};
        kycList.forEach((k) => {
            const date = new Date(k.submittedAt).toLocaleDateString("en-PH", {
                month: "short",
                day: "numeric",
            });
            map[date] = (map[date] || 0) + 1;
        });

        return {
            categories: Object.keys(map),
            values: Object.values(map),
        };
    };

    const submissionData = submissionsOverTime();

    // Make values more wave-like
    const waveValues = submissionData.values.map((val, i) => {
        // Create smooth up-down waves even if data is flat
        const prev = submissionData.values[i - 1] || val;
        const next = submissionData.values[i + 1] || val;

        const mid = Math.round((val + prev + next) / 3);

        // Add small natural fluctuations
        const wave = [
            val,
            Math.max(1, val + Math.round(Math.random() * 3 - 1)), // up or down a little
            Math.max(1, mid + Math.round(Math.random() * 4 - 2)), // more variation
        ];

        return wave;
    }).flat(); // flatten nested arrays (turn into a long wave)

    const kycTimelineOptions = {
        chart: { type: "areaspline", height: 370 },

        title: { text: "KYC Submissions Over Time" },

        xAxis: { categories: timeline.map(t => t.date) },

        yAxis: {
            title: { text: "Submissions" },
        },

        colors: ["#3b82f6"],

        series: [{ data: timeline.map(t => t.count) }],

        credits: { enabled: false },

        tooltip: {
            shared: true,
            valueSuffix: " submissions",
        },

        plotOptions: {
            areaspline: { animation: true },
        },
    };

    const agingOptions = {
        chart: { type: "column", height: 370 },
        title: { text: "Pending KYC Aging" },
        xAxis: { categories: Object.keys(aging) },
        series: [{
            data: Object.values(aging)
        }]
        ,
        credits: { enabled: false },
    };


    return (
        <div className="w-full">
            {/* header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-3">
                        <ShieldCheck className="text-indigo-600" /> KYC Verification
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">
                        Review and approve merchant KYC for the Philippines loyalty platform.
                    </p>
                </div>
            </div>

            {/* top summary cards */}
            {/* Top KYC Summary Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Total KYC Requests */}
                <div className="bg-gradient-to-br from-[#6C4AE5] to-[#9D7BFF] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Total KYC Requests</p>
                            <p className="text-3xl font-bold text-white">{total}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <ShieldCheck className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        Includes all merchant verification requests
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={kycSparklineTotal}>
                                <Area type="monotone" dataKey="value" stroke="#ffffff" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pending Verification */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Pending Verification</p>
                            <p className="text-3xl font-bold text-white">{pendingCount}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <Clock className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        Merchants waiting for review
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={kycSparklinePending}>
                                <Area type="monotone" dataKey="value" stroke="#ffffff" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Approved Merchants */}
                <div className="bg-gradient-to-br from-[#10B981] to-[#34D399] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Approved Merchants</p>
                            <p className="text-3xl font-bold text-white">{approvedCount}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <CheckCircle2 className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        Fully verified business accounts
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={kycSparklineApproved}>
                                <Area type="monotone" dataKey="value" stroke="#ffffff" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Rejected / More Info */}
                <div className="bg-gradient-to-br from-[#EF4444] to-[#F87171] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Rejected / More Info</p>
                            <p className="text-3xl font-bold text-white">{rejectedCount + moreInfoCount}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <AlertTriangle className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">
                        {rejectedCount} rejected, {moreInfoCount} require follow-up
                    </p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={kycSparklineRejected}>
                                <Area type="monotone" dataKey="value" stroke="#ffffff" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </section>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                {/* Donut Chart */}
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={kycStatusOptions} />
                </div>

                {/* Risk Chart */}
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={riskChartOptions} />
                </div>

                {/* Submission Timeline */}
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={kycTimelineOptions} />
                </div>

                {/* Aging Analysis */}
                <div className="bg-white p-5 rounded-xl shadow border">
                    <HighchartsReact highcharts={Highcharts} options={agingOptions} />
                </div>

            </div>


            {/* filters */}
            <div className="bg-white p-4 rounded-xl shadow mb-6 border">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Filter className="w-4 h-4" />
                        Filters
                    </div>
                    <button
                        onClick={resetFilters}
                        className="text-xs text-gray-500 hover:text-gray-700"
                    >
                        Reset
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="col-span-1 md:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                            <input
                                value={q}
                                onChange={(e) => {
                                    setQ(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Search by business, owner, email or phone"
                                className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <select
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value || "");
                                setPage(1);
                            }}
                            className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm"
                        >
                            <option value="">All statuses</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                            <option value="more_info">More Info Required</option>
                        </select>
                    </div>

                    <div>
                        <select
                            value={riskFilter}
                            onChange={(e) => {
                                setRiskFilter(e.target.value || "");
                                setPage(1);
                            }}
                            className="w-full py-2 px-3 rounded-lg border border-gray-200 text-sm"
                        >
                            <option value="">All risk levels</option>
                            <option value="low">Low Risk</option>
                            <option value="medium">Medium Risk</option>
                            <option value="high">High Risk</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* table */}
            <div className="bg-white border rounded-xl shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs text-gray-700 uppercase tracking-wide">
                        <tr>
                            <th className="px-4 py-3">Business</th>
                            <th className="px-4 py-3">Owner / Contact</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Risk</th>
                            <th className="px-4 py-3">Submitted</th>
                            <th className="px-4 py-3">Updated</th>
                            <th className="px-4 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="py-6 text-center text-gray-500">
                                    <div className="flex items-center justify-center gap-2">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Loading KYC requests...
                                    </div>
                                </td>
                            </tr>
                        ) : paginated.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="py-6 text-center text-gray-500">
                                    No KYC requests found for the selected filters.
                                </td>
                            </tr>
                        ) : (
                            paginated.map((k) => (
                                <tr
                                    key={k.id}
                                    className="border-t hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-4 py-3">
                                        <div className="font-medium text-gray-900">
                                            {k.business_name}
                                        </div>
                                        {/* <div className="text-xs text-gray-500 flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {k.city}
                                        </div> */}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="text-gray-900 text-sm">
                                                {k.ownerName || "-"}
                                            </span>
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Mail className="w-3 h-3" />
                                                {k.email || "-"}
                                            </span>
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Phone className="w-3 h-3" />
                                                {k.phone || "-"}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${statusBadge(
                                                k.status
                                            )}`}
                                        >
                                            {k.status === "pending" && (
                                                <Clock className="w-3 h-3" />
                                            )}
                                            {k.status === "approved" && (
                                                <CheckCircle2 className="w-3 h-3" />
                                            )}
                                            {k.status === "rejected" && (
                                                <XCircle className="w-3 h-3" />
                                            )}
                                            {k.status === "more_info" && (
                                                <AlertTriangle className="w-3 h-3" />
                                            )}
                                            <span className="capitalize">{k.status || "-"}</span>
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center text-xs px-2 py-1 rounded-full font-medium ${riskBadge(
                                                k.riskLevel
                                            )}`}
                                        >
                                            <ShieldCheck className="w-3 h-3 mr-1" />
                                            <span className="capitalize">{k.riskLevel || "-"}</span>
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-gray-600">
                                        {formatDate(k.submitted_at)}
                                    </td>
                                    <td className="px-4 py-3 text-xs text-gray-600">
                                        {formatDate(k.updated_at)}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <button
                                            onClick={() => navigate(`/admin/kyc/${k.id}`)}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-full border border-gray-300 hover:bg-gray-50"
                                        >
                                            <Eye className="w-3 h-3" />
                                            Review
                                        </button>

                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* pagination */}
            <div className="my-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
                <span className="text-gray-600">
                    Showing{" "}
                    <strong>
                        {filtered.length === 0
                            ? 0
                            : (page - 1) * pageSize + 1}
                    </strong>
                    –
                    <strong>
                        {Math.min(page * pageSize, filtered.length)}
                    </strong>{" "}
                   of <strong>{totalRecords}</strong> KYC requests
                </span>
                <div className="flex items-center gap-2">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Prev
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 rounded ${page === i + 1
                                ? "bg-indigo-600 text-white"
                                : "border"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <button
  disabled={page === totalPages}
  onClick={() => {
    console.log("Next Clicked");
    setPage((p) => Math.min(totalPages, p + 1));
  }}
>
  Next
</button>
                    <select
                        value={pageSize}
                        onChange={(e) => {
                            setPageSize(Number(e.target.value));
                            setPage(1);
                        }}
                        className="ml-2 px-2 py-1 border rounded text-xs"
                    >
                        <option value={5}>5 / page</option>
                        <option value={10}>10 / page</option>
                        <option value={20}>20 / page</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
