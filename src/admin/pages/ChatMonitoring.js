import React, { useEffect, useMemo, useState } from "react";
import { useToast } from "../../components/Toast/toastContext";
import {
    MessageCircle,
    AlertTriangle,
    Clock,
    User,
    Store,
    Shield,
    ChevronRight,
    Flag,
    Ticket,

} from "lucide-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import chatMonitoringService from "../../services/chatMonitoringService";

/* ======================================================
   CONSTANTS
====================================================== */
const ROLES = ["user", "merchant", "cashier", "system"];
const SLA_MINUTES = 15;

/* ======================================================
   MOCK DATA (API / SOCKET READY)
====================================================== */
function generateChats(count = 140) {
    return Array.from({ length: count }).map((_, i) => {
        const lastAt = Date.now() - Math.random() * 60 * 60 * 1000;
        return {
            id: `CHAT-${9000 + i}`,
            participants: {
                from: ROLES[i % ROLES.length],
                to: ROLES[(i + 1) % ROLES.length],
            },
            context: {
                rewardId: i % 3 === 0 ? `RWD-${i}` : null,
                storeId: i % 2 === 0 ? `STR-${i}` : null,
            },
            role: ROLES[i % ROLES.length], // ADDED (for role chart)
            lastMessage: "Need help with reward redemption",
            lastMessageAt: lastAt,
            awaitingReply: Math.random() > 0.6,
            escalated: i % 12 === 0,
            flagged: i % 15 === 0,
            reports: [], // ADDED — user/merchant/cashier reports
            locked: false,
            messages: [
                { from: "user", text: "Hi, I need help", at: lastAt - 20000 },
                { from: "merchant", text: "Sure, checking", at: lastAt - 10000 },
            ],
            responseTimes: Array.from({ length: 5 }).map(
                () => Math.round(Math.random() * 12 + 2)
            ), // ADDED
        };
    });
}

const CHATS = generateChats();

/* ======================================================
   UI HELPERS
====================================================== */
const RoleBadge = ({ r }) => {
    const map = {
        user: "bg-blue-100 text-blue-700",
        merchant: "bg-green-100 text-green-700",
        cashier: "bg-purple-100 text-purple-700",
        system: "bg-gray-200 text-gray-700",
    };
    return <span className={`px-2 py-1 text-xs rounded-full ${map[r]}`}>{r}</span>;
};

const TopCard = ({ title, value, subtitle, gradient, spark, icon }) => (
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

/* ======================================================
   FRAUD & ABUSE RULES (ADDED)
====================================================== */
function detectFraud(chat) {
    const keywords = ["refund", "hack", "free", "bypass", "chargeback"];
    const text = (chat.messages || [])
        .map(m => (m.text || m.message || "").toLowerCase())
        .join(" ");

    const idleMinutes = (Date.now() - chat.lastMessageAt) / 60000;

    return (
        keywords.some(k => text.includes(k)) ||
        idleMinutes > SLA_MINUTES * 2 ||
        chat.flagged
    );
}
function getSeverity(chat) {
    let score = 0;

    const keywords = ["hack", "refund", "chargeback", "bypass", "free"];

    // ✅ SAFE message text extraction
    const text = (chat.messages || [])
        .map(m => (m.text || m.message || "").toLowerCase())
        .join(" ");

    if (keywords.some(k => text.includes(k))) score += 3;

    const idleMinutes =
        chat.lastMessageAt
            ? (Date.now() - chat.lastMessageAt) / 60000
            : 0;

    if (idleMinutes > SLA_MINUTES * 2) score += 2;

    if (chat.flagged || (chat.reports?.length || 0) > 0) score += 3;
    if (chat.escalated) score += 2;

    if (score >= 6) return "high";
    if (score >= 3) return "medium";
    return "low";
}

const SeverityBadge = ({ s }) => {
    const map = {
        low: "bg-green-100 text-green-700",
        medium: "bg-yellow-100 text-yellow-700",
        high: "bg-red-100 text-red-700",
    };
    return (
        <span className={`px-2 py-1 text-xs rounded-full ${map[s]}`}>
            {s.toUpperCase()}
        </span>
    );
};


function reportChat(chatId, payload) {
    return {
        by: payload.by, // user | merchant | cashier
        reason: payload.reason, // fraud | abuse | impersonation | other
        note: payload.note || "",
        at: Date.now(),
    };
}

/* ======================================================
   SAVED ADMIN VIEWS (ADDED)
====================================================== */
const SAVED_VIEWS = {
    all: () => true,
    awaiting: c => c.awaitingReply,
    sla: c => (Date.now() - c.lastMessageAt) / 60000 > SLA_MINUTES,
    escalated: c => c.escalated,
    fraud: detectFraud,
};

/* ======================================================
   MAIN COMPONENT
====================================================== */
export default function ChatMonitoring() {
    // const [chats, setChats] = useState(CHATS);
    const { showToast } = useToast();
    const [page, setPage] = useState(1);
    // const [selectedChat, setSelectedChat] = useState(null);
    const [view, setView] = useState("all");
    const [tickets, setTickets] = useState([]); // ADDED
    const [suspendedEntities, setSuspendedEntities] = useState([]);
    const [volumeData, setVolumeData] = useState([]);
    const [roleData, setRoleData] = useState([]);
    const [escalationData, setEscalationData] = useState([]);

    useEffect(() => {
        chatMonitoringService.getVolume().then(res => {
            if (!Array.isArray(res)) return;

            setVolumeData({
                categories: res.map(i => i.date),
                data: res.map(i => i.count),
            });
        });
    }, []);


    useEffect(() => {
        chatMonitoringService.getByRole().then(res => {
            console.log("🥧 [Role Chart]", res);

            if (!res || typeof res !== "object") return;

            setRoleData(
                Object.entries(res).map(([role, count]) => ({
                    name: role,
                    y: count,
                }))
            );
        });
    }, []);

    useEffect(() => {
        chatMonitoringService.getEscalationRate().then(res => {
            console.log("📈 [Escalation Chart]", res);

            if (!res) return;

            setEscalationData([
                res.resolved_in_chat || 0,
                res.escalated || 0,
            ]);
        });
    }, []);




    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadChats();
    }, [view]);

    async function loadChats() {
        try {
            setLoading(true);
            const res = await chatMonitoringService.getChats({ view });

            const normalized = (res.chats || []).map(c => {
                const from = c.participants?.[0];
                const to = c.participants?.[1];

                return {
                    id: c.id,

                    // ✅ table
                    lastMessage: c.last_message || "—",
                    slaMinutes: c.sla_minutes,
                    escalated: c.escalated,
                    flagged: c.fraud,

                    // ✅ REQUIRED everywhere
                    participants: {
                        from: from?.role || "system",
                        to: to?.role || "system",
                        fromName: from?.name,
                        toName: to?.name,
                    },

                    // ✅ SAFE defaults
                    messages: [],
                    reports: [],
                    locked: false,
                };
            });


            setChats(normalized);
        } catch (err) {
            console.error("Failed to load chats", err);
            setChats([]);
        } finally {
            setLoading(false);
        }
    }

    const [selectedChat, setSelectedChat] = useState(null);
    const [activeChat, setActiveChat] = useState(null);

    useEffect(() => {
        if (!selectedChat) return;

        chatMonitoringService.getChatById(selectedChat.id).then(res => {
            setActiveChat({
                id: selectedChat.id,

                slaMinutes: res.idle_time,
                escalated: res.status === "escalated",
                flagged: res.risk_level !== "low",
                locked: false,

                participants: selectedChat.participants,

                messages: (res.messages || []).map(m => ({
                    from: m.from || m.sender || "system",
                    text: m.text || m.message || "",
                })),

                reports: [],
            });
        });
    }, [selectedChat]);



    /* ===============================
       FILTERED BY VIEW
    ================================ */
    const filteredChats = useMemo(() => {
        if (!Array.isArray(chats)) return [];
        return chats.filter(SAVED_VIEWS[view]);
    }, [chats, view]);

    const [kpis, setKpis] = useState({});

    useEffect(() => {
        chatMonitoringService.getAnalyticsSummary().then(res => {
            const d = res;
            setKpis({
                total: d.total_chats,
                awaiting: d.awaiting_reply,
                escalated: d.escalated,
                fraud: d.fraud_risk,
            });
        });
    }, []);



    /* ===============================
       KPIs
    ================================ */
    // const kpis = useMemo(() => ({
    //     total: chats.length,
    //     awaiting: chats.filter(c => c.awaitingReply).length,
    //     slaBreached: chats.filter(
    //         c => (Date.now() - c.lastMessageAt) / 60000 > SLA_MINUTES
    //     ).length,
    //     escalated: chats.filter(c => c.escalated).length,
    //     fraud: chats.filter(detectFraud).length,
    // }), [chats]);

    const spark = {
        total: Array.from({ length: 7 }).map(() => Math.random() * 100),
        awaiting: Array.from({ length: 7 }).map(() => Math.random() * 40),
        sla: Array.from({ length: 7 }).map(() => Math.random() * 15),
        esc: Array.from({ length: 7 }).map(() => Math.random() * 10),
        fraud: Array.from({ length: 7 }).map(() => Math.random() * 8),
    };

    useEffect(() => {
        if (!chats.length) return;

        setChats(prev =>
            prev.map(c =>
                getSeverity(c) === "high"
                    ? { ...c, locked: true }
                    : c
            )
        );
    }, [chats.length]);

async function handleFlag(chat) {
    try {
        const res = await chatMonitoringService.flagChat(chat.id, {
            reason: "fraud",
            note: "Flagged by admin",
        });

        // ✅ SHOW TOAST
        showToast(
            res?.message || "Chat flagged successfully ✅",
            "success"
        );

        loadChats();

    } catch (err) {
        console.error("❌ Flag failed", err);

        showToast(
            err?.response?.data?.message || "Failed to flag chat ❌",
            "error"
        );
    }
}


    function shouldSuspend(entityId, chats) {
        const highRiskCount = chats.filter(
            c =>
                (c.participants.from === entityId ||
                    c.participants.to === entityId) &&
                getSeverity(c) === "high"
        ).length;

        return highRiskCount >= 2; // configurable threshold
    }
    useEffect(() => {
        chats.forEach(c => {
            const entityId = c.participants.from;
            if (shouldSuspend(entityId, chats)) {
                setSuspendedEntities(prev =>
                    prev.includes(entityId) ? prev : [...prev, entityId]
                );
            }
        });
    }, [chats]);

    // ✅ Always-safe chats reference for charts & counts
    const safeChats = Array.isArray(chats) ? chats : [];

    /* ===============================
       CHARTS (ALL 4)
    ================================ */
    const volumeChart = {
        chart: { type: "areaspline", height: 300 },
        title: { text: "Chat Volume Over Time" },
        xAxis: { categories: volumeData.categories || [] },
        series: [{
            name: "Chats",
            data: volumeData.data || [],
        }],
        credits: { enabled: false },
    };


    const responseTimeChart = {
        chart: { type: "areaspline", height: 300 },
        title: { text: "Response Time (Avg vs P95)" },
        xAxis: { categories: ["10am", "12pm", "2pm", "4pm", "6pm", "8pm"] },
        series: [
            { name: "Avg", data: [3, 4, 3, 5, 4, 3] },
            { name: "P95", data: [8, 9, 7, 12, 10, 9] },
        ],
        credits: { enabled: false },
    };

    const rolePie = {
        chart: { type: "pie", height: 300 },
        title: { text: "Chats by Role" },
        series: [{
            name: "Chats",
            data: roleData,
        }],
        credits: { enabled: false },
    };


    const escalationRateChart = {
        chart: { type: "column", height: 300 },
        title: { text: "Escalation Rate (Chats → Tickets)" },
        xAxis: { categories: ["Resolved in Chat", "Escalated"] },
        series: [{
            name: "Chats",
            data: escalationData,
        }],
        credits: { enabled: false },
    };


    /* ===============================
       PAGINATION (UNCHANGED)
    ================================ */
    const perPage = 10;
    const pages = Math.ceil(filteredChats.length / perPage);
    const slice = filteredChats.slice((page - 1) * perPage, page * perPage);

    /* ===============================
       SUPPORT TICKET ESCALATION (ADDED)
    ================================ */
async function escalateToTicket(chat) {
    try {
        const res = await chatMonitoringService.escalateChat(chat.id, {
            reason: "manual_review",
        });

        showToast(
            res?.message || "Chat escalated successfully 🎫",
            "success"
        );

        loadChats();

    } catch (err) {
        console.error("Escalation failed");

        showToast(
            err?.response?.data?.message || "Escalation failed ❌",
            "error"
        );
    }
}

    /* ===============================
       CHAT DRAWER (EXTENDED)
    ================================ */
    const ChatDrawer = ({ chat }) => {
        if (!chat) return null;

        const minutes = chat.slaMinutes;

        return (
            <div className="fixed inset-0 z-50 flex">
                <div
                    className="flex-1 bg-black/40"
                    onClick={() => setSelectedChat(null)}
                />

                <div className="w-full sm:w-[520px] bg-white p-6 overflow-auto">
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                        {chat.id}
                        <SeverityBadge s={getSeverity(chat)} />
                    </h3>

                    <div className="flex gap-2 mt-2">
                        <RoleBadge r={chat.participants.from} />
                        <ChevronRight size={14} />
                        <RoleBadge r={chat.participants.to} />
                    </div>

                    <div className="mt-3 text-sm">
                        <b>Idle:</b>{" "}
                        <span className={minutes > SLA_MINUTES ? "text-red-600" : ""}>
                            {minutes} min
                        </span>
                    </div>

                    <div className="mt-4">
                        <h4 className="font-medium">Conversation</h4>
                        {chat.messages.map((m, i) => (
                            <div key={i} className="mt-2 p-2 rounded text-sm bg-gray-50">
                                <b>{m.from}:</b> {m.text}
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex gap-2">
                        <button
                            onClick={() => handleFlag(chat)}
                            className="flex items-center gap-2 px-3 py-2 bg-yellow-600 text-white rounded"
                        >
                            <Flag size={16} /> Flag
                        </button>

                        <button
                            onClick={() => escalateToTicket(chat)}
                            className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded"
                        >
                            <Ticket size={16} /> Escalate
                        </button>

                        <button
                            onClick={() => {
                                setSelectedChat(null);
                                setActiveChat(null);
                            }}
                            className="px-3 py-2 border rounded"
                        >
                            Close
                        </button>

                    </div>
                </div>
            </div>
        );
    };


    return (
        <div className="p-6 space-y-6">
            <h2 className="text-2xl font-bold flex gap-2 items-center">
                <MessageCircle className="text-indigo-600" /> Chat Monitoring
            </h2>

            {/* SAVED VIEWS */}
            <div className="flex gap-2 flex-wrap">
                {Object.keys(SAVED_VIEWS).map(v => (
                    <button
                        key={v}
                        onClick={() => setView(v)}
                        className={`px-3 py-1 text-xs rounded-full border ${view === v ? "bg-indigo-600 text-white" : ""
                            }`}
                    >
                        {v.toUpperCase()}
                    </button>
                ))}
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <TopCard title="Total Chats" value={kpis.total} subtitle="All" icon={<MessageCircle />} gradient="from-indigo-600 to-indigo-400" spark={spark.total} />
                <TopCard title="Awaiting Reply" value={kpis.awaiting} subtitle="Pending" icon={<Clock />} gradient="from-blue-600 to-blue-400" spark={spark.awaiting} />
                {/* <TopCard title="SLA Breached" value={kpis.slaBreached} subtitle="Critical" icon={<AlertTriangle />} gradient="from-red-600 to-red-400" spark={spark.sla} /> */}
                <TopCard title="Escalated" value={kpis.escalated} subtitle="To Support" icon={<Shield />} gradient="from-green-600 to-green-400" spark={spark.esc} />
                <TopCard title="Fraud Risk" value={kpis.fraud} subtitle="Flagged" icon={<Flag />} gradient="from-rose-600 to-rose-400" spark={spark.fraud} />
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <HighchartsReact highcharts={Highcharts} options={volumeChart} />
                <HighchartsReact highcharts={Highcharts} options={responseTimeChart} />
                <HighchartsReact highcharts={Highcharts} options={rolePie} />
                <HighchartsReact highcharts={Highcharts} options={escalationRateChart} />
            </div>

            {/* TABLE */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs uppercase">
                        <tr>
                            <th className="px-4 py-3">Chat</th>
                            <th className="px-4 py-3">Participants</th>
                            <th className="px-4 py-3">Last Message</th>
                            <th className="px-4 py-3">SLA</th>
                            <th className="px-4 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {slice.map(c => {
                            const minutes = c.slaMinutes;

                            return (
                                <tr
                                    key={c.id}
                                    className={`border-t ${c.locked ? "bg-red-200" :
                                        detectFraud(c) ? "bg-rose-50" :
                                            minutes > SLA_MINUTES ? "bg-red-50" : ""
                                        }`}

                                >

                                    <td className="px-4 py-3">{c.id}</td>
                                    <td className="px-4 py-3 flex gap-2 items-center">
                                        <RoleBadge r={c.participants.from} />
                                        <ChevronRight size={12} />
                                        <RoleBadge r={c.participants.to} />

                                        {suspendedEntities.includes(c.participants.from) && (
                                            <span className="ml-2 text-xs font-semibold text-red-700">
                                                (SUSPENDED)
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-4 py-3 text-sm">{c.lastMessage}</td>
                                    <td className="px-4 py-3">{minutes} min</td>
                                    <td className="px-4 py-3 text-center">
                                        <button
                                            onClick={() => setSelectedChat(c)}
                                            className="px-3 py-1 text-xs border rounded-full inline-flex gap-1"
                                        >
                                            View <ChevronRight size={12} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>

                </table>

                <div className="flex justify-between px-4 py-4 text-sm">
                    <span>Page {page} of {pages}</span>
                    <div className="flex gap-2">
                        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
                        <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</button>
                    </div>
                </div>
            </div>



            {activeChat && <ChatDrawer chat={activeChat} />}

        </div>
    );
}
