import React, { useEffect, useState } from "react";
import {
    Trophy,
    Search,
    Download,
    Coins,
    Gift,
    Coffee,
    Clock,
    Stamp,
    CheckCircle2,
    Star,
    CreditCard,
} from "lucide-react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import merchantTiresServices from "../services/merchantTiresService";
import { icon } from "leaflet";

const LoyaltyTransactionHistory = () => {
    const transaction = [
        {
            icon: <Coins className="text-[#EC3186]" size={18} />,
            name: "Points Earned",
            amount: "+500",
            date: "2024-01-15",
            desc: "Purchase at The Coffee Corner",
            color: "text-green-600",
        },
        {
            icon: <Gift className="text-[#EC3186]" size={18} />,
            name: "Points Redeemed",
            amount: "-250",
            date: "2024-01-20",
            desc: "Redeemed for a discount",
            color: "text-red-500",
        },
        {
            icon: <Stamp className="text-[#EC3186]" size={18} />,
            name: "Stamps Issued",
            amount: "+2",
            date: "2024-02-05",
            desc: "Visited The Coffee Corner twice",
            color: "text-green-600",
        },
        {
            icon: <Coffee className="text-[#EC3186]" size={18} />,
            name: "Stamps Redeemed",
            amount: "-2",
            date: "2024-02-10",
            desc: "Redeemed for a free coffee",
            color: "text-red-500",
        },
        {
            icon: <Coins className="text-[#EC3186]" size={18} />,
            name: "Points Earned",
            amount: "+1000",
            date: "2024-02-15",
            desc: "Referral bonus",
            color: "text-green-600",
        },
        {
            icon: <Clock className="text-[#EC3186]" size={18} />,
            name: "Points Expired",
            amount: "-100",
            date: "2024-03-01",
            desc: "Points expired due to inactivity",
            color: "text-red-500",
        },
    ];

    const [transactions, setTransactions] = useState([]);
    const [tierProgress, setTierProgress] = useState(null);
    const [summary, setSummary] = useState(null);



    const getTransactionIcon = (type) => {
        switch (type) {
            case "points_earned":
                return <Coins className="text-[#EC3186]" size={18} />;
            case "points_redeemed":
                return <Gift className="text-[#EC3186]" size={18} />;
            case "stamps_issued":
                return <Stamp className="text-[#EC3186]" size={18} />;
            case "stamps_redeemed":
                return <Coffee className="text-[#EC3186]" size={18} />;
            case "points_expired":
                return <Clock className="text-[#EC3186]" size={18} />;
            default:
                return <Coins className="text-[#EC3186]" size={18} />;
        }
    }

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await merchantTiresServices.getLoyaltyTransactions();
                console.log("✅ Loyalty Transactions:", res);

                const normalized = (res?.transactions || []).map((t) => ({
                    icon: getTransactionIcon(t.transaction_type),
                    name: t.transaction_type.replace("_", " ").toUpperCase(),
                    amount:
                        t.transaction_type.includes("redeemed") ||
                            t.transaction_type.includes("expired")
                            ? `-${t.amount}`
                            : `+${t.amount}`,
                    date: t.date,
                    desc: t.description,
                    color:
                        t.transaction_type.includes("redeemed") ||
                            t.transaction_type.includes("expired")
                            ? "text-red-500"
                            : "text-green-600",
                }));

                setTransactions(normalized);
                setTierProgress(res?.tier_progress || null);
                setSummary(res?.summary || null);


            } catch (error) {
                console.error("❌ Loyalty Transaction Error:", error);
            }
        };

        fetchTransactions();
    }, []);

    const handleCreateTransaction = async () => {
        try {
            const payload = {
                loyalty_transaction: {
                    loyalty_program_id: 1, // can be dynamic later
                    transaction_type: "points_earned",
                    amount: 100,
                    date: new Date().toISOString().split("T")[0],
                    description: "Manual points adjustment",
                },
            };

            console.log("📤 Creating Loyalty Transaction:", payload);

            await merchantTiresServices.createLoyaltyTransaction(payload);

            alert("Transaction created successfully!");

            // 🔄 Refresh transactions after create
            const res = await merchantTiresServices.getLoyaltyTransactions();

            const normalized = (res?.transactions || []).map((t) => ({
                icon: getTransactionIcon(t.transaction_type),
                name: t.transaction_type.replace("_", " ").toUpperCase(),
                amount:
                    t.transaction_type.includes("redeemed") ||
                        t.transaction_type.includes("expired")
                        ? `-${t.amount}`
                        : `+${t.amount}`,
                date: t.date,
                desc: t.description,
                color:
                    t.transaction_type.includes("redeemed") ||
                        t.transaction_type.includes("expired")
                        ? "text-red-500"
                        : "text-green-600",
            }));

            setTransactions(normalized);
            setTierProgress(res?.tier_progress || null);
            setSummary(res?.summary || null);

        } catch (error) {
            console.error("❌ Create Transaction Error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-[#fcd600ff] text-gray-800 font-sans pt-32 px-12 relative overflow-hidden">
            {/* Main Content */}
            <main className="px-12 relative z-10">
                {/* Header Section */}
                <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-white py-2">
                            Loyalty Transaction History
                        </h1>
                        <p className="text-white text-lg max-w-2xl">
                            View and filter all loyalty-related transactions, including points
                            earned, redeemed, and expired.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <NeonGradientButton
                            label="Export Report"
                            icon={<Download size={20} />}
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            rounded="lg"
                            className="px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl"
                        />
                        <NeonGradientButton
                            label="Create"
                            icon={<CreditCard size={20} />}
                            onClick={handleCreateTransaction} // 🔥 TEMP hook
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            rounded="lg"
                            className="px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl"
                        />
                    </div>
                </div>
                <p className="text-white text-lg">
                    Current Balance: <span className="font-bold">{summary?.current_balance ?? 0}</span> points
                </p>


                {/* Tier Progress Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-10">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-[#EC3186]">
                            Your Tier Progress
                        </h2>
                        <div className="flex items-center gap-2 text-[#EC3186] font-semibold text-sm">
                            <Trophy size={18} />
                            Current Tier: {tierProgress?.current_tier ?? "—"}
                        </div>

                    </div>
                    <p className="text-gray-600 mb-4">
                        Keep earning points to unlock new rewards!
                    </p>

                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 font-medium">
                            {tierProgress?.current_tier ?? "—"}
                        </span>
                        <span className="text-gray-700 font-medium">
                            {tierProgress?.next_tier ?? "Max Tier"}
                        </span>

                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div
                            className="bg-[#EC3186] h-2 rounded-full"
                            style={{ width: "45%" }}
                        ></div>
                    </div>
                    <p className="text-gray-600 text-sm">
                        {tierProgress?.next_tier
                            ? <>You are <span className="text-[#EC3186] font-semibold">
                                {tierProgress.points_to_next_tier} points
                            </span> away from reaching {tierProgress.next_tier}</>
                            : "You have reached the highest tier 🎉"}
                    </p>

                </div>

                {/* Benefits Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-10">
                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Current Tier */}
                        <div>
                            <h3 className="text-xl font-bold text-[#EC3186] mb-3">
                                Current Tier Benefits (Silver)
                            </h3>
                            <ul className="space-y-3 text-gray-700 text-base">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span>1.25x points multiplier on all purchases</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span>Birthday reward (200 bonus points)</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span>Early access to sales</span>
                                </li>
                            </ul>
                        </div>

                        {/* Next Tier */}
                        <div>
                            <h3 className="text-xl font-bold text-[#EC3186] mb-3">
                                Next Tier Preview (Gold)
                            </h3>
                            <ul className="space-y-3 text-gray-700 text-base">
                                <li className="flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-500" />
                                    <span>1.5x points multiplier on all purchases</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-500" />
                                    <span>Exclusive access to Gold-tier rewards</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-500" />
                                    <span>Priority customer support</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>


                {/* Stats Section */}
                <div className="grid md:grid-cols-4 gap-6 mb-10">
                    {[
                        {
                            label: "Total Points Earned",
                            value: summary?.total_points_earned ?? 0,
                            color: "text-green-600",
                        },
                        {
                            label: "Total Points Redeemed",
                            value: `-${summary?.total_points_redeemed ?? 0}`,
                            color: "text-red-500",
                        },
                        {
                            label: "Total Stamps Earned",
                            value: summary?.total_stamps_earned ?? 0,
                            color: "text-green-600",
                        },
                        {
                            label: "Total Stamps Redeemed",
                            value: `-${summary?.total_stamps_redeemed ?? 0}`,
                            color: "text-red-500",
                        },
                    ]
                        .map((stat, i) => (
                            <div
                                key={i}
                                className="bg-white p-6 rounded-2xl shadow-sm text-center border border-gray-100"
                            >
                                <p className="text-gray-600 text-sm">{stat.label}</p>
                                <p className={`${stat.color} font-bold text-3xl mt-2`}>{stat.value}</p>
                            </div>
                        ))}
                </div>

                {/* Transactions Table */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-12">
                    <h1 className="text-2xl text-[#EC3186] pb-4 font-semibold">Transactions Table</h1>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 ">

                        <div className="relative w-full md:w-1/2">
                            <Search className="absolute left-3 top-3 w-6 h-6 text-[#EC3186]" />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="w-full border border-gray-200 rounded-lg pl-12 pr-3 py-2.5 text-lg focus:ring-2 focus:ring-[#EC3186] focus:outline-none"
                            />
                        </div>

                        <div className="flex gap-6">
                            <select className="border border-gray-200 rounded-lg py-2 px-3 text-lg focus:ring-2 focus:ring-[#EC3186] focus:outline-none">
                                <option>Type</option>
                                <option>Points</option>
                                <option>Stamps</option>
                            </select>

                            <select className="border border-gray-200 rounded-lg py-2 px-3 text-lg focus:ring-2 focus:ring-[#EC3186] focus:outline-none">
                                <option>Date Range</option>
                                <option>Last 7 days</option>
                                <option>Last 30 days</option>
                            </select>

                            <button className="bg-[#EC3186] hover:bg-[#d32e78] text-white text-lg font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-md transition">
                                <Download size={16} /> Export
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead>
                                <tr className="text-gray-500 text-lg border-b">
                                    <th className="px-4 py-3 font-semibold">Transaction</th>
                                    <th className="px-4 py-3 font-semibold">Amount</th>
                                    <th className="px-4 py-3 font-semibold">Date</th>
                                    <th className="px-4 py-3 font-semibold">Description</th>
                                    <th className="px-4 py-3 font-semibold text-right"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((t, i) => (
                                    <tr
                                        key={i}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                                    >
                                        <td className="px-4 py-4 flex items-center gap-3">
                                            {t.icon}
                                            <span className="font-medium text-gray-800">{t.name}</span>
                                        </td>
                                        <td className={`px-4 py-4 font-semibold ${t.color}`}>
                                            {t.amount}
                                        </td>
                                        <td className="px-4 py-4 text-gray-600">{t.date}</td>
                                        <td className="px-4 py-4 text-gray-600">{t.desc}</td>
                                        <td className="px-4 py-4 text-right">
                                            <button className="border border-gray-200 hover:border-[#EC3186] text-gray-600 hover:text-[#EC3186] px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 ml-auto transition">
                                                Details →
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-6 text-sm text-gray-600">
                        <button className="border rounded-lg px-3 py-1 hover:bg-gray-100 transition">
                            ← Previous
                        </button>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1 bg-[#EC3186] text-white rounded-lg font-semibold">
                                1
                            </button>
                            <button className="px-3 py-1 rounded-lg hover:bg-gray-100">2</button>
                            <button className="px-3 py-1 rounded-lg hover:bg-gray-100">3</button>
                            <span>...</span>
                            <button className="px-3 py-1 rounded-lg hover:bg-gray-100">10</button>
                        </div>
                        <button className="border rounded-lg px-3 py-1 hover:bg-gray-100 transition">
                            Next →
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LoyaltyTransactionHistory;
