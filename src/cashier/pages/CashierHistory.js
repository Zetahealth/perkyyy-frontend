// src/cashier/pages/CashierHistory.jsx
import React, { useState, useEffect } from "react";
import {
  Search,
  Gift,
  PlusCircle,
  MinusCircle,
  TrendingUp,
  TrendingDown,
  FileText,
  X,
  Crown,
  Stamp,
  Download,
  User,
  Clock,
} from "lucide-react";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { FaChartPie } from "react-icons/fa";
import cashierProfileService from "../../services/cashireService/cashierProfileService";
import CashierManageService from "../../services/merchantService/CashierManageService";

/* ------------------ Dummy Data ------------------ */
// const dummyTransactions = [
//   { id: 1, user: "Amit Sharma", type: "Redeem", points: -50, reward: "Free Cappuccino", tier: "Gold", status: "Success", date: "Oct 25, 2025", time: "4:30 PM" },
//   { id: 2, user: "Maria Santos", type: "Scan", points: +20, reward: "Added Points", tier: "Silver", status: "Success", date: "Oct 25, 2025", time: "3:10 PM" },
//   { id: 3, user: "John Dela Cruz", type: "Redeem", points: -80, reward: "20% Off Next Order", tier: "Gold", status: "Pending", date: "Oct 24, 2025", time: "7:15 PM" },
//   { id: 4, user: "Amit Sharma", type: "Scan", points: +15, reward: "Stamp Earned", tier: "Platinum", status: "Success", date: "Oct 23, 2025", time: "5:20 PM" },
//   { id: 5, user: "Carlo Reyes", type: "Redeem", points: -100, reward: "Free Drink", tier: "Gold", status: "Refunded", date: "Oct 21, 2025", time: "6:45 PM" },
// ];

// const stampPrograms = [
//   { name: "Coffee Lovers Card", totalCards: 420, active: 310, completed: 110 },
//   { name: "Snack Rewards", totalCards: 280, active: 190, completed: 90 },
//   { name: "Holiday Promo", totalCards: 150, active: 100, completed: 50 },
// ];

// const trendData = [
//   { month: "Jun", scans: 80, redeems: 40 },
//   { month: "Jul", scans: 90, redeems: 60 },
//   { month: "Aug", scans: 110, redeems: 70 },
//   { month: "Sep", scans: 130, redeems: 85 },
//   { month: "Oct", scans: 150, redeems: 120 },
// ];

// const topTiers = [
//   { tier: "Platinum", users: 12 },
//   { tier: "Gold", users: 34 },
//   { tier: "Silver", users: 50 },
//   { tier: "Bronze", users: 28 },
// ];

const COLORS = ["#EC3186", "#FFD600", "#16a34a", "#2A2220"];

/* ------------------ Main Component ------------------ */
const CashierHistory = () => {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTxn, setSelectedTxn] = useState(null);


  function getCurrentUserId() {
    try {
      const raw = localStorage.getItem("currentUser");
      if (!raw) return null;

      const user = JSON.parse(raw);
      return user?.id || user?.user_id || null;
    } catch (e) {
      console.error("❌ Invalid user in localStorage", e);
      return null;
    }
  }


  const USER_ID = getCurrentUserId();

  const [summary, setSummary] = useState({
    total_scans: 0,
    total_redeems: 0,
    points_given: 0,
    points_redeemed: 0,
  });

  const [trendData, setTrendData] = useState([]);
  const [tierData, setTierData] = useState([]);
  const [stampPrograms, setStampPrograms] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stampsTrend, setStampsTrend] = useState([]);
  const [redeemsTrend, setRedeemsTrend] = useState([]);


  useEffect(() => {
    if (!USER_ID) {
      console.warn("⚠️ No USER_ID found for cashier history");
      return;
    }

    const fetchCashierHistory = async () => {
      try {
        console.log("🚀 Loading cashier history dashboard for user:", USER_ID);

        const res =
          await cashierProfileService.getCashierHistoryDashboard(USER_ID);

        console.log("🧾 Raw History API Response:", res);

        /* ---------- SUMMARY ---------- */
        // setSummary(res.summary);

        /* ---------- MONTHLY TREND ---------- */
        const formattedTrend = res.monthly_trend.months.map((month, i) => ({
          month,
          scans: res.monthly_trend.scans[i] ?? 0,
          redeems: res.monthly_trend.redeems[i] ?? 0,
        }));
        setTrendData(formattedTrend);

        /* ---------- TIER DISTRIBUTION ---------- */
        const formattedTiers = Object.entries(res.tier_distribution).map(
          ([tier, users]) => ({
            tier: tier.charAt(0).toUpperCase() + tier.slice(1),
            users,
          })
        );
        setTierData(formattedTiers);
        /* ---------- STAMP PROGRAMS ---------- */
        const formattedPrograms = res.stamp_programs.map((p) => ({
          name: p.name,
          totalCards: p.total_cards,
          active: p.active,
          completed: p.completed,
        }));
        setStampPrograms(formattedPrograms);


        /* ---------- TRANSACTIONS ---------- */
        // setTransactions(Array.isArray(res.history) ? res.history : []);

        console.log("✅ Cashier history state updated successfully");
      } catch (error) {
        console.error("❌ Failed loading cashier history:", error);
      }
    };

    fetchCashierHistory();
  }, [USER_ID]);
  const fetchCashierSummary = async () => {
    try {

      const user = JSON.parse(
        localStorage.getItem("currentUser")
      );

      const business_id = user?.business_id;

      const currentCashierId =
        user?.id || user?.user_id;

      const res =
        await CashierManageService.getCashiersByBusiness(
          business_id
        );

      console.log(
        "📊 Summary Cashier Data:",
        res
      );

      // ✅ Find current cashier only
      const currentCashier =
        res.cashiers.find(
          (c) => c.id === currentCashierId
        );

      if (!currentCashier) {
        console.warn("Cashier not found");
        return;
      }

      setSummary({
        total_scans:
          currentCashier.customers_count || 0,

        total_redeems:
          currentCashier.stamps_today || 0,

        points_given:
          currentCashier.stamps_month || 0,

        points_redeemed:
          currentCashier.last_active || "N/A",
      });

    } catch (error) {

      console.error(
        "❌ Failed to load cashier summary:",
        error
      );
    }
  };
  useEffect(() => {
    fetchCashierSummary();
  }, []);

  const fetchRecentActivities = async () => {
    try {

      const user = JSON.parse(
        localStorage.getItem("currentUser")
      );

      const business_id = user?.business_id;

      const currentCashierId =
        user?.id || user?.user_id;

      const res =
        await CashierManageService.getRecentActivities(
          business_id
        );

      console.log(
        "📡 Recent Activities:",
        res
      );

      // ✅ Find current cashier only
      const currentCashier =
        res.find(
          (c) =>
            c.cashier_id === currentCashierId
        );

      if (!currentCashier) {
        console.warn(
          "No recent activities found"
        );

        setTransactions([]);
        return;
      }

      // ✅ Format transactions for table
      const formattedTransactions =
        currentCashier.transactions.map(
          (t, index) => ({

            id: index + 1,

            user:
              `User #${t.user_id}`,

            type:
              t.redeemed
                ? "Redeem"
                : "Scan",

            reward:
              t.redeemed
                ? "Reward Redeemed"
                : `${t.stamps} Stamp(s) Added`,

            tier: "Standard",

            status:
              t.redeemed
                ? "Success"
                : "Completed",

            points:
              t.redeemed
                ? -t.stamps
                : +t.stamps,

            date: new Date(
              t.date
            ).toLocaleDateString(),

            time: new Date(
              t.date
            ).toLocaleTimeString(),
          })
        );

      setTransactions(
        formattedTransactions
      );

    } catch (error) {

      console.error(
        "❌ Failed to load recent activities:",
        error
      );
    }
  };

  useEffect(() => {
    fetchRecentActivities();
  }, []);



  const fetchTrendCharts = async () => {
    try {

      const user = JSON.parse(
        localStorage.getItem("currentUser")
      );

      const cashier_id =
        user?.id || user?.user_id;

      // ✅ Separate API calls
      const [
        stampTrendRes,
        redeemTrendRes
      ] = await Promise.all([

        cashierProfileService.getStampTrend(
          cashier_id
        ),

        cashierProfileService.getRedeemTrend(
          cashier_id
        ),
      ]);

      console.log(
        "📈 Stamp Trend:",
        stampTrendRes
      );

      console.log(
        "📉 Redeem Trend:",
        redeemTrendRes
      );

      // ✅ Stamp Trend
      setStampsTrend(
        stampTrendRes?.stamp_trend || []
      );

      // ✅ Redeem Trend
      setRedeemsTrend(
        redeemTrendRes?.redeem_trend || []
      );

    } catch (error) {

      console.error(
        "❌ Failed loading trend charts:",
        error
      );
    }
  };
  useEffect(() => {
    fetchTrendCharts();
  }, []);


  const filteredTransactions = transactions.filter((t) => {
    const matchesFilter = filter === "All" || t.type === filter;
    const matchesSearch =
      (t.user || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.reward || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });


  // const totalScans = dummyTransactions.filter((t) => t.type === "Scan").length;
  // const totalRedeems = dummyTransactions.filter((t) => t.type === "Redeem").length;
  // const totalPointsGiven = dummyTransactions
  //   .filter((t) => t.points > 0)
  //   .reduce((sum, t) => sum + t.points, 0);
  // const totalPointsUsed = Math.abs(
  //   dummyTransactions.filter((t) => t.points < 0).reduce((sum, t) => sum + t.points, 0)
  // );

  return (
    <div className="min-h-screen px-4 sm:px-6 md:px-10 lg:px-16 py-6 md:py-10 text-[#093A66]">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center font-bold text-[#1e1b4b]">Cashier History</h1>
      <p className="text-sm sm:text-base md:text-lg text-gray-600 text-center mb-6 md:mb-10">
        Review all <span className="font-semibold text-[#1e1b4b]">scans, redemptions, and rewards</span> handled by your counter.
      </p>

      {/* --- Summary --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">

        <SummaryCard
          icon={<User className="text-blue-600" />}
          label="Customers Served"
          value={summary.total_scans}
        />

        <SummaryCard
          icon={<Gift className="text-[#EC3186]" />}
          label="Today's Stamps"
          value={summary.total_redeems}
        />

        <SummaryCard
          icon={<TrendingUp className="text-green-600" />}
          label="Monthly Stamps"
          value={summary.points_given}
        />

        <SummaryCard
          icon={<Clock className="text-orange-500" />}
          label="Last Active"
          value={summary.points_redeemed}
        />

      </div>

      {/* --- Dual Charts Grid --- */}
      {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-10">
    
        <div className="bg-white rounded-2xl shadow p-3 sm:p-4 text-center border border-[#EC3186]/20">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FaChartPie className="text-[#EC3186]" /> Monthly Activity Trend
          </h3>
          <ResponsiveContainer width="100%" height={180} className="sm:!h-[220px] md:!h-[250px]">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="scans" stroke="#16a34a" strokeWidth={3} />
              <Line type="monotone" dataKey="redeems" stroke="#EC3186" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>

       
          <div className="text-gray-600 text-sm md:px-2 mt-4">
            <p>
              Customer <strong>engagement has been rising steadily</strong> from June to October, with scans showing the
              strongest growth momentum. This suggests higher visit frequency and stronger loyalty participation.
            </p>
            <p className="mt-3">
              <strong>Redemptions</strong> also increased, showing that users are actively using their rewards — a positive sign
              for reward program adoption and overall satisfaction.
            </p>
          </div>
        </div>

     
        <div className="bg-white rounded-2xl shadow p-3 sm:p-4 text-center border border-[#EC3186]/20">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Crown className="text-[#EC3186]" /> Customer Tier Distribution
          </h3>

          <ResponsiveContainer width="100%" height={180} className="sm:!h-[220px] md:!h-[250px]">
            <PieChart>
              <Pie data={tierData} dataKey="users" nameKey="tier" outerRadius={90} label>
                {tierData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

    
          <div className="text-gray-600 text-sm md:px-2 mt-4">
            <p>
              <strong>Platinum & Gold</strong> customers are your most loyal and active members. Offer them exclusive early access
              or seasonal perks to increase retention and spending.
            </p>
            <p className="mt-3">
              <strong>Bronze users</strong> represent newcomers. Use milestone-based challenges or welcome bonuses to help them
              level up faster and stay engaged longer.
            </p>
          </div>
        </div>
      </div> */}


      <div className="grid md:grid-cols-2 gap-6  mb-6 md:mb-10">

        <ChartCard title="Stamp Issuing Trend">

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stampsTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="stamps" fill="#EC3186" />
            </BarChart>
          </ResponsiveContainer>

        </ChartCard>

        <ChartCard title="Redeem Trend">

          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={redeemsTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line dataKey="redeems" stroke="#EC3186" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>

        </ChartCard>

      </div>

      {/* --- Stamp Program Summary --- */}
      {/* <div className="bg-white rounded-2xl shadow p-3 sm:p-4 text-center border border-[#EC3186]/20">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Stamp className="text-[#EC3186]" /> Active Stamp Card Programs
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {stampPrograms.map((program, index) => (
            <div
              key={index}
              className="border border-[#EC3186]/20 rounded-2xl p-4 hover:shadow-md transition-all bg-gradient-to-b from-white to-[#fff7c2]/20"
            >
              <h4 className="font-bold text-lg mb-2 text-[#EC3186]">{program.name}</h4>
              <p className="text-gray-700 text-sm">
                <strong>{program.totalCards}</strong> total cards created
              </p>
              <p className="text-green-600 text-sm mt-1">
                Active: <strong>{program.active}</strong>
              </p>
              <p className="text-yellow-600 text-sm">
                Completed: <strong>{program.completed}</strong>
              </p>
            </div>
          ))}
        </div>
      </div> */}

      <FilterBar filter={filter} setFilter={setFilter} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <TransactionTable
        transactions={filteredTransactions}
        onView={(t) => setSelectedTxn(t)} />

      {/* <div className="flex justify-center mt-10">
        <NeonGradientButton onClick={() => alert("Export feature coming soon!")}>
          <Download className="w-5 h-5 mr-2" />
          Export / Download Report
        </NeonGradientButton>
      </div> */}

      {selectedTxn && <ReceiptModal txn={selectedTxn} onClose={() => setSelectedTxn(null)} />}
    </div>
  );
};

/* ---------- Subcomponents ---------- */
const SummaryCard = ({ icon, label, value }) => (
  <div className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl p-4 text-center ">
    <div
      className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
    >
      <div className="flex justify-center mb-2">{icon}</div>
      <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  </div>
);

const FilterBar = ({ filter, setFilter, searchTerm, setSearchTerm }) => (
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 mb-6 pt-6">
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {["All", "Scan", "Redeem"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-6 py-2 rounded-full border font-semibold transition-all ${filter === f
            ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-lg text-white"
            : "bg-white border border-purple-200 hover:bg-purple-100 text-[#093A66] border-gray-300 "
            }`}
        >
          {f}
        </button>
      ))}
    </div>
    <div className="flex items-center bg-white/95
backdrop-blur-xl
rounded-2xl
border
border-purple-100
px-4
py-3
shadow-lg  w-full md:w-80">
      <Search className="text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search by name or reward..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full ml-2 outline-none text-gray-700"
      />
    </div>
  </div>
);

const TransactionTable = ({ transactions, onView }) => (
  <div className="bg-white shadow-lg rounded-3xl p-4 sm:p-6 overflow-x-auto border border-[#EC3186]/20">
    <table className="w-full min-w-[700px] text-left border-collapse text-sm sm:text-base">
      <thead>
        <tr className="bg-[#EC3186]/10 text-[#093A66] font-semibold text-sm">
          <th className="p-3">Customer</th>
          <th className="p-3">Type</th>
          <th className="p-3">Reward / Action</th>
          <th className="p-3">Tier</th>
          <th className="p-3">Status</th>
          <th className="p-3">Points</th>
          <th className="p-3">Date</th>
          <th className="p-3">Receipt</th>
        </tr>
      </thead>
      <tbody>
        {transactions.length > 0 ? (
          transactions.map((t) => (
            <tr key={t.id} className="border-b border-gray-100 hover:bg-[#fff7c2]/30 transition-all text-gray-700">
              <td className="p-3 font-semibold">{t.user}</td>
              <td className="p-3">
                {t.type === "Scan" ? (
                  <span className="text-green-600 font-semibold flex items-center gap-1">
                    <PlusCircle className="w-4 h-4" /> Scan
                  </span>
                ) : (
                  <span className="text-[#EC3186] font-semibold flex items-center gap-1">
                    <MinusCircle className="w-4 h-4" /> Redeem
                  </span>
                )}
              </td>
              <td className="p-3">{t.reward}</td>
              <td className="p-3">{t.tier}</td>
              <td
                className={`p-3 font-semibold ${t.status === "Success"
                  ? "text-green-600"
                  : t.status === "Pending"
                    ? "text-yellow-600"
                    : "text-gray-500"
                  }`}
              >
                {t.status}
              </td>
              <td className={`p-3 font-bold ${t.points > 0 ? "text-green-600" : "text-[#EC3186]"}`}>
                {t.points > 0 ? `+${t.points}` : t.points}
              </td>
              <td className="p-3">{t.date}</td>
              <td className="p-3">
                <button
                  onClick={() => onView(t)}
                  className="text-[#EC3186] hover:underline flex items-center gap-1"
                >
                  <FileText className="w-4 h-4" /> View
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="8" className="text-center py-10 text-gray-500">
              No transactions found 😕
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const ReceiptModal = ({ txn, onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div
className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
max-w-md
w-full
"
>
<div
className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
>
      <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-red-500">
        <X className="w-5 h-5" />
      </button>
      <h2 className="text-xl font-bold mb-3 text-[#093A66] text-center">Transaction Receipt</h2>
      <div className="text-left space-y-2 text-sm text-gray-700">
        <p><strong>Customer:</strong> {txn.user}</p>
        <p><strong>Type:</strong> {txn.type}</p>
        <p><strong>Reward:</strong> {txn.reward}</p>
        <p><strong>Tier:</strong> {txn.tier}</p>
        <p><strong>Status:</strong> {txn.status}</p>
        <p><strong>Points:</strong> {txn.points}</p>
        <p><strong>Date:</strong> {txn.date}, {txn.time}</p>
      </div>
      <div className="text-center mt-4">
        <NeonGradientButton onClick={onClose} label="Close" className="px-6 py-2">
         
        </NeonGradientButton>
      </div>
    </div>
    </div>
  </div>
);

const ChartCard = ({ title, children }) => (
  <div
className="
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
"
>
<div
className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
>
    <h3 className="text-xl font-semibold text-[#1e1b4b]
font-bold
text-2xl mb-4">{title}</h3>
    {children}
  </div>
  </div>
);
export default CashierHistory;
