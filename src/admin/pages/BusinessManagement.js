// src/admin/pages/BusinessManagement.jsx
import React, { useState, useEffect, useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import highcharts3d from "highcharts/highcharts-3d";
import highchartsMore from "highcharts/highcharts-more";

// Icons (Lucide)
import {
    Building2,
    Store,
    PieChart,
    BarChart2,
    Edit,
    Trash2,
    Plus,
    X,
    Search,
    Loader2,
} from "lucide-react";
import adminService from "../../services/adminService";
import { useNavigate } from "react-router-dom";

// Recharts not required here; we use Highcharts for mini spark as well.

/* ---------------------------
   Robust Highcharts module init
   (works whether module exports a function or default)
   --------------------------- */
const initHighchartsModules = (HighchartsInstance) => {
    const modules = [highcharts3d, highchartsMore];
    modules.forEach((mod) => {
        try {
            if (typeof mod === "function") mod(HighchartsInstance);
            else if (mod && typeof mod.default === "function") mod.default(HighchartsInstance);
            else {
                // fallback: call first function export if possible
                const firstExport = Object.values(mod).find((v) => typeof v === "function");
                if (firstExport) firstExport(HighchartsInstance);
            }
        } catch (err) {
            // don't break the app; log for debugging
            // eslint-disable-next-line no-console
            console.warn("Highcharts module init failed:", err);
        }
    });
};
initHighchartsModules(Highcharts);

/* ---------------------------
   Mock / initial data (replace with API calls)
   --------------------------- */
// const initialBusinesses = [
//     { id: 1, name: "Tech World", merchant: "Merchant A", category: "Retail", status: "active", created_at: "2024-11-01" },
//     { id: 2, name: "Foodies", merchant: "Merchant A", category: "F&B", status: "active", created_at: "2024-11-05" },
//     { id: 3, name: "Auto Hub", merchant: "Merchant B", category: "Services", status: "inactive", created_at: "2024-10-10" },
//     { id: 4, name: "Style Street", merchant: "Merchant C", category: "Retail", status: "active", created_at: "2024-09-21" },
//     { id: 5, name: "Healthy Bites", merchant: "Merchant B", category: "F&B", status: "active", created_at: "2024-08-11" },
//     { id: 6, name: "Design Studio", merchant: "Merchant C", category: "Services", status: "active", created_at: "2024-07-01" },
//     { id: 7, name: "Gadget Zone", merchant: "Merchant A", category: "Retail", status: "active", created_at: "2024-07-22" },
//     { id: 8, name: "QuickFix", merchant: "Merchant D", category: "Services", status: "inactive", created_at: "2024-06-29" },
// ];

const mockMonthlyGrowth = [5, 8, 12, 7, 10, 14, 18, 22, 25, 30, 28, 34];

/* ---------------------------
   Small sparkline using Highcharts
   --------------------------- */
function SparkMini({ data = [], color = "#fff" }) {
    const options = {
        chart: {
            type: "areaspline",
            backgroundColor: "transparent",
            margin: [2, 2, 2, 2],
            height: 44,
        },
        title: { text: null },
        // ❌ removes the 3-dots export menu
        exporting: { enabled: false },
        navigation: { buttonOptions: { enabled: false } },
        credits: { enabled: false },
        xAxis: { visible: false },
        yAxis: { visible: false },
        tooltip: { enabled: false },
        legend: { enabled: false },
        plotOptions: {
            areaspline: {
                lineWidth: 2,
                marker: { enabled: false },
                fillOpacity: 0.18,
            },
        },
        series: [{ data, color }],
    };

    return <HighchartsReact highcharts={Highcharts} options={options} />;
}

/* ---------------------------
   Top summary card
   --------------------------- */
function TopCard({ title, value, subtitle, icon, gradient }) {
    return (
        <div className={`p-4 rounded-xl text-white shadow-lg bg-gradient-to-br ${gradient}`}>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="text-sm opacity-90">{title}</div>
                    <div className="text-2xl font-bold mt-1">{value}</div>
                    {subtitle && <div className="text-xs opacity-80 mt-1">{subtitle}</div>}
                </div>
                <div className="p-3 rounded-lg bg-white/20">{icon}</div>
            </div>

            <div className="mt-3" style={{ height: 44 }}>
                <SparkMini data={mockMonthlyGrowth} color="rgba(255,255,255,0.98)" />
            </div>
        </div>
    );
}

/* ---------------------------
   Modal component (Create / Edit)
   --------------------------- */
function BusinessModal({ open, onClose, onSave, initial = null }) {
    const [form, setForm] = useState(
        initial ?? { name: "", merchant: "", category: "", status: "active" }
    );
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setForm(initial ?? { name: "", merchant: "", category: "", status: "active" });
        setError("");
    }, [initial, open]);

    if (!open) return null;

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        if (!form.name?.trim()) return setError("Business name is required");
        if (!form.merchant?.trim()) return setError("Merchant is required");
        if (!form.category?.trim()) return setError("Category is required");

        setSaving(true);
        // simulate API
        setTimeout(() => {
            onSave(form);
            setSaving(false);
            onClose();
        }, 600);
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={() => onClose()} />
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md p-5 z-10">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium">{initial ? "Edit Business" : "Create Business"}</h3>
                    <button onClick={() => onClose()} className="p-1 rounded hover:bg-gray-100"><X /></button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="text-xs text-gray-600">Business Name</label>
                        <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
                    </div>

                    <div>
                        <label className="text-xs text-gray-600">Merchant</label>
                        <input name="merchant" value={form.merchant} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
                    </div>

                    <div className="flex gap-2">
                        <div className="flex-1">
                            <label className="text-xs text-gray-600">Category</label>
                            <input name="category" value={form.category} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2 text-sm" />
                        </div>
                        <div style={{ width: 140 }}>
                            <label className="text-xs text-gray-600">Status</label>
                            <select name="status" value={form.status} onChange={handleChange} className="mt-1 w-full border rounded px-3 py-2 text-sm">
                                <option value="active">active</option>
                                <option value="inactive">inactive</option>
                            </select>
                        </div>
                    </div>

                    {error && <div className="text-sm text-red-600">{error}</div>}

                    <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={() => onClose()} className="px-4 py-2 rounded border text-sm">Cancel</button>
                        <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-[#EC3186] text-white text-sm flex items-center gap-2">
                            {saving ? <Loader2 className="animate-spin w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            {initial ? "Save" : "Create"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

/* ---------------------------
   Main Page Component
   --------------------------- */
export default function BusinessManagement({ currentUser }) {
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const navigate = useNavigate();

    const handleCreateBusiness = () => {
        if (!currentUser) return;

        if (currentUser.role === "merchant") {
            navigate("/merchant/create-business");
        } else if (currentUser.role === "admin") {
            navigate("/admin/create-business");
        }
    };
    // fetch mock data (simulate API)
    async function fetchBusinesses() {
        setLoading(true);
        setError("");

        try {
            const data = await adminService.getAllBusinesses();

            console.log("📌 API Businesses:", data);

            const mapped = data.map((b, index) => ({
                id: b.id ?? "N/A",
                name: b.name || "Unknown",
                merchant: b.email || "N/A",
                category: b.points_per_referral
                    ? `${b.points_per_referral} pts/referral`
                    : "N/A",
                status: "active",
                created_at: b.created_at
                    ? b.created_at.split("T")[0]
                    : "N/A",
            }));

            setBusinesses(mapped);
        } catch (err) {
            console.error("❌ Failed to load businesses:", err);
            setError("Could not load businesses.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBusinesses();
    }, []);


    // derived values
    const merchants = useMemo(() => Array.from(new Set(businesses.map((b) => b.merchant))), [businesses]);
    const categories = useMemo(() => Array.from(new Set(businesses.map((b) => b.category))), [businesses]);
    const totalBusinesses = businesses.length;
    const activeBusinesses = businesses.filter((b) => b.status === "active").length;
    const merchantsWithBiz = merchants.length;

    const businessesPerMerchant = useMemo(() => {
        const map = {};
        businesses.forEach((b) => (map[b.name] = (map[b.name] || 0) + 1));
        return Object.entries(map).map(([name, count]) => ({ name, count }));
    }, [businesses]);

    const categoryDistribution = useMemo(() => {
        const map = {};
        businesses.forEach((b) => (map[b.category] = (map[b.category] || 0) + 1));
        return Object.entries(map).map(([name, value]) => ({ name, y: value }));
    }, [businesses]);

    // charts options
    const donut3DOptions = {
        chart: { type: "pie", options3d: { enabled: true, alpha: 10, depth: 60 }, backgroundColor: "transparent" },
        title: { text: null },
        plotOptions: {
            pie: {
                size: "100%",
                innerSize: "50%",
                depth: 60,
                dataLabels: {
                    enabled: true, connectorColor: "#666", style: { color: "#333", fontWeight: 600 },
                    formatter: function () { return `<b>${this.point.name}</b>: ${this.y}`; }
                },
            },
        },
        series: [{ name: "Categories", data: categoryDistribution }],
        credits: { enabled: false },
        legend: { enabled: false },
    };

    const merchantsChartOptions = {
        chart: {
            type: "column",
            backgroundColor: "transparent",
            spacingTop: 20,
            spacingBottom: 20,
        },

        title: { text: null },

        xAxis: {
            categories: businessesPerMerchant.map((b) => b.name),
            labels: {
                style: { color: "#1e293b", fontSize: "12px", fontWeight: 500 },
                rotation: -20,
            },
            lineColor: "#e2e8f0",
            tickColor: "#e2e8f0",
        },

        yAxis: {
            title: null,
            gridLineColor: "#f1f5f9",
            labels: {
                style: { color: "#475569", fontSize: "11px" },
            },
        },

        legend: { enabled: false },
        credits: { enabled: false },

        plotOptions: {
            column: {
                borderRadius: 10,
                pointPadding: 0.15,
                groupPadding: 0.12,
            },
            series: {
                animation: { duration: 700 },
            },
        },

        series: [
            {
                name: "Businesses",
                data: businessesPerMerchant.map((b) => ({
                    name: b.name,
                    y: b.count,
                })),
                colorByPoint: true,
                colors: [
                    "#6366F1", "#EC3186", "#3B82F6", "#06B6D4",
                    "#F97316", "#10B981", "#8B5CF6", "#0EA5A7",
                ],
            },
        ],
    };





    // filtered list
    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return businesses;
        return businesses.filter((b) => (b.name + " " + b.merchant + " " + b.category).toLowerCase().includes(q));
    }, [businesses, query]);

    // CSV export
    const exportCSV = () => {
        const header = ["id", "name", "merchant", "category", "status", "created_at"];
        const rows = filtered.map((r) => header.map((h) => JSON.stringify(r[h] ?? "")).join(","));
        const csv = [header.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `businesses_export_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // create handler
    const handleCreate = (form) => {
        const id = Date.now();
        setBusinesses((s) => [{ id, created_at: new Date().toISOString().slice(0, 10), ...form }, ...s]);
    };

    // edit handler
    const handleEditSave = (form) => {
        setBusinesses((s) => s.map((b) => (b.id === form.id ? { ...b, ...form } : b)));
    };

    // delete handler
    const handleDelete = (id) => {
        if (!window.confirm("Delete this business?")) return;
        setBusinesses((s) => s.filter((b) => b.id !== id));
    };

    return (
        <div className="min-h-screen p-6">
            {/* header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Business Management</h1>
                <p className="text-sm text-gray-600">Overview of all registered businesses, merchants and analytics</p>
            </div>

            {/* Top summary cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <TopCard title="Total Businesses" value={totalBusinesses} subtitle="All time" icon={<Building2 className="w-6 h-6" />} gradient="from-[#06B6D4] to-[#0EA5A7]" />
                <TopCard title="Active Businesses" value={activeBusinesses} subtitle="Currently active" icon={<Store className="w-6 h-6" />} gradient="from-[#3B82F6] to-[#7C3AED]" />
                <TopCard title="Merchants" value={merchantsWithBiz} subtitle="Merchants with businesses" icon={<BarChart2 className="w-6 h-6" />} gradient="from-[#EC3186] to-[#6C4AE5]" />
                <TopCard title="Monthly Growth" value={`${mockMonthlyGrowth[mockMonthlyGrowth.length - 1]} new`} subtitle="Latest month" icon={<PieChart className="w-6 h-6" />} gradient="from-[#F97316] to-[#FFB020]" />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-gray-700">Businesses by Merchant</h3>
                        <div className="text-xs text-gray-500">Counts</div>
                    </div>
                    <div style={{ height: 400 }}>
                        <HighchartsReact highcharts={Highcharts} options={merchantsChartOptions} />
                    </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-gray-700">Category Distribution</h3>
                        <div className="text-xs text-gray-500">Breakdown</div>
                    </div>
                    <div style={{ height: 340 }}>
                        <HighchartsReact highcharts={Highcharts} options={donut3DOptions} />
                    </div>
                </div>
            </div>

            {/* Actions & Search */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 w-64">
                    <Search className="text-gray-500 mr-2" />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search businesses..." className="bg-transparent outline-none text-sm w-full" />
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={exportCSV} className="px-3 py-2 bg-white border rounded-md text-sm">Export CSV</button>
                    <button
                        onClick={handleCreateBusiness}
                        className="px-3 py-2 bg-[#EC3186] text-white rounded-md text-sm flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Create Business
                    </button>
                </div>
            </div>

            {/* Loading / error */}
            {loading && <div className="flex items-center gap-2 text-gray-600"><Loader2 className="animate-spin" /> Loading businesses...</div>}
            {error && <div className="text-red-500 text-sm mb-4">{error}</div>}

            {/* Table */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Business Id</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Business</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Merchant</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Category</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Created</th>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {filtered.map((b) => (
                                <tr key={b.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{b.id}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{b.name}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{b.merchant}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{b.category}</td>
                                    <td className="px-4 py-4 whitespace-nowrap">
                                        <span className={`text-xs px-3 py-1 rounded-full ${b.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.status}</span>
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{b.created_at}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <button onClick={() => setEditItem(b)} className="text-sky-600 hover:text-sky-800"><Edit className="w-4 h-4" /></button>
                                            <button onClick={() => handleDelete(b.id)} className="text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-sm text-gray-500">No businesses found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modals */}
            <BusinessModal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSave={(form) => handleCreate(form)}
            />

            <BusinessModal
                open={!!editItem}
                initial={editItem}
                onClose={() => setEditItem(null)}
                onSave={(form) => {
                    // if editing object contains id, keep it; else attach id
                    if (editItem && editItem.id) {
                        handleEditSave({ id: editItem.id, ...form });
                    } else {
                        handleCreate(form);
                    }
                    setEditItem(null);
                }}
            />
        </div>
    );

    // local CRUD helpers used above defined here for closure access
    //   function handleCreate(form) {
    //     const id = Date.now();
    //     setBusinesses((s) => [{ id, created_at: new Date().toISOString().slice(0, 10), ...form }, ...s]);
    //   }

    //   function handleEditSave(form) {
    //     setBusinesses((s) => s.map((b) => (b.id === form.id ? { ...b, ...form } : b)));
    //   }

    //   function handleDelete(id) {
    //     if (!window.confirm("Are you sure you want to delete this business?")) return;
    //     setBusinesses((s) => s.filter((b) => b.id !== id));
    //   }
}
