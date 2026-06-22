// File: src/admin/pages/ManageMerchants.jsx
// Full dashboard-level merchant manager (Option C)
// Uses Tailwind CSS and Recharts. UI-only, backend-ready placeholders included.

import React, { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    FiSearch,
    FiDownload,
    FiUsers,
    FiBarChart,
    FiGrid,
    FiGift,
    FiEdit,
    FiTrash2,
    FiChevronLeft,
    FiChevronRight,
    FiMapPin,
    FiClock,
    FiFilter,
    FiChevronDown,
} from "react-icons/fi";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    ComposedChart,
    Area,
    AreaChart,
} from "recharts";
import adminService from "../../services/adminService";

/* ----------------------
   Dummy merchant dataset
   Replace with API data in fetchMerchants()
------------------------*/
const DUMMY_MERCHANTS = new Array(48).fill(0).map((_, i) => ({
    id: 2000 + i,
    business_name: ["Tech World", "TasteHub", "DailyMart", "Studio 9", "FitZone"][i % 5] + ` ${i}`,
    owner_name: ["Amit Singh", "Priya Rao", "Suresh B", "Nisha K", "Ravi G"][i % 5],
    email: `merchant${i}@example.com`,
    phone: `98${String(100000 + i).slice(1)}`,
    industry: ["Retail", "Food & Bev", "Services", "Fitness", "Electronics"][i % 5],
    status: ["active", "pending", "suspended"][i % 3],
    kyc: ["verified", "unverified"][i % 2],
    total_customers: Math.floor(Math.random() * 5000),
    total_txns: Math.floor(Math.random() * 20000),
    created_at: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
    locations: [
        { id: 1, name: "Main branch", city: "Mumbai" },
        { id: 2, name: "Outlet 2", city: "Pune" },
    ].slice(0, (i % 2) + 1),
    active_programs: Math.floor(Math.random() * 5),
    tiers_count: Math.floor(Math.random() * 4),
    loyalty_balance: Math.floor(Math.random() * 100000) / 100,
}));

/* ----------------------
   Small UI subcomponents
------------------------*/
function StatusBadge({ status }) {
    const map = {
        active: "bg-green-100 text-green-800",
        pending: "bg-yellow-100 text-yellow-800",
        suspended: "bg-red-100 text-red-800",
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-800"}`}>{status}</span>;
}

function MerchantActions({ m, onView, onEdit, onSuspend, onDelete }) {
    return (
        <div className="flex items-center gap-2">
            <button onClick={() => onView(m)} title="View" className="p-2 rounded hover:bg-gray-100"><FiUsers /></button>
            <button onClick={() => onEdit(m)} title="Edit" className="p-2 rounded hover:bg-gray-100 text-indigo-600"><FiEdit /></button>
            <button onClick={() => onSuspend(m)} title="Suspend" className="p-2 rounded hover:bg-gray-100 text-yellow-600">S</button>
            <button onClick={() => onDelete(m)} title="Delete" className="p-2 rounded hover:bg-gray-100 text-red-600"><FiTrash2 /></button>
        </div>
    );
}

/* ----------------------
   Main page
------------------------*/
export default function ManageMerchants() {
    // data + loading
    const [merchants, setMerchants] = useState([]);
    const [loading, setLoading] = useState(false);

    // UI state
    const [activeTab, setActiveTab] = useState("overview"); // overview|programs|rewards|loyalty|scan|campaigns|stamps|transactions
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [industry, setIndustry] = useState("all");
    const [page, setPage] = useState(1);
    const pageSize = 10;

    // selection + drawer
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [selectedMerchant, setSelectedMerchant] = useState(null);

    // charts helpers
    const COLORS = ["#0B61FF", "#EC3186", "#FFB020", "#22C55E", "#F97316"];

    useEffect(() => { setPage(1); }, [query, status, industry, activeTab]);

    /* ---------- Backend-ready fetch (swap for API) ---------- */
    /* ------------------------------------------------------------- */
    /* Fetch Merchants (Admin View) */
    /* ------------------------------------------------------------- */
    const fetchMerchants = async () => {
        setLoading(true);

        const merchants = await adminService.getAllMerchants();

        const mapped = merchants.map(m => ({
            id: m.id,
            owner_name: m.email?.split("@")[0] || "N/A",
            business_name: m.business_name || "N/A",
            email: m.email,
            phone_number: m.phone_number || "N/A",
            industry: m.industry || "N/A",
            status: m.status || "pending",
            total_customers: m.total_customers || 0,
            total_txns: m.total_txns || 0,
            created_at: m.created_at?.split("T")[0] || "N/A",
        }));

        setMerchants(mapped);
        console.log("Merchants Loaded",mapped);
        
    }

    useEffect(() => { fetchMerchants(); }, []);

    /* ---------- Filtering / Sorting / Pagination ---------- */
    const filtered = useMemo(() => {
        let data = [...merchants];
        if (query) {
            const q = query.toLowerCase();
            data = data.filter(m => (
                (m.business_name + m.owner_name + m.email + m.industry).toLowerCase().includes(q)
            ));
        }
        if (status !== "all") data = data.filter(m => m.status === status);
        if (industry !== "all") data = data.filter(m => m.industry === industry);
        return data;
    }, [merchants, query, status, industry]);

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

    /* ---------- Actions ---------- */
    const viewMerchant = (m) => setSelectedMerchant(m);
    const editMerchant = (m) => {
        // TODO: navigate to edit screen or open modal
        setSelectedMerchant(m);
    };
    const suspendMerchant = (m) => setMerchants(prev => prev.map(x => x.id === m.id ? { ...x, status: 'suspended' } : x));
    const deleteMerchant = (m) => setMerchants(prev => prev.filter(x => x.id !== m.id));

    const bulkSuspend = () => setMerchants(prev => prev.map(x => selectedIds.has(x.id) ? { ...x, status: 'suspended' } : x));
    const bulkDelete = () => { setMerchants(prev => prev.filter(x => !selectedIds.has(x.id))); setSelectedIds(new Set()); };

    /* ---------- CSV Export ---------- */
    const exportCSV = () => {
        const header = ['id', 'business_name', 'owner_name', 'email', 'phone', 'industry', 'status', 'kyc', 'total_customers', 'total_txns', 'created_at'];
        const data = filtered.map(m => header.map(h => {
            const v = m[h] ?? '';
            return typeof v === 'string' && v.includes(',') ? `"${v.replace(/"/g, '""')}"` : v;
        }).join(','));
        const csv = [header.join(','), ...data].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'merchants_export.csv'; a.click();
        URL.revokeObjectURL(url);
    };
    const sparklineData = Array.from({ length: 12 }).map((_, i) => ({ name: i, value: Math.floor(10 + Math.random() * 30) }));
    /* ---------- Analytics Data (memoized) ---------- */
    const industryBreakdown = useMemo(() => {
        const map = {};
        merchants.forEach(m => map[m.industry] = (map[m.industry] || 0) + 1);
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [merchants]);

    const statusData = useMemo(() => ([
        { name: "Active", value: merchants.filter(m => m.status === 'active').length },
        { name: "Pending", value: merchants.filter(m => m.status === 'pending').length },
        { name: "Suspended", value: merchants.filter(m => m.status === 'suspended').length },
    ]), [merchants]);

    const signupsByDate = useMemo(() => {
        const map = {};
        merchants.forEach(m => {
            const d = m.created_at;
            map[d] = (map[d] || 0) + 3;
        });
        return Object.entries(map).map(([date, count]) => ({ date, count })).sort((a, b) => new Date(a.date) - new Date(b.date));
    }, [merchants]);

    /* ---------- Summary overview object ---------- */
    const dummyActive = 4;
    const overview = useMemo(() => ({
        merchants: merchants.length,
        active: dummyActive,
        pending: merchants.filter(m => m.status === 'pending').length,
        suspended: merchants.filter(m => m.status === 'suspended').length,
        activePrograms: dummyActive,
        totalTxns: merchants.reduce((s, m) => s + (m.total_txns || 0), 0),
    }), [merchants]);

    /* ---------- UI helpers for tabs ---------- */
    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "programs", label: "Programs" },
        { id: "rewards", label: "Rewards" },
        { id: "loyalty", label: "Loyalty" },
        { id: "scan", label: "Scan History" },
        { id: "campaigns", label: "Campaigns" },
        { id: "stamps", label: "Stamp Rules" },
        // { id: "transactions", label: "Transactions" },
    ];

    /* ---------- Render ---------- */
    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-3xl font-extrabold">Manage Merchants</h1>
                    <p className="text-gray-600 mt-1">Full merchant control center — programs, loyalty, transactions and more.</p>
                </div>

                <div className="flex items-center gap-3">
                   
                    <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 border rounded bg-white">
                        <FiDownload /> Export CSV
                    </button>
                </div>
            </div>

            {/* Summary cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {/* Total Merchants */}
                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Total Merchants</p>
                            <p className="text-3xl font-bold text-white">{overview.merchants}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <FiUsers className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">Active: {overview.active}</p>

                    {/* Sparkline */}
                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#FFFFFF" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Active Programs */}
                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Active Programs</p>
                            <p className="text-3xl font-bold text-white">{overview.activePrograms}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <FiGift className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">Total txns: {overview.totalTxns}</p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#FFFFFF" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pending Approvals */}
                <div className="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Pending Approvals</p>
                            <p className="text-3xl font-bold text-white">{overview.pending}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <FiBarChart className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">Suspended: {overview.suspended}</p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#FFFFFF" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Total Transactions */}
                <div className="bg-gradient-to-br from-[#22C55E] to-[#0EA44A] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Total Transactions</p>
                            <p className="text-3xl font-bold text-white">{overview.totalTxns.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-white/20 rounded-xl">
                            <FiGrid className="text-white w-6 h-6" />
                        </div>
                    </div>

                    <p className="text-xs text-white/90 mt-2">Active merchants: {overview.active}</p>

                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#FFFFFF" fill="#ffffff30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </section>


            {/* Tabs */}
            {/* <div className="bg-white p-3 rounded-xl shadow-sm mb-6">
                <div className="flex items-center gap-3 overflow-auto">
                    {tabs.map(t => (
                        <button
                            key={t.id}
                            onClick={() => setActiveTab(t.id)}
                            className={`px-3 py-2 rounded-md ${activeTab === t.id ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"}`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div> */}


                    {/* Analytics row */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <div className="lg:col-span-2 bg-white p-4 rounded-xl shadow-sm">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-lg font-semibold">Merchant Signups</h3>
                                <div className="text-sm text-gray-500">Last 30 days</div>
                            </div>
                            <div style={{ height: 300 }} className="bg-[#fff8f9] rounded p-2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={signupsByDate.slice(-30)}>
                                        <defs>
                                            <linearGradient id="signupGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#0B61FF" stopOpacity={0.35} />
                                                <stop offset="95%" stopColor="#0B61FF" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="date" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />

                                        {/* Area Layer (soft growth background) */}
                                        <Area
                                            type="monotone"
                                            dataKey="count"
                                            fill="url(#signupGradient)"
                                            fillOpacity={1}
                                            stroke="#0B61FF"
                                            strokeWidth={2}
                                        />

                                        {/* Bars Layer (actual daily signup bars) */}
                                        <Bar
                                            dataKey="count"
                                            barSize={20}
                                            fill="#0B61FF"
                                            radius={[6, 6, 0, 0]}
                                        />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="grid grid-cols-3 gap-3 mt-4">
                                <div className="p-3 bg-gray-50 rounded text-center">
                                    <div className="text-sm text-gray-500">New merchants (30d)</div>
                                    <div className="text-xl font-bold">{signupsByDate.slice(-30).reduce((s, d) => s + d.count, 0)}</div>
                                </div>
                                <div className="p-3 bg-gray-50 rounded text-center">
                                    <div className="text-sm text-gray-500">Avg. txns / merchant</div>
                                    <div className="text-xl font-bold">{Math.round(overview.totalTxns / (overview.merchants || 1))}</div>
                                </div>
                                <div className="p-3 bg-gray-50 rounded text-center">
                                    <div className="text-sm text-gray-500">Avg. customers / merchant</div>
                                    <div className="text-xl font-bold">{Math.round(merchants.reduce((s, m) => s + m.total_customers, 0) / (overview.merchants || 1))}</div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl shadow-sm">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-lg font-semibold">Industry Breakdown</h3>
                                <div className="text-sm text-gray-500">By count</div>
                            </div>
                            <div style={{ height: 300 }} className="flex items-center justify-center">
                                <PieChart width={320} height={300}>
                                    <Pie data={industryBreakdown} dataKey="value" innerRadius={50} outerRadius={110} paddingAngle={4}>
                                        {industryBreakdown.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </div>
                            <ul className="mt-3 space-y-2 text-sm">
                                {industryBreakdown.map((it, idx) => (
                                    <li key={it.name} className="flex justify-between">
                                        <div className="flex items-center gap-2"><span className={`w-3 h-3 rounded-full`} style={{ background: COLORS[idx % COLORS.length] }}></span>{it.name}</div>
                                        <div className="text-gray-600">{it.value}</div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Filters + Table (overview uses same table as Manage Users style) */}
                    <div className="bg-white p-4 rounded shadow-sm mb-4">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                            <div className="flex items-center gap-2 w-full md:w-1/2">
                                <div className="relative flex-1">
                                    <input value={query} onChange={e => setQuery(e.target.value)} className="w-full px-3 py-2 border rounded pl-10" placeholder="Search merchants by name, owner or email" />
                                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                </div>

                                <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 border rounded">
                                    <option value="all">All Status</option>
                                    <option value="active">Active</option>
                                    <option value="pending">Pending</option>
                                    <option value="suspended">Suspended</option>
                                </select>

                                <select value={industry} onChange={e => setIndustry(e.target.value)} className="px-3 py-2 border rounded">
                                    <option value="all">All Industries</option>
                                    {[...new Set(merchants.map(m => m.industry))].map(ind => <option key={ind} value={ind}>{ind}</option>)}
                                </select>
                            </div>

                            <div className="flex items-center gap-2">
                                <button onClick={selectAllPage} className="px-3 py-2 border rounded">Select page</button>
                                <button onClick={clearSelection} className="px-3 py-2 border rounded">Clear</button>
                                <div className="text-sm text-gray-600">Selected: {selectedIds.size}</div>
                            </div>
                        </div>

                        {/* bulk actions */}
                        {selectedIds.size > 0 && (
                            <div className="mt-3 flex items-center gap-2">
                                <button onClick={bulkSuspend} className="px-3 py-2 bg-yellow-500 text-white rounded">Suspend</button>
                                <button onClick={bulkDelete} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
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
                                    <th className="p-3 text-left">Merchant</th>
                                    <th className="p-3 text-left">Email</th>
                                    <th className="p-3 text-left">Business</th>
                                    {/* <th className="p-3 text-left">Industry</th> */}
                                    <th className="p-3 text-left">Customers</th>
                                    <th className="p-3 text-left">Status</th>
                                    <th className="p-3 text-left">Created</th>
                                    <th className="p-3 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pageRows.map(m => (
                                    <tr key={m.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="p-3"><input type="checkbox" checked={selectedIds.has(m.id)} onChange={() => toggleSelect(m.id)} /></td>
                                        <td className="p-3">{m.id}</td>
                                        <td className="p-3">{m.owner_name}</td>
                                        <td className="p-3">{m.email}</td>
                                        <td className="p-3">{m.business_name}</td>

                                        {/* <td className="p-3">{m.industry}</td> */}
                                        <td className="p-3">{m.total_customers}</td>
                                        
                                        <td className="p-3"><StatusBadge status={m.status} /></td>
                                        <td className="p-3">{m.created_at}</td>
                                        <td className="p-3">
                                            <MerchantActions m={m} onView={viewMerchant} onEdit={editMerchant} onSuspend={suspendMerchant} onDelete={deleteMerchant} />
                                        </td>
                                    </tr>
                                ))}

                                {pageRows.length === 0 && (
                                    <tr>
                                        <td colSpan={10} className="p-6 text-center text-gray-500">No merchants to show</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <div className="text-sm text-gray-600">Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}</div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => setPage(Math.max(1, page - 1))} className="p-2 rounded border" disabled={page === 1}><FiChevronLeft /></button>
                            <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>
                            <button onClick={() => setPage(Math.min(totalPages, page + 1))} className="p-2 rounded border" disabled={page === totalPages}><FiChevronRight /></button>
                        </div>
                    </div>




          

            {/* Merchant detail drawer */}
            {selectedMerchant && (
                <div className="fixed inset-0 bg-black/30 flex items-end md:items-center justify-center z-50">
                    <div className="bg-white w-full md:max-w-3xl rounded-t-lg md:rounded-lg p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-semibold">{selectedMerchant.business_name}</h2>
                                <div className="text-sm text-gray-600">{selectedMerchant.owner_name} • {selectedMerchant.email}</div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setSelectedMerchant(null)} className="px-3 py-2 border rounded">Close</button>
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h4 className="text-sm text-gray-500">Status</h4>
                                <StatusBadge status={selectedMerchant.status} />
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-500">KYC</h4>
                                <div className="text-sm">{selectedMerchant.kyc}</div>
                            </div>

                            <div>
                                <h4 className="text-sm text-gray-500">Total Customers</h4>
                                <div className="text-sm">{selectedMerchant.total_customers}</div>
                            </div>

                            <div>
                                <h4 className="text-sm text-gray-500">Total Transactions</h4>
                                <div className="text-sm">{selectedMerchant.total_txns}</div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h4 className="text-sm text-gray-500">Locations</h4>
                            <ul className="mt-2 space-y-2">
                            {(selectedMerchant?.locations || []).map(loc => (
                                    <li key={loc.id} className="flex items-center gap-3">
                                        <FiMapPin /> <span className="text-sm">{loc.name} — {loc.city}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                            <button onClick={() => { /* TODO: open edit */ }} className="px-4 py-2 bg-indigo-600 text-white rounded">Edit Merchant</button>
                            <button onClick={() => { suspendMerchant(selectedMerchant); setSelectedMerchant(null); }} className="px-4 py-2 bg-yellow-500 text-white rounded">Suspend</button>
                            <button onClick={() => { deleteMerchant(selectedMerchant); setSelectedMerchant(null); }} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
