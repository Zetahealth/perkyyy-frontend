import React, { useEffect, useMemo, useState } from "react";
import { useToast } from "../../components/Toast/toastContext";
import {
    LifeBuoy,
    Search,
    Clock,
    AlertTriangle,
    CheckCircle2,
    ChevronRight,
    Server,
    Cpu,
} from "lucide-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import supportTicketsService from "../../services/supportTicketsService";

/* ===============================
   CONSTANTS
================================ */
const STATUSES = ["open", "in_progress", "resolved", "closed"];
const PRIORITIES = ["low", "medium", "high", "critical"];
const SOURCES = ["user", "merchant", "cashier", "api", "system"];
const SLA_LIMIT_HOURS = 48;

/* ===============================
   UI HELPERS
================================ */
const PriorityBadge = ({ p }) => {
    const map = {
        low: "bg-gray-100",
        medium: "bg-blue-100",
        high: "bg-orange-100",
        critical: "bg-red-100",
    };
    return <span className={`px-2 py-1 text-xs rounded ${map[p]}`}>{p}</span>;
};

const TopCard = ({ title, value, subtitle, icon, gradient, spark }) => (
    <div className={`bg-gradient-to-br p-5 rounded-xl text-white shadow ${gradient}`}>
        <div className="flex justify-between">
            <div>
                <p className="text-sm text-white/90">{title}</p>
                <p className="text-3xl font-bold">{value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
        </div>
        <p className="text-xs mt-2">{subtitle}</p>
        <div className="mt-3 h-[60px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spark.map(v => ({ v }))}>
                    <Area dataKey="v" stroke="#fff" fill="#ffffff40" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
);

/* ===============================
   MAIN PAGE
================================ */
export default function SupportTickets() {
    const [tickets, setTickets] = useState([]);
    const [filters, setFilters] = useState({ q: "", status: "", priority: "" });
    const [page, setPage] = useState(1);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const { showToast } = useToast();

    /* ===============================
       API LOAD
    ================================ */
    const loadTickets = async () => {
        try {
            const res = await supportTicketsService.getTickets();
            setTickets(
                Array.isArray(res?.data)
                    ? res.data.map(t => ({
                        ...t,
                        assignedTo: t.assigned_to ? `Admin #${t.assigned_to}` : null
                    }))
                    : []
            );
        } catch (err) {
            console.error("❌ Load failed", err);
        }
    };

    useEffect(() => {
        loadTickets();
    }, []);

    /* ===============================
       KPI CALCULATIONS
    ================================ */
    const safeTickets = Array.isArray(tickets) ? tickets : [];

    const kpis = useMemo(() => ({
        total: safeTickets.length,
        open: safeTickets.filter(t => t.status === "open").length,
        resolved: safeTickets.filter(t => t.status === "resolved").length,
        slaBreached: safeTickets.filter(
            t => Date.now() > new Date(t.sla_due_at || t.slaDeadline)
        ).length,
    }), [safeTickets]);


    const sparkData = {
        total: Array.from({ length: 7 }).map(() => Math.random() * 80),
        open: Array.from({ length: 7 }).map(() => Math.random() * 40),
        sla: Array.from({ length: 7 }).map(() => Math.random() * 20),
        resolved: Array.from({ length: 7 }).map(() => Math.random() * 60),
    };

    /* ===============================
       FILTERING
    ================================ */
    const filtered = useMemo(() => {
        const q = filters.q.toLowerCase();
        return tickets.filter(t => {
            if (filters.status && t.status !== filters.status) return false;
            if (filters.priority && t.priority !== filters.priority) return false;
            if (q && !t.ticket_no?.toLowerCase().includes(q)) return false;
            return true;
        });
    }, [tickets, filters]);

    /* ===============================
       PAGINATION
    ================================ */
    const perPage = 10;
    const pages = Math.ceil(filtered.length / perPage);
    const slice = filtered.slice((page - 1) * perPage, page * perPage);

    /* ===============================
       BULK API ACTIONS
    ================================ */

    const bulkAssign = async () => {
        try {
            await Promise.all(
                selectedIds.map(id =>
                    supportTicketsService.assignTicket(id, 1)
                )
            );
            setTickets(t =>
                t.map(x =>
                    selectedIds.includes(x.id)
                        ? { ...x, status: "in_progress", assignedTo: "Admin" }
                        : x
                )
            );
            setSelectedIds([]);
            console.log("✅ Bulk assign success");
        } catch (err) {
            console.error("❌ Bulk assign failed", err);
        }
    };

    const bulkResolve = async () => {
        try {
            await Promise.all(
                selectedIds.map(id =>
                    supportTicketsService.resolveTicket(id)
                )
            );
            setTickets(t =>
                t.map(x =>
                    selectedIds.includes(x.id)
                        ? { ...x, status: "resolved" }
                        : x
                )
            );
            setSelectedIds([]);
            console.log("✅ Bulk resolve success");
        } catch (err) {
            console.error("❌ Bulk resolve failed", err);
        }
    };

    const bulkEscalate = async () => {
        try {
            await Promise.all(
                selectedIds.map(id =>
                    supportTicketsService.escalateTicket(id)
                )
            );
            setTickets(t =>
                t.map(x =>
                    selectedIds.includes(x.id)
                        ? { ...x, escalated: true }
                        : x
                )
            );
            setSelectedIds([]);
            console.log("✅ Bulk escalate success");
        } catch (err) {
            console.error("❌ Bulk escalate failed", err);
        }
    };

    /* ===============================
       CHARTS
    ================================ */
    const volumeChart = {
        chart: { type: "areaspline", height: 360 },
        title: { text: "Ticket Volume (7 days)" },
        series: [{ data: [22, 30, 18, 44, 29, 31, 38] }],
        credits: { enabled: false },
    };

    const sourcePie = {
        chart: { type: "pie", height: 360 },
        title: { text: "Tickets by Source" },
        series: [{
            data: Object.entries(
                tickets.reduce((a, t) => {
                    a[t.source] = (a[t.source] || 0) + 1;
                    return a;
                }, {})
            ).map(([k, v]) => ({ name: k, y: v }))
        }],
        credits: { enabled: false },
    };

    /* ===============================
       DRAWER
    ================================ */
    const TicketDrawer = ({ ticket }) => {
        if (!ticket) return null;

        const hoursLeft = Math.floor(
            (new Date(ticket.sla_due_at || ticket.slaDeadline) - Date.now()) / 3600000
        );

        return (
            <div className="fixed inset-0 z-50 flex">
                <div className="flex-1 bg-black/40" onClick={() => setSelectedTicket(null)} />
                <div className="w-full sm:w-[520px] bg-white p-6 overflow-auto">
                    <h3 className="text-xl font-semibold">{ticket.subject || ticket.ticket_no}</h3>
                    <p className="text-xs text-gray-500">{ticket.id}</p>

                    <div className="mt-4 space-y-1 text-sm">
                        <div><b>Source:</b> {ticket.source}</div>
                        <div><b>Status:</b> {ticket.status}</div>
                        <div><b>Assigned:</b> {ticket.assignedTo || "Unassigned"}</div>
                        <div className={`${hoursLeft < 0 ? "text-red-600" : ""}`}>
                            <b>SLA:</b> {hoursLeft}h left
                        </div>
                    </div>

                    <div className="mt-6 flex gap-2">

                        {/* ASSIGN */}
                        <button
                            onClick={async () => {
                                try {
                                    const res = await supportTicketsService.assignTicket(ticket.id, 1);

                                    showToast(
                                        res?.message || "Ticket assigned successfully ✅",
                                        "success"
                                    );

                                    loadTickets();
                                    setSelectedTicket(null);

                                } catch (err) {
                                    showToast(
                                        err?.response?.data?.message || "Assign failed ❌",
                                        "error"
                                    );
                                }
                            }}
                            className="px-3 py-2 bg-indigo-600 text-white rounded"
                        >
                            Assign
                        </button>

                        {/* RESOLVE */}
                        <button
                            onClick={async () => {
                                try {
                                    const res = await supportTicketsService.resolveTicket(ticket.id);

                                    showToast(
                                        res?.message || "Ticket resolved successfully ✅",
                                        "success"
                                    );

                                    loadTickets();
                                    setSelectedTicket(null);

                                } catch (err) {
                                    showToast(
                                        err?.response?.data?.message || "Resolve failed ❌",
                                        "error"
                                    );
                                }
                            }}
                            className="px-3 py-2 bg-green-600 text-white rounded"
                        >
                            Resolve
                        </button>

                        {/* ESCALATE */}
                        <button
                            onClick={async () => {
                                try {
                                    const res = await supportTicketsService.escalateTicket(ticket.id);

                                    showToast(
                                        res?.message || "Ticket escalated 🚨",
                                        "success"
                                    );

                                    loadTickets();
                                    setSelectedTicket(null);

                                } catch (err) {
                                    showToast(
                                        err?.response?.data?.message || "Escalate failed ❌",
                                        "error"
                                    );
                                }
                            }}
                            className="px-3 py-2 bg-red-600 text-white rounded"
                        >
                            Escalate
                        </button>

                    </div>
                </div>
            </div>
        );
    };

    /* ===============================
       RENDER
    ================================ */
    return (
        <div className="p-6 space-y-6">
            <h2 className="text-2xl font-bold flex gap-2">
                <LifeBuoy className="text-indigo-600" /> Support Tickets
            </h2>

            {/* KPI CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <TopCard title="Total" value={kpis.total} subtitle="All" icon={<Server />} gradient="from-indigo-600 to-indigo-400" spark={sparkData.total} />
                <TopCard title="Open" value={kpis.open} subtitle="Pending" icon={<Cpu />} gradient="from-blue-600 to-blue-400" spark={sparkData.open} />
                <TopCard title="SLA Breach" value={kpis.slaBreached} subtitle="Critical" icon={<AlertTriangle />} gradient="from-yellow-600 to-yellow-400" spark={sparkData.sla} />
                <TopCard title="Resolved" value={kpis.resolved} subtitle="Done" icon={<CheckCircle2 />} gradient="from-green-600 to-green-400" spark={sparkData.resolved} />
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <HighchartsReact highcharts={Highcharts} options={volumeChart} />
                <HighchartsReact highcharts={Highcharts} options={sourcePie} />
            </div>

            {/* BULK BAR */}
            {selectedIds.length > 0 && (
                <div className="bg-indigo-50 p-3 rounded flex gap-2">
                    <button onClick={bulkAssign}>Assign</button>
                    <button onClick={bulkResolve}>Resolve</button>
                    <button onClick={bulkEscalate}>Escalate</button>
                </div>
            )}

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs uppercase">
                        <tr>
                            <th className="px-3">
                                <input type="checkbox"
                                    onChange={e => setSelectedIds(e.target.checked ? slice.map(s => s.id) : [])}
                                />
                            </th>
                            <th className="px-4 py-3">Ticket</th>
                            <th className="px-4 py-3">Source</th>
                            <th className="px-4 py-3">Priority</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Assigned</th>
                            <th className="px-4 py-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {slice.map(t => (
                            <tr key={t.id} className={`border-t ${Date.now() > new Date(t.sla_due_at || t.slaDeadline) ? "bg-red-50" : ""}`}>
                                <td className="px-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(t.id)}
                                        onChange={() =>
                                            setSelectedIds(s =>
                                                s.includes(t.id) ? s.filter(x => x !== t.id) : [...s, t.id]
                                            )
                                        }
                                    />
                                </td>
                                <td className="px-4 py-3">
                                    <div className="font-medium">{t.ticket_no || t.subject}</div>
                                    <div className="text-xs text-gray-500">{t.id}</div>
                                </td>
                                <td className="px-4 py-3 uppercase text-xs">{t.source}</td>
                                <td className="px-4 py-3"><PriorityBadge p={t.priority} /></td>
                                <td className="px-4 py-3">{t.status}</td>
                                <td className="px-4 py-3">{t.assignedTo || "Unassigned"}</td>
                                <td className="px-4 py-3 text-center">
                                    <button onClick={() => setSelectedTicket(t)} className="flex items-center text-xs border px-3 py-1 rounded-full">
                                        View <ChevronRight size={12} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="flex justify-between px-4 py-6 text-sm">
                    <span>Page {page} of {pages}</span>
                    <div className="flex gap-2">
                        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
                        <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</button>
                    </div>
                </div>
            </div>

            {selectedTicket && <TicketDrawer ticket={selectedTicket} />}
        </div>
    );
}
