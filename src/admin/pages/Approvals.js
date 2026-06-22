// File: src/admin/pages/Approvals.jsx
// Full Approvals Dashboard (Option B - Recommended)
// Tailwind CSS assumed. Uses Recharts (ComposedChart, AreaChart, PieChart, BarChart) and react-icons.
// UI-only / backend-ready placeholders included (replace fetchApprovals* with real API calls).

import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  FiSearch,
  FiDownload,
  FiCheckCircle,
  FiXCircle,
  FiFileText,
  FiClock,
  FiFilter,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { ResponsiveContainer, ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Area, Bar, PieChart, Pie, Cell, AreaChart } from "recharts";

import adminApprovalService from "../../services/adminApprovalService";
import { useToast } from "../../components/Toast/toastContext";

/* ----------------------------
   Dummy dataset generators
   ----------------------------*/
const genDate = (daysBack = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysBack);
  return d.toISOString().slice(0, 10);
};

// sample approval items (mix of merchants, users, kyc, programs, stamps)
const DUMMY_APPROVALS = new Array(48).fill(0).map((_, i) => {
  const types = ["merchant", "user", "kyc", "program", "stamp_rule"];
  const type = types[i % types.length];
  return {
    id: 4000 + i,
    type,
    title:
      type === "merchant"
        ? `Merchant onboarding — ${["Tech World", "TasteHub", "DailyMart", "Studio 9", "FitZone"][i % 5]}`
        : type === "user"
          ? `User signup — user${i}@example.com`
          : type === "kyc"
            ? `KYC document — user${i}@example.com`
            : type === "program"
              ? `Program approval — Loyalty Campaign ${i}`
              : `Stamp rule — Buy 5 Get 1 ${i}`,
    submittedBy: ["Amit Singh", "Priya Rao", "Suresh B", "Nisha K", "Ravi G"][i % 5],
    submittedAt: genDate(i % 30),
    status: "pending", // pending | approved | rejected
    details: {
      business_name: `Business ${i}`,
      owner: ["Amit", "Priya", "Suresh", "Nisha", "Ravi"][i % 5],
      email: `entity${i}@example.com`,
      phone: `98${String(100000 + i).slice(1)}`,
      kycDocs: i % 3 === 0 ? ["id_front.jpg", "id_back.jpg"] : [],
      programSummary: "Discount 10% for first-time customers",
      stampRule: "Collect 5 stamps to redeem 1 free coffee",
      riskScore: Math.floor(Math.random() * 100),
      notes: "Submitted via merchant portal",
    },
  };
});

/* ----------------------------
   Small UI subcomponents
   ----------------------------*/
function Badge({ children, className = "" }) {
  return <span className={`px-2 py-1 text-xs rounded-full ${className}`}>{children}</span>;
}

function ApproveRejectActions({ onApprove, onReject }) {
  return (
    <div className="flex gap-2">
      <button onClick={onApprove} className="px-3 py-1 bg-green-600 text-white rounded">Approve</button>
      <button onClick={onReject} className="px-3 py-1 bg-red-600 text-white rounded">Reject</button>
    </div>
  );
}

/* ----------------------------
   Main Approvals Page
   ----------------------------*/
export default function Approvals() {
  // data + loading
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  // filters
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // pending, approved, rejected, all
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  // backend analytics (same pattern as Sessions.jsx)
  const [trendData, setTrendData] = useState({});
  const [summary, setSummary] = useState({});
  const [breakdown, setBreakdown] = useState({});

  // selection, pagination, drawer
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [selectedItem, setSelectedItem] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const getCurrentUserId = () => {
    try {
      const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
      console.log("👤 currentUser:", user);
      return user?.id || null;
    } catch (err) {
      console.error("❌ Failed to parse currentUser", err);
      return null;
    }
  };


  const fetchApprovalsData = async () => {
    const userId = getCurrentUserId();
    if (!userId) return;

    setLoading(true);

    try {
      const results = await Promise.allSettled([
        adminApprovalService.getApprovals({
          status: statusFilter !== "all" ? statusFilter : undefined,
          user_id: userId,
        }),
        adminApprovalService.getApprovalTrend({ user_id: userId }),
        adminApprovalService.getApprovalSummary({ user_id: userId }),
        adminApprovalService.getApprovalBreakdown({ user_id: userId }),
      ]);

      const [
        approvalsRes,
        trendRes,
        summaryRes,
        breakdownRes,
      ] = results;

      // ✅ approvals list (MOST IMPORTANT)
      if (approvalsRes.status === "fulfilled") {
        console.log("Approvals Response:", approvalsRes.value);

        const approvals =
          approvalsRes.value?.data ||
          approvalsRes.value?.approvals ||
          approvalsRes.value ||
          [];

        const normalized = approvals.map((row) => ({
          id: row.id,
          title: row.title || row.name || `Approval #${row.id}`,
          type: row.type || "approval",
          submittedBy: row.submitted_by || row.user_name || "N/A",
          submittedAt: row.submitted_at?.slice(0, 10) || "",
          status: row.status || "pending",
          details: {
            riskScore: row.risk ?? 0,
            email: row.email || "",
          },
        }));

        setItems(normalized);
        showToast("Approvals loaded successfully", "success");
      } else {
        console.error("Approvals API Failed:", approvalsRes.reason);
        showToast("Failed to load approvals", "error");
      }
      if (approvalsRes.status === "fulfilled") {
        setItems(normalized);
        showToast("Approvals loaded successfully", "success");
      } else {
        showToast("Failed to load approvals", "error");
      }
      // charts (optional)
      if (trendRes.status === "fulfilled") setTrendData(trendRes.value);
      if (summaryRes.status === "fulfilled") setSummary(summaryRes.value);
      if (breakdownRes.status === "fulfilled") setBreakdown(breakdownRes.value);

    } catch (err) {
      console.error("❌ [Approvals] unexpected error", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    console.log("🖥️ [Approvals] items used for render:", items);
  }, [items]);




  const didFetchRef = useRef(false);

  useEffect(() => {
    if (didFetchRef.current) return;
    didFetchRef.current = true;
    fetchApprovalsData();
  }, []);


  const approveItem = async (item) => {
    try {
      const userId = getCurrentUserId();

      if (!userId) {
        showToast("User not found. Please login again", "error");
        return;
      }

      const res = await adminApprovalService.approveRequest({
        approval_id: item.id,
        user_id: userId,
      });

      showToast(res?.message || "Approved successfully ✅", "success");

      // update UI
      setItems(prev =>
        prev.map(i =>
          i.id === item.id ? { ...i, status: "approved" } : i
        )
      );

    } catch (err) {
      console.error("❌ Approve failed", err);
      showToast("Failed to approve ❌", "error");
    }
  };


  const rejectItem = async (item, note = "") => {
    try {
      const userId = getCurrentUserId();
      if (!userId) {
        showToast("User not found", "error");
        return;
      }

      const res = await adminApprovalService.rejectRequest({
        approval_id: item.id,
        user_id: userId,
      });

      showToast(res?.message || "Rejected successfully ❌", "success");

      setItems(prev =>
        prev.map(i =>
          i.id === item.id ? { ...i, status: "rejected" } : i
        )
      );

    } catch (err) {
      console.error("❌ Reject failed", err);
      showToast("Failed to reject ❌", "error");
    }
  };



  const typeBreakdown = useMemo(() => {
    const map = {};
    items.forEach((it) => {
      map[it.type] = (map[it.type] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [items]);

  const statusBreakdown = [
    {
      name: "Pending",
      value: breakdown.pending || 0,
      color: "#FBBF24",
    },
    {
      name: "Approved",
      value: breakdown.approved || 0,
      color: "#22C55E",
    },
    {
      name: "Rejected",
      value: breakdown.rejected || 0,
      color: "#EF4444",
    },
  ];

  useEffect(() => { setPage(1); setSelectedIds(new Set()); }, [query, statusFilter, dateFrom, dateTo]);


  /* ---------- Filtering / Pagination ---------- */
  const filtered = useMemo(() => {
    let data = [...items];

    if (query) {
      const q = query.toLowerCase();
      data = data.filter(i =>
        (i.title +
          i.submittedBy +
          (i.details?.business_name || "") +
          (i.details?.email || "")
        )
          .toLowerCase()
          .includes(q)
      );
    }

    if (statusFilter !== "all") {
      data = data.filter(i => i.status === statusFilter);
    }

    if (dateFrom) {
      data = data.filter(i => i.submittedAt >= dateFrom);
    }

    if (dateTo) {
      data = data.filter(i => i.submittedAt <= dateTo);
    }

    return data;
  }, [items, query, statusFilter, dateFrom, dateTo]);


  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [totalPages, page]);

  /* ---------- Selection helpers ---------- */
  const toggleSelect = (id) => {
    setSelectedIds(s => {
      const copy = new Set(s);
      copy.has(id) ? copy.delete(id) : copy.add(id);
      return copy;
    });
  };
  const selectAllPage = () => {
    setSelectedIds(s => {
      const copy = new Set(s);
      pageRows.forEach(r => copy.add(r.id));
      return copy;
    });
  };
  const clearSelection = () => setSelectedIds(new Set());
  const isAllPageSelected = pageRows.length > 0 && pageRows.every(r => selectedIds.has(r.id));

  /* ---------- Approve / Reject Actions (UI-only - wire to API) ---------- */
  // const approveItem = (item, note = "") => {
  //   setItems(prev => prev.map(i => i.id === item.id ? { ...i, status: "approved", adminNote: note } : i));
  //   setSelectedItem(null);
  //   setSelectedIds(s => { const copy = new Set(s); copy.delete(item.id); return copy; });
  // };
  // const rejectItem = (item, note = "") => {
  //   setItems(prev => prev.map(i => i.id === item.id ? { ...i, status: "rejected", adminNote: note } : i));
  //   setSelectedItem(null);
  //   setSelectedIds(s => { const copy = new Set(s); copy.delete(item.id); return copy; });
  // };

  const bulkApprove = () => {
    setItems(prev => prev.map(i => selectedIds.has(i.id) ? { ...i, status: "approved" } : i));
    setSelectedIds(new Set());
  };
  const bulkReject = () => {
    setItems(prev => prev.map(i => selectedIds.has(i.id) ? { ...i, status: "rejected" } : i));
    setSelectedIds(new Set());
  };

  /* ---------- CSV Export ---------- */
  // const exportCSV = () => {
  //   const header = ['id', 'type', 'title', 'submittedBy', 'submittedAt', 'status', 'details'];
  //   const data = filtered.map(it => header.map(h => {
  //     const v = h === 'details' ? JSON.stringify(it.details) : (it[h] ?? '');
  //     return typeof v === 'string' && v.includes(',') ? `"${v.replace(/"/g, '""')}"` : v;
  //   }).join(','));
  //   const csv = [header.join(','), ...data].join('\n');
  //   const blob = new Blob([csv], { type: 'text/csv' });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = `approvals_all.csv`;
  //   URL.revokeObjectURL(url);
  // };

  const exportCSV = () => {
    try {
      if (!filtered.length) {
        showToast("No data to export", "error");
        return;
      }

      const header = [
        "ID",
        "Type",
        "Title",
        "Submitted By",
        "Submitted At",
        "Status",
        "Risk Score"
      ];

      const rows = filtered.map(item => [
        item.id,
        item.type,
        item.title,
        item.submittedBy,
        item.submittedAt,
        item.status,
        item.details?.riskScore || 0
      ]);

      const csvContent = [
        header.join(","),
        ...rows.map(row =>
          row.map(val =>
            `"${String(val).replace(/"/g, '""')}"`
          ).join(",")
        )
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "approvals.csv");

      document.body.appendChild(link);
      link.click();                     // ✅ IMPORTANT
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      showToast("CSV downloaded successfully ✅", "success");

    } catch (err) {
      console.error("❌ CSV export failed", err);
      showToast("Failed to export CSV ❌", "error");
    }
  };
  /* ---------- Chart datasets (ComposedChart + Area) ---------- */
  const approvalTrendData = useMemo(() => {
    return Object.entries(trendData || {}).map(
      ([date, count]) => ({
        date,
        submissions: count,
        approved: count,
      })
    );
  }, [trendData]);
  console.log("Trend Data:", trendData);
  console.log("Summary:", summary);
  console.log("Breakdown:", breakdown);

  // 14-day sparkline data for cards
  const pendingTrend = approvalTrendData.map(d => ({ revenue: d.submissions }));
  const approvedTrend = approvalTrendData.map(d => ({ revenue: d.approved }));
  const rejectedTrend = approvalTrendData.map(d => ({ revenue: Math.round(d.submissions * 0.3) }));
  const totalTrend = approvalTrendData.map(d => ({ revenue: d.submissions + d.approved }));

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

  const COLORS = ["#0B61FF", "#EC3186", "#FFB020", "#22C55E", "#F97316"];

  /* ---------- Render ---------- */
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-extrabold">Approvals</h1>
          <p className="text-gray-600 mt-1">Review and action pending merchant, user, KYC, program and stamp-rule approvals.</p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 border rounded bg-white">
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      {/* Top summary cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <TopCard
          title="Total Submissions"
          value={summary.total || 0}
          subtitle="All pending & processed"
          icon={<FiFileText className="w-6 h-6 text-white" />}
          gradientClass="bg-gradient-to-br from-[#0B61FF] to-[#00f7ffff]"
          sparkData={totalTrend}
        />
        
        <TopCard
          title="Pending Approvals"
          value={summary.pending || 0}
          subtitle="Awaiting admin action"
          icon={<FiClock className="w-6 h-6 text-white" />}
          gradientClass="bg-gradient-to-br from-[#FBBF24] to-[#ffd500ff]"
          sparkData={pendingTrend}
        />

        <TopCard
          title="Approved"
          value={summary.approved || 0}
          subtitle="Processed approvals"
          icon={<FiCheckCircle className="w-6 h-6 text-white" />}
          gradientClass="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5]"
          sparkData={approvedTrend}
        />

        <TopCard
          title="Rejected"
          value={summary.rejected || 0}
          subtitle="Declined items"
          icon={<FiXCircle className="w-6 h-6 text-white" />}
          gradientClass="bg-gradient-to-br from-[#EF4444] to-[#ff9d00ff]"
          sparkData={rejectedTrend}
        />



      </section>

      {/* Tab content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left: Approval trend (ComposedChart) */}
        <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">Approval Trend</h3>
            <div className="text-sm text-gray-500">Last 14 days</div>
          </div>

          <div style={{ height: 260 }} className="bg-[#fff8f9] rounded p-2">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={approvalTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                {/* Area = submissions trend */}
                <Area type="monotone" dataKey="submissions" fill="#EC3186" fillOpacity={0.18} stroke="#EC3186" strokeWidth={1.5} />
                {/* Bars = approved counts */}
                <Bar dataKey="approved" barSize={18} fill="#22C55E" radius={[6, 6, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-3 bg-gray-50 rounded text-center">
              <div className="text-sm text-gray-500">Submissions (14d)</div>
              <div className="text-xl font-bold">{approvalTrendData.reduce((s, d) => s + d.submissions, 0)}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded text-center">
              <div className="text-sm text-gray-500">Approvals (14d)</div>
              <div className="text-xl font-bold">{approvalTrendData.reduce((s, d) => s + d.approved, 0)}</div>
            </div>
            <div className="p-3 bg-gray-50 rounded text-center">
              <div className="text-sm text-gray-500">Avg approved/day</div>
              <div className="text-xl font-bold">{Math.round(approvalTrendData.reduce((s, d) => s + d.approved, 0) / approvalTrendData.length)}</div>
            </div>
          </div>
        </div>

        {/* Right: Type & Status breakdown (Pie + list) */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">Breakdown</h3>
            <div className="text-sm text-gray-500">By type</div>
          </div>

          <div style={{ height: 240 }} className="flex items-center justify-center">
            <PieChart width={260} height={220}>
              <Pie data={typeBreakdown} dataKey="value" innerRadius={40} outerRadius={90} paddingAngle={4} label>
                {typeBreakdown.map((entry, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          <ul className="mt-3 space-y-2 text-sm">
            {statusBreakdown.map(s => (
              <li key={s.name} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: s.color }}></span>
                  <span>{s.name}</span>
                </div>
                <div className="text-gray-600">{s.value}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filters + table */}
      <div className="bg-white p-4 rounded shadow-sm mb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-2 w-full md:w-1/2">
            <div className="relative flex-1">
              <input value={query} onChange={e => setQuery(e.target.value)} className="w-full px-3 py-2 border rounded pl-10" placeholder="Search approvals by title, submitter or email" />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded">
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="all">All</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="px-3 py-2 border rounded" />
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="px-3 py-2 border rounded" />
            <button onClick={selectAllPage} className="px-3 py-2 border rounded">Select page</button>
            <button onClick={clearSelection} className="px-3 py-2 border rounded">Clear</button>
            <div className="text-sm text-gray-600">Selected: {selectedIds.size}</div>
          </div>
        </div>

        {/* bulk actions */}
        {selectedIds.size > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <button onClick={bulkApprove} className="px-3 py-2 bg-green-600 text-white rounded">Approve Selected</button>
            <button onClick={bulkReject} className="px-3 py-2 bg-red-600 text-white rounded">Reject Selected</button>
          </div>
        )}
      </div>

      <div className="bg-white rounded shadow-sm overflow-auto">
        <table className="w-full min-w-[900px] table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  checked={isAllPageSelected}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedIds(s => {
                        const copy = new Set(s);
                        pageRows.forEach(r => copy.add(r.id));
                        return copy;
                      });
                    } else {
                      setSelectedIds(s => {
                        const copy = new Set(s);
                        pageRows.forEach(r => copy.delete(r.id));
                        return copy;
                      });
                    }
                  }}
                />
              </th>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Submitted By</th>
              <th className="p-3 text-left">Submitted At</th>
              <th className="p-3 text-left">Risk</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {pageRows.map(it => (
              <tr key={it.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-3"><input type="checkbox" checked={selectedIds.has(it.id)} onChange={() => toggleSelect(it.id)} /></td>
                <td className="p-3">{it.id}</td>
                <td className="p-3 font-medium">{it.title}</td>
                <td className="p-3">
                  <Badge className="bg-gray-100 text-gray-800">{it.type}</Badge>
                </td>
                <td className="p-3">{it.submittedBy}</td>
                <td className="p-3">{it.submittedAt}</td>
                <td className="p-3">
                  <div className="text-sm">{it.details.riskScore}</div>
                </td>
                <td className="p-3">
                  {it.status === "pending" && <Badge className="bg-yellow-100 text-yellow-800">pending</Badge>}
                  {it.status === "approved" && <Badge className="bg-green-100 text-green-800">approved</Badge>}
                  {it.status === "rejected" && <Badge className="bg-red-100 text-red-800">rejected</Badge>}
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setSelectedItem(it)} className="px-3 py-1 border rounded text-sm">View</button>
                    <button onClick={() => approveItem(it)} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Approve</button>
                    <button onClick={() => rejectItem(it)} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Reject</button>
                  </div>
                </td>
              </tr>
            ))}

            {pageRows.length === 0 && (
              <tr>
                <td colSpan={9} className="p-6 text-center text-gray-500">No approvals to show</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(1, page - 1))} className="p-2 rounded border" disabled={page === 1}><FiChevronLeft /></button>
          <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>
          <button onClick={() => setPage(Math.min(totalPages, page + 1))} className="p-2 rounded border" disabled={page === totalPages}><FiChevronRight /></button>
        </div>
      </div>

      {/* Detail Drawer */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/30 flex items-end md:items-center justify-center z-50">
          <div className="bg-white w-full md:max-w-3xl rounded-t-lg md:rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold">{selectedItem.title}</h2>
                <div className="text-sm text-gray-600">{selectedItem.submittedBy} • {selectedItem.submittedAt}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelectedItem(null)} className="px-3 py-2 border rounded">Close</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm text-gray-500">Details</h4>
                <div className="text-sm mt-1">
                  <div><strong>Business:</strong> {selectedItem.details.business_name}</div>
                  <div><strong>Owner:</strong> {selectedItem.details.owner}</div>
                  <div><strong>Email:</strong> {selectedItem.details.email}</div>
                  <div><strong>Phone:</strong> {selectedItem.details.phone}</div>
                  <div className="mt-2 text-xs text-gray-500">Notes: {selectedItem.details.notes}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-500">Risk & Documents</h4>
                <div className="text-sm mt-1">
                  <div><strong>Risk score:</strong> {selectedItem.details.riskScore}</div>
                  <div className="mt-2">
                    <strong>KYC docs:</strong>
                    <ul className="mt-2 space-y-1">
                      {selectedItem.details.kycDocs && selectedItem.details.kycDocs.length > 0 ? (
                        selectedItem.details.kycDocs.map((d, i) => <li key={i} className="text-sm">{d}</li>)
                      ) : (
                        <li className="text-sm text-gray-500">No documents attached</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-sm text-gray-500">Admin Note</h4>
              <textarea id="adminNote" className="mt-1 w-full px-3 py-2 border rounded" placeholder="Add comment or reason for approval/rejection"></textarea>
            </div>

            <div className="mt-6 flex gap-2">
              <button onClick={() => {
                const note = document.getElementById('adminNote')?.value || "";
                approveItem(selectedItem, note);
              }} className="px-4 py-2 bg-green-600 text-white rounded">Approve</button>

              <button onClick={() => {
                const note = document.getElementById('adminNote')?.value || "";
                rejectItem(selectedItem, note);
              }} className="px-4 py-2 bg-red-600 text-white rounded">Reject</button>

              <button onClick={() => setSelectedItem(null)} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
