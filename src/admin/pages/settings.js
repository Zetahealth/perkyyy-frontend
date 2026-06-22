// File: src/admin/pages/ManageCashiers.jsx
// Manage Cashiers — final merged version
// Tailwind CSS assumed. Uses react-toastify and sweetalert2 and recharts.
// API-ready placeholders included — replace with real API endpoints.

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiSearch,
    FiDownload,
    FiUserPlus,
    FiChevronLeft,
    FiChevronRight,
    FiEdit,
    FiLoader,
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiTrendingUp,
    FiEye,
    FiCheckCircle,
    FiPauseCircle,
    FiTrash2,
} from "react-icons/fi";
import Swal from "sweetalert2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import WizardModal from "../../components/WizardModal";

/* -------------------------
   Dummy merchants & sample generator (replace with API)
   ------------------------- */
const DUMMY_MERCHANTS = new Array(8).fill(0).map((_, i) => ({
    id: 3000 + i,
    business_name: [
        "Tech World",
        "TasteHub",
        "DailyMart",
        "Studio 9",
        "FitZone",
        "GreenMart",
        "BookHouse",
        "CafeX",
    ][i % 8],
}));

const nowDate = () => new Date().toISOString().slice(0, 10);

/* create a small page of dummy items to demonstrate infinite loading */
function makeDummyPage(cursor = 0, pageSize = 10) {
    const start = cursor * pageSize;
    const items = new Array(pageSize).fill(0).map((_, i) => {
        const idx = start + i;
        const m = DUMMY_MERCHANTS[idx % DUMMY_MERCHANTS.length];
        const created_at = new Date(Date.now() - idx * 86400000).toISOString().slice(0, 10);
        const baseAudit = [
            { actor: "system", action: "created", actorRole: "system", meta: "Created", timestamp: created_at },
        ];
        return {
            id: 5000 + idx,
            full_name: ["Rajesh Kumar", "Priya Sharma", "Aman Verma", "Kavita Rao", "Sohan Patel"][idx % 5] + ` ${idx}`,
            email: `cashier${idx}@example.com`,
            phone: `98${String(100000 + idx).slice(1)}`,
            merchantId: m.id,
            merchantName: m.business_name,
            role: "cashier",
            status: ["active", "pending", "suspended"][idx % 3],
            created_at,
            audit: baseAudit,
        };
    });
    const hasMore = cursor < 4; // limit dummy pages
    return { items, nextCursor: hasMore ? cursor + 1 : null };
}

/* -------------------------
   Small UI components
   ------------------------- */
function StatusBadge({ status }) {
    const map = {
        active: "bg-green-100 text-green-800",
        pending: "bg-yellow-100 text-yellow-800",
        suspended: "bg-red-100 text-red-800",
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-800"}`}>{status}</span>;
}

function Modal({ open, title, onClose, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-lg w-full max-w-2xl p-6 z-10 shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <button onClick={onClose} className="text-sm px-2 py-1 rounded hover:bg-gray-100">Close</button>
                </div>
                <div>{children}</div>
            </div>
        </div>
    );
}

function Timeline({ items }) {
    if (!items || items.length === 0) return <div className="text-sm text-gray-500">No activity recorded.</div>;
    return (
        <ol className="relative border-l border-gray-200 ml-2">
            {items.slice().reverse().map((it, i) => (
                <li key={i} className="mb-6 ml-4">
                    <div className="absolute -left-3 w-6 h-6 bg-white border rounded-full flex items-center justify-center text-xs text-gray-700">
                        {it.actorRole?.[0]?.toUpperCase() || "A"}
                    </div>
                    <div className="text-sm">
                        <div className="flex items-center gap-2">
                            <span className="font-medium">{(it.action || "").replace(/_/g, " ")}</span>
                            <span className="text-xs text-gray-500">by {it.actor}</span>
                        </div>
                        <div className="text-xs text-gray-500">{it.meta}</div>
                        <div className="text-xs text-gray-400 mt-1">{it.timestamp}</div>
                    </div>
                </li>
            ))}
        </ol>
    );
}

/* -------------------------
   Main Component
   ------------------------- */
export default function ManageCashiers() {
    const navigate = useNavigate();

    // frontend gate (server-side RBAC must be enforced)
    useEffect(() => {
        try {
            const cur = JSON.parse(localStorage.getItem("currentUser") || "null");
            if (!cur || cur.role !== "admin") {
                toast.error("Access denied: admin only");
                navigate("/admin", { replace: true });
            }
        } catch {
            navigate("/admin", { replace: true });
        }
    }, [navigate]);

    // data + state
    const [merchants, setMerchants] = useState(DUMMY_MERCHANTS);

    // server-side cursor pagination state
    const [cashiers, setCashiers] = useState([]); // full loaded list in client
    const [nextCursor, setNextCursor] = useState(0); // null means no more
    const [loading, setLoading] = useState(false); // page-level loading
    const [loadingMore, setLoadingMore] = useState(false); // infinite scroll loading

    // filters / UI
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [merchantFilter, setMerchantFilter] = useState("all");
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [selected, setSelected] = useState(null);

    // modal + form
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const emptyForm = { full_name: "", email: "", phone: "", merchantId: merchants[0]?.id || "" };
    const [form, setForm] = useState(emptyForm);

    // pagination (client-side display after server fetch)
    const pageSize = 10; // server pageSize (should match backend)
    const [page, setPage] = useState(1); // UI page (optional with infinite scroll)
    const listEndRef = useRef(null);
    const observerRef = useRef(null);

    // --- charts data: sparkline + aggregated
    const sparklineData = Array.from({ length: 12 }).map((_, i) => ({ name: i, value: Math.floor(10 + Math.random() * 30) }));

    const COLORS = ["#0B61FF", "#EC3186", "#FFB020", "#22C55E", "#6366F1"];
    const merchantStats = useMemo(() => {
        const map = {};
        cashiers.forEach(c => {
            map[c.merchantName] = (map[c.merchantName] || 0) + 1;
        });
        return Object.keys(map).map(k => ({ name: k, count: map[k] }));
    }, [cashiers]);

    const statusStats = useMemo(() => [
        { name: "Active", value: cashiers.filter(c => c.status === "active").length },
        { name: "Pending", value: cashiers.filter(c => c.status === "pending").length },
        { name: "Suspended", value: cashiers.filter(c => c.status === "suspended").length },
    ], [cashiers]);

    // load first page
    useEffect(() => { loadInitial(); }, []);

    async function loadInitial() {
        setLoading(true);
        try {
            // Replace with your API call: GET /api/admin/cashiers?limit=pageSize
            const { items, nextCursor: next } = makeDummyPage(0, pageSize);
            setCashiers(items);
            setNextCursor(next);
            toast.success("Cashiers loaded");
        } catch (err) {
            console.error(err);
            toast.error("Failed to load cashiers");
        } finally {
            setLoading(false);
        }
    }

    // load more on scroll / cursor
    async function loadMore(cursor) {
        if (cursor == null) return;
        setLoadingMore(true);
        try {
            // Replace with API call: GET /api/admin/cashiers?cursor=cursor&limit=pageSize
            const { items, nextCursor: next } = makeDummyPage(cursor, pageSize);
            setCashiers(prev => [...prev, ...items]);
            setNextCursor(next);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load more cashiers");
        } finally {
            setLoadingMore(false);
        }
    }

    // setup intersection observer for infinite scroll
    useEffect(() => {
        if (!listEndRef.current) return;
        if (observerRef.current) observerRef.current.disconnect();

        observerRef.current = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && nextCursor != null && !loadingMore) {
                    loadMore(nextCursor);
                }
            });
        }, { root: null, rootMargin: "200px", threshold: 0.1 });

        observerRef.current.observe(listEndRef.current);
        return () => observerRef.current && observerRef.current.disconnect();
    }, [listEndRef.current, nextCursor, loadingMore]);

    /* ---------- CRUD helpers (API-ready placeholders) ---------- */

    // Add audit entry (frontend) — backend endpoint should store logs server-side
    const addAuditEntry = (cashierId, { actor = "admin.user", actorRole = "admin", action, meta }) => {
        const timestamp = new Date().toISOString();
        setCashiers(prev => prev.map(c => {
            if (c.id !== cashierId) return c;
            const audit = c.audit ? [...c.audit] : [];
            audit.push({ actor, actorRole, action, meta, timestamp });
            return { ...c, audit };
        }));
        // API-ready: POST /api/admin/cashiers/:id/audit { action, meta, actor }
    };

    // Single activate
    const activate = async (c) => {
        setLoading(true);
        try {
            // API-ready: PATCH /api/admin/cashiers/:id/status { status: 'active' }
            setCashiers(prev => prev.map(x => x.id === c.id ? { ...x, status: "active" } : x));
            addAuditEntry(c.id, {
                action: "activated",
                meta: "Activated by admin",
                actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email
            });
            toast.success("Cashier activated");
        } catch (err) {
            console.error(err);
            toast.error("Failed to activate cashier");
        } finally {
            setLoading(false);
        }
    };

    // Single suspend
    const suspend = async (c) => {
        setLoading(true);
        try {
            // API-ready: PATCH /api/admin/cashiers/:id/status { status: 'suspended' }
            setCashiers(prev => prev.map(x => x.id === c.id ? { ...x, status: "suspended" } : x));
            addAuditEntry(c.id, {
                action: "suspended",
                meta: "Suspended by admin",
                actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email
            });
            toast.success("Cashier suspended");
        } catch (err) {
            console.error(err);
            toast.error("Failed to suspend cashier");
        } finally {
            setLoading(false);
        }
    };

    // Create
    const createCashier = async (payload) => {
        setLoading(true);
        try {
            // API-ready: POST /api/admin/cashiers
            const id = Math.max(5000, ...cashiers.map(c => c.id)) + 1;
            const merchant = merchants.find(m => String(m.id) === String(payload.merchantId));
            const newCashier = {
                id,
                full_name: payload.full_name,
                email: payload.email,
                phone: payload.phone || "",
                merchantId: merchant?.id || null,
                merchantName: merchant?.business_name || "Unassigned",
                role: "cashier",
                status: "active",
                created_at: nowDate(),
                audit: [{ actor: payload.actor || "admin.user", action: "created", actorRole: "admin", meta: `Created and assigned to ${merchant?.business_name || "N/A"}`, timestamp: new Date().toISOString() }],
            };
            setCashiers(prev => [newCashier, ...prev]);
            toast.success("Cashier created");
            setCreateOpen(false);
        } catch (err) {
            console.error(err);
            toast.error("Failed to create cashier");
        } finally {
            setLoading(false);
        }
    };

    // Update
    const saveEditCashier = async (id, changes) => {
        setLoading(true);
        try {
            // API-ready: PATCH /api/admin/cashiers/:id
            setCashiers(prev => prev.map(c => c.id === id ? { ...c, ...changes } : c));
            addAuditEntry(id, { action: "updated", meta: `Updated: ${Object.keys(changes).join(", ")}`, actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email });
            toast.success("Cashier updated");
            setEditOpen(false);
            setSelected(null);
        } catch (err) {
            console.error(err);
            toast.error("Failed to update cashier");
        } finally {
            setLoading(false);
        }
    };

    // Delete (single)
    const remove = async (c) => {
        const confirmed = await Swal.fire({
            title: "Delete cashier?",
            text: `Delete ${c.full_name} (this action cannot be undone)`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
            cancelButtonText: "Cancel",
        });
        if (!confirmed.isConfirmed) return;
        setLoading(true);
        try {
            // API-ready: DELETE /api/admin/cashiers/:id
            setCashiers(prev => prev.filter(x => x.id !== c.id));
            toast.success("Cashier deleted");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete cashier");
        } finally {
            setLoading(false);
        }
    };

    // Bulk actions
    const bulkActivate = async () => {
        if (selectedIds.size === 0) return toast.info("No selection");
        setLoading(true);
        try {
            // API-ready: bulk update endpoint
            setCashiers(prev => prev.map(x => selectedIds.has(x.id) ? { ...x, status: "active" } : x));
            selectedIds.forEach(id => addAuditEntry(id, { action: "activated", meta: "Bulk activated", actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email }));
            toast.success("Activated selected cashiers");
            setSelectedIds(new Set());
        } catch (err) {
            console.error(err);
            toast.error("Bulk activate failed");
        } finally {
            setLoading(false);
        }
    };
    const bulkSuspend = async () => {
        if (selectedIds.size === 0) return toast.info("No selection");
        setLoading(true);
        try {
            setCashiers(prev => prev.map(x => selectedIds.has(x.id) ? { ...x, status: "suspended" } : x));
            selectedIds.forEach(id => addAuditEntry(id, { action: "suspended", meta: "Bulk suspended", actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email }));
            toast.success("Suspended selected cashiers");
            setSelectedIds(new Set());
        } catch (err) {
            console.error(err);
            toast.error("Bulk suspend failed");
        } finally {
            setLoading(false);
        }
    };
    const bulkDelete = async () => {
        if (selectedIds.size === 0) return toast.info("No selection");
        const confirmed = await Swal.fire({
            title: "Delete selected?",
            text: `Delete ${selectedIds.size} selected cashiers?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
        });
        if (!confirmed.isConfirmed) return;
        setLoading(true);
        try {
            // API-ready: bulk delete
            setCashiers(prev => prev.filter(x => !selectedIds.has(x.id)));
            toast.success("Deleted selected cashiers");
            setSelectedIds(new Set());
        } catch (err) {
            console.error(err);
            toast.error("Bulk delete failed");
        } finally {
            setLoading(false);
        }
    };

    /* ---------- Filters & client pagination ---------- */
    const filtered = useMemo(() => {
        let data = [...cashiers];
        if (query) {
            const q = query.toLowerCase();
            data = data.filter(c => (c.full_name + c.email + (c.phone || "") + (c.merchantName || "")).toLowerCase().includes(q));
        }
        if (status !== "all") data = data.filter(c => c.status === status);
        if (merchantFilter !== "all") data = data.filter(c => String(c.merchantId) === String(merchantFilter));
        return data;
    }, [cashiers, query, status, merchantFilter]);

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
    const isAllPageSelected = pageRows.length > 0 && pageRows.every(r => selectedIds.has(r.id));
    const selectAllPage = () => {
        setSelectedIds(s => {
            const copy = new Set(s);
            pageRows.forEach(r => copy.add(r.id));
            return copy;
        });
    };
    const clearSelection = () => setSelectedIds(new Set());

    /* ---------- CSV export (uses currently loaded items) ---------- */
    const exportCSV = () => {
        const header = ["id", "full_name", "email", "phone", "merchantName", "status", "created_at"];
        const data = filtered.map(u => header.map(h => (u[h] ?? "").toString().includes(",") ? `"${(u[h] ?? "").toString().replace(/"/g, '""')}"` : (u[h] ?? "")).join(","));
        const csv = [header.join(","), ...data].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "cashiers_export.csv"; a.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported");
    };

    /* ---------- Modal form handlers ---------- */
    const openCreateModal = () => { setForm(emptyForm); setCreateOpen(true); };
    const openEditModal = (c) => { setForm({ full_name: c.full_name, email: c.email, phone: c.phone, merchantId: c.merchantId }); setSelected(c); setEditOpen(true); };

    const handleCreateSubmit = async (e) => {
        e?.preventDefault();
        if (!form.full_name.trim() || !form.email.trim()) {
            return toast.error("Name and email are required");
        }
        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin@example.com" };
        await createCashier({ ...form, actor: currentUser.email });
    };

    const handleEditSubmit = async (e) => {
        e?.preventDefault();
        if (!selected) return;
        const changes = {};
        if (form.full_name !== selected.full_name) changes.full_name = form.full_name;
        if (form.email !== selected.email) changes.email = form.email;
        if (form.phone !== selected.phone) changes.phone = form.phone;
        if (String(form.merchantId) !== String(selected.merchantId)) {
            const m = merchants.find(x => String(x.id) === String(form.merchantId));
            changes.merchantId = m?.id; changes.merchantName = m?.business_name;
        }
        if (Object.keys(changes).length === 0) {
            setEditOpen(false);
            return toast.info("No changes to save");
        }
        await saveEditCashier(selected.id, changes);
    };

    /* ---------- Render ---------- */
    return (
        <div>
            <ToastContainer position="top-right" autoClose={3000} />

            {/* Page loading overlay */}
            {loading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="bg-white p-6 rounded shadow flex items-center gap-3 z-10">
                        <FiLoader className="animate-spin" />
                        <div>Loading…</div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-4xl pt-6 font-semibold">Manage Cashiers</h1>
                    <p className="text-xl text-gray-600 mt-1">Create and manage cashier accounts assigned to merchants. (Admin only)</p>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={openCreateModal} className="flex items-center gap-2 px-3 py-2 bg-[#EC3186] text-white rounded">
                        <FiUserPlus /> Create Cashier
                    </button>

                    <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-2 border rounded">
                        <FiDownload /> Export CSV
                    </button>
                </div>
            </div>

            {/* Top cards (upgraded) */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl shadow-sm"
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Total Cashiers</p>
                            <p className="text-3xl font-bold text-white">{cashiers.length}</p>
                        </div>
                        <div className="p-3 bg-[#eef6ff] rounded-xl">
                            <FiUsers className="text-[#0B61FF] w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-xs text-[#fffafaff] mt-2">+12% growth vs last month</p>
                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#ffffffff" fill="#ff0b0b30" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                </div>

                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-white">Active</p>
                            <p className="text-3xl font-bold text-white">{cashiers.filter(c => c.status === "active").length}</p>
                        </div>
                        <div className="p-3 bg-[#ecfdf5]/90 rounded-xl">
                            <FiUserCheck className="text- w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-xs text-[#fdfdfdff] mt-2">{Math.round((cashiers.filter(c => c.status === "active").length / (cashiers.length || 1)) * 100)}% active</p>
                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke="#ffffffff" fill="#c5222230" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                </div>

                <div className="bg-gradient-to-br from-[#EC3186] to-[#6C4AE5] p-5 rounded-xl shadow-sm ">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-50">Suspended</p>
                            <p className="text-3xl font-bold text-white">{cashiers.filter(c => c.status === "suspended").length}</p>
                        </div>
                        <div className="p-3 bg-[#fee2e2] rounded-xl">
                            <FiUserX className="text-[#EF4444] w-6 h-6" />
                        </div>
                    </div>
                    <p className="text-xs text-gray-50 mt-2">Check flagged accounts</p>
                    <div className="mt-4" style={{ height: 60 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={sparklineData}>
                                <Area type="monotone" dataKey="value" stroke=" #ffffffff" fill="#ff000030" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                </div>
            </section>

            {/* Analytics section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-5 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-3">Cashiers by Merchant</h3>
                    <div className="flex justify-center">
                        <PieChart width={340} height={300}>
                            <Pie data={merchantStats} dataKey="count" innerRadius={60} outerRadius={110}>
                                {merchantStats.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-3">Status Overview</h3>
                    <div className="flex items-center justify-center">
                        <BarChart width={500} height={300} data={statusStats}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#0B61FF" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <div className="bg-white p-4 rounded shadow-sm mb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="flex items-center gap-2 w-full md:w-1/2">
                        <div className="relative flex-1">
                            <input value={query} onChange={e => setQuery(e.target.value)} className="w-full px-3 py-2 border rounded pl-10" placeholder="Search by name, email or merchant" />
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>

                        <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 border rounded">
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="suspended">Suspended</option>
                        </select>

                        <select value={merchantFilter} onChange={e => setMerchantFilter(e.target.value)} className="px-3 py-2 border rounded">
                            <option value="all">All Merchants</option>
                            {merchants.map(m => <option key={m.id} value={m.id}>{m.business_name}</option>)}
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
                        <button onClick={bulkActivate} className="px-3 py-2 bg-green-600 text-white rounded">Activate</button>
                        <button onClick={bulkSuspend} className="px-3 py-2 bg-yellow-500 text-white rounded">Suspend</button>
                        <button onClick={bulkDelete} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
                    </div>
                )}
            </div>

            {/* Table */}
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
                                            setSelectedIds(s => { const copy = new Set(s); pageRows.forEach(r => copy.add(r.id)); return copy; });
                                        } else {
                                            setSelectedIds(s => { const copy = new Set(s); pageRows.forEach(r => copy.delete(r.id)); return copy; });
                                        }
                                    }}
                                />
                            </th>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Phone</th>
                            <th className="p-3 text-left">Merchant</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Created</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {pageRows.map(c => (
                            <tr key={c.id} className="border-b last:border-0 hover:bg-gray-50">
                                <td className="p-3"><input type="checkbox" checked={selectedIds.has(c.id)} onChange={() => toggleSelect(c.id)} /></td>
                                <td className="p-3">{c.id}</td>
                                <td className="p-3 font-medium">{c.full_name}</td>
                                <td className="p-3">{c.email}</td>
                                <td className="p-3">{c.phone}</td>
                                <td className="p-3">{c.merchantName}</td>
                                <td className="p-3"><StatusBadge status={c.status} /></td>
                                <td className="p-3">{c.created_at}</td>
                                <td className="p-3">
                                    <div className="flex items-center gap-6">

                                        {/* View */}
                                        <div className="group relative">
                                            <button onClick={() => setSelected(c)} className="text-gray-600 hover:text-blue-600">
                                                <FiUserCheck className="w-5 h-5" />
                                            </button>
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs 
                                                                bg-black text-white px-2 py-1 rounded hidden group-hover:block">
                                                View
                                            </span>
                                        </div>

                                        {/* Edit */}
                                        <div className="group relative">
                                            <button onClick={() => openEditModal(c)} className="text-indigo-600 hover:text-indigo-800">
                                                <FiEdit className="w-5 h-5" />
                                            </button>
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs 
                                                            bg-black text-white px-2 py-1 rounded hidden group-hover:block">
                                                Edit
                                            </span>
                                        </div>

                                        {/* Activate */}
                                        <div className="group relative">
                                            <button onClick={() => activate(c)} className="text-green-600 hover:text-green-800">
                                                <FiCheckCircle className="w-5 h-5" />
                                            </button>
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs
                                                                bg-black text-white px-2 py-1 rounded hidden group-hover:block">
                                                Activate
                                            </span>
                                        </div>

                                        {/* Suspend */}
                                        <div className="group relative">
                                            <button onClick={() => suspend(c)} className="text-yellow-500 hover:text-yellow-600">
                                                S
                                            </button>
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs
                                                            bg-black text-white px-2 py-1 rounded hidden group-hover:block">
                                                Suspend
                                            </span>
                                        </div>

                                        {/* Delete */}
                                        <div className="group relative">
                                            <button onClick={() => remove(c)} className="text-red-600 hover:text-red-800">
                                                <FiTrash2 className="w-5 h-5" />
                                            </button>
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs
                                                            bg-black text-white px-2 py-1 rounded hidden group-hover:block">
                                                Delete
                                            </span>
                                        </div>

                                    </div>
                                </td>

                            </tr>
                        ))}
                        {pageRows.length === 0 && (
                            <tr>
                                <td colSpan={9} className="p-6 text-center text-gray-500">No cashiers to show</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination controls (client-side pages showing the currently loaded items) */}
            <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total} (loaded)</div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setPage(Math.max(1, page - 1))} className="p-2 rounded border" disabled={page === 1}><FiChevronLeft /></button>
                    <div className="px-3 py-1 border rounded">{page} / {totalPages}</div>
                    <button onClick={() => setPage(Math.min(totalPages, page + 1))} className="p-2 rounded border" disabled={page === totalPages}><FiChevronRight /></button>
                </div>
            </div>

            {/* Infinite scroll sentinel */}
            <div ref={listEndRef} className="mt-4 flex items-center justify-center">
                {loadingMore ? (
                    <div className="flex items-center gap-2 p-3 bg-white rounded shadow">
                        <FiLoader className="animate-spin" /> Loading more…
                    </div>
                ) : nextCursor == null ? (
                    <div className="text-sm text-gray-500 p-3">No more results</div>
                ) : (
                    <div className="text-sm text-gray-500 p-3">Scroll to load more</div>
                )}
            </div>

            {/* Drawer: selected cashier */}
            {selected && (
                <div className="fixed inset-0 bg-black/30 flex items-end md:items-center justify-center z-50">
                    <div className="bg-white w-full md:max-w-2xl rounded-t-lg md:rounded-lg p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-semibold">{selected.full_name}</h2>
                                <div className="text-sm text-gray-600">{selected.email} • {selected.phone}</div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setSelected(null)} className="px-3 py-2 border rounded">Close</button>
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-600">Status</label>
                                <select defaultValue={selected.status} onChange={(e) => {
                                    const value = e.target.value;
                                    setCashiers(prev => prev.map(c => c.id === selected.id ? { ...c, status: value } : c));
                                    addAuditEntry(selected.id, { action: "status_changed", meta: `Status set to ${value}`, actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email });
                                    setSelected(prev => ({ ...prev, status: value }));
                                    toast.success("Status updated");
                                }} className="mt-1 px-3 py-2 border rounded w-full">
                                    <option value="active">active</option>
                                    <option value="pending">pending</option>
                                    <option value="suspended">suspended</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600">Assigned Merchant</label>
                                <select defaultValue={selected.merchantId} onChange={(e) => {
                                    const m = merchants.find(x => String(x.id) === String(e.target.value));
                                    setCashiers(prev => prev.map(c => c.id === selected.id ? { ...c, merchantId: m.id, merchantName: m.business_name } : c));
                                    addAuditEntry(selected.id, { action: "merchant_changed", meta: `Assigned to ${m.business_name}`, actor: (JSON.parse(localStorage.getItem("currentUser") || "null") || { email: "admin" }).email });
                                    setSelected(prev => ({ ...prev, merchantId: m.id, merchantName: m.business_name }));
                                    toast.success("Merchant reassigned");
                                }} className="mt-1 px-3 py-2 border rounded w-full">
                                    {merchants.map(m => <option key={m.id} value={m.id}>{m.business_name}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="mt-4">
                            <h4 className="text-sm text-gray-500">Audit Trail</h4>
                            <div className="mt-3 p-3 bg-gray-50 rounded max-h-64 overflow-auto">
                                <Timeline items={selected.audit} />
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <button onClick={() => { setSelected(null); }} className="px-4 py-2 border rounded">Close</button>
                            <button onClick={() => { openEditModal(selected); }} className="px-4 py-2 bg-indigo-600 text-white rounded">Edit</button>
                        </div>
                    </div>
                </div>
            )}

            <WizardModal
                mode="create"
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                form={form}
                setForm={setForm}
                merchants={merchants}
                onSubmitFinal={handleCreateSubmit}
                loading={loading}
            />



            {/* Edit Modal */}
            <WizardModal
                mode="edit"
                open={editOpen}
                onClose={() => setEditOpen(false)}
                form={form}
                setForm={setForm}
                merchants={merchants}
                onSubmitFinal={handleEditSubmit}
                loading={loading}
            />

        </div>
    );
}