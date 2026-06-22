import React, { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  UserCheck,
  Mail,
  Edit,
  Trash2,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Gift
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import userService from "../services/merchantService"; // 👈 API service import
import merchantDashboardService from "../services/merchantService/merchantDashboardService";

const Members = () => {
  const [openCards, setOpenCards] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCard, setSelectedCard] = useState("");
  const [apiUsers, setApiUsers] = useState([]); // 👈 API data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [growthData, setGrowthData] = useState([]); // 👈 chart data
  const [currentPage, setCurrentPage] = useState(1); // 👈 pagination
  const [totalMembers, setTotalMembers] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalCashiers, setTotalCashiers] = useState(0);
  const [newSignups, setNewSignups] = useState(0);
  const [stampCards, setStampCards] = useState([]);
  const usersPerPage = 10;

  const getBusinessId = () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const perkyyyUser = JSON.parse(localStorage.getItem("perkyyy_user") || "{}");

      return (
        currentUser?.business_id ||
        perkyyyUser?.user?.business_id ||
        localStorage.getItem("businessId")
      );
    } catch {
      return null;
    }
  };
  // 🔹 Fetch API users (only user + cashier)
  useEffect(() => {
    const fetchMembersData = async () => {
      try {
        setLoading(true);

        const businessId = getBusinessId();
        if (!businessId) throw new Error("Business ID not found");

        // ✅ 1. Summary
        const summaryRes = await userService.getMemberSummary(businessId);
        const summary = summaryRes?.data || summaryRes;

        // ✅ 2. Chart
        const joinedRes = await userService.getMembersJoined({ businessId });
        const joined = joinedRes?.data || joinedRes;

        // ✅ 3. Members List 🔥
        const membersRes = await merchantDashboardService.getMembers(businessId);
        const membersData = membersRes?.data || membersRes;

        setApiUsers(membersData?.members || []);


        // ✅ Stamp Cards API
        const cardsRes = await userService.getBusinessStampCards(businessId);
        const cardsData = cardsRes?.data || cardsRes;

        setStampCards(cardsData?.cards || []);

        // ✅ Stats
        setTotalMembers(summary?.total_members || 0);
        setTotalUsers(summary?.total_users || 0);
        setTotalCashiers(summary?.total_cashiers || 0);
        setNewSignups(summary?.joined_last_7_days || 0);

        // ✅ Chart Fix
        const chartData =
          joined?.members_joined_by_date?.map((item) => ({
            day: item.day,
            value: item.count,
          })) || [];

        setGrowthData(chartData);

      } catch (err) {
        console.error("❌ Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMembersData();
  }, []);

  // 📊 Generate member growth chart based on created_at dates
  const generateGrowthChart = (users) => {
    if (!users.length) return;

    const grouped = {};

    users.forEach((user) => {
      const date = new Date(user.created_at).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      });
      grouped[date] = (grouped[date] || 0) + 1;
    });

    const formattedData = Object.entries(grouped).map(([day, value]) => ({
      day,
      value,
    }));

    setGrowthData(formattedData.sort((a, b) => new Date(a.day) - new Date(b.day)));
  };

  const toggleCard = (card) =>
    setOpenCards((prev) => ({ ...prev, [card]: !prev[card] }));

  // ✅ Search filtering (REQUIRED 🔥)
  const filteredUsers = apiUsers.filter((user) =>
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  return (
    <div className="min-h-screen  text-white font-sans pt-24 relative overflow-hidden">
      <main className="px-12 py-6 space-y-10 relative z-10">
        {/* Header */}
        <div className="pt-6">
          <h2 className="text-5xl text-[#1e1b4b] font-bold mb-2">
            Members
          </h2>

          <p className="text-gray-600 text-xl">
            Manage your community and track member growth.
          </p>
        </div>

        {/* Stats + Chart */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Left: Stats */}
          <div className="space-y-6">
            {/* Total Members */}
            <div className="bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-3xl
                shadow-2xl">

              <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">
                <div className="flex justify-between items-center">
                  <span className="text-[#EC3186] text-lg font-semibold">
                    Total Members
                  </span>
                  <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-3 rounded-2xl">
                    <Users className="text-white" />
                  </div>
                </div>
                <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
                  {loading ? "..." : totalMembers}
                </h3>
              </div>
            </div>

            {/* Active Users */}
            <div className="bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-3xl
                shadow-2xl">

              <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">
                <div className="flex justify-between items-center">
                  <span className="text-[#EC3186] text-lg font-semibold">
                    Active Members (Users)
                  </span>
                  <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-3 rounded-2xl">
                    <UserCheck className="text-white" />
                  </div>
                </div>
                <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
                  {loading ? "..." : totalUsers}
                </h3>
              </div>
            </div>

            {/* New Signups */}
            <div className="bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-3xl
                shadow-2xl">

              <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">
                <div className="flex justify-between items-center">
                  <span className="text-[#EC3186] text-lg font-semibold">
                    New Signups (7 Days)
                  </span>
                  <div className="bg-gradient-to-br from-pink-500 to-purple-700 p-3 rounded-2xl">
                    <UserPlus className="text-white" />
                  </div>
                </div>
                <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
                  {loading ? "..." : newSignups}
                </h3>
              </div>
            </div>
          </div>

          {/* Right: Dynamic Chart */}
          <div className="bg-gradient-to-br
                from-blue-500
                via-purple-700
                to-pink-500
                p-[1px]
                rounded-3xl
                shadow-2xl">

            <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">
              <h3 className="text-2xl font-bold text-[#EC3186] mb-4">
                Member Growth (Signups Over Time)
              </h3>
              <div className="h-96">
                {loading ? (
                  <p className="text-gray-500 text-center mt-20">Loading chart...</p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#EC3186"
                        strokeWidth={3}
                        dot={{ r: 5, fill: "#EC3186" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ✅ Member List (API integrated with pagination) */}
        <section
          className="
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  p-[1px]
  rounded-3xl
  shadow-2xl"
        >
          <div className="bg-white/95 backdrop-blur-xl p-6 rounded-3xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <h3 className="text-2xl font-bold text-[#EC3186]">Member List</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Search members..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // reset page on new search
                  }}
                  className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 w-72 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>
            </div>

            {loading ? (
              <p className="text-gray-600">Loading members...</p>
            ) : error ? (
              <p className="text-red-600">{error}</p>
            ) : paginatedUsers.length === 0 ? (
              <p className="text-gray-700">No users or cashiers found.</p>
            ) : (
              <>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left text-[#1e1b4b] font-semibold">
                      <th className="pb-3">ID</th>
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Phone</th>
                      <th className="pb-3">Programs</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user, index) => (
                      <tr
                        key={user.id || index}
                        className="border-t border-gray-200 hover:bg-gray-50 text-gray-700"
                      >
                        <td className="py-3 font-medium">
                          {user.id || (startIndex + index + 1)}
                        </td>

                        <td className="py-3">{user.name}</td>

                        <td className="py-3">{user.email}</td>

                        <td className="py-3">{user.phone_number}</td>

                        <td className="py-3">
                          {user.joined_programs?.map(p => p.loyalty_program_title).join(", ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Pagination Controls */}
                {/* Modern Pagination Controls */}
                <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-gray-700 gap-3">
                  <p className="text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-semibold">
                      {startIndex + 1}–
                      {Math.min(startIndex + usersPerPage, filteredUsers.length)}
                    </span>{" "}
                    of {filteredUsers.length} members
                  </p>

                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      className={`px-3 py-2 border rounded-lg transition-all duration-200 ${currentPage === 1
                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                        : "hover:bg-[#EC3186]/10 hover:text-[#EC3186] border-gray-300"
                        }`}
                    >
                      ← Prev
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(
                        (page) =>
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                      )
                      .map((page, index, arr) => {
                        // Add ellipsis where needed
                        if (index > 0 && arr[index - 1] !== page - 1) {
                          return (
                            <span key={`dots-${page}`} className="px-2 text-gray-400">
                              ...
                            </span>
                          );
                        }

                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${currentPage === page
                              ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-md"
                              : "text-gray-600 hover:bg-[#EC3186]/10"
                              }`}
                          >
                            {page}
                          </button>
                        );
                      })}

                    {/* Next Button */}
                    <button
                      onClick={nextPage}
                      disabled={currentPage === totalPages}
                      className={`px-3 py-2 border rounded-lg transition-all duration-200 ${currentPage === totalPages
                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                        : "hover:bg-[#EC3186]/10 hover:text-[#EC3186] border-gray-300"
                        }`}
                    >
                      Next →
                    </button>
                  </div>
                </div>

              </>
            )}
          </div>
        </section>

        {/* Grouped by Stamp Card (unchanged) */}
<section className="space-y-6">
  <h3 className="text-3xl font-bold text-[#1e1b4b] mb-6">
    Members by Stamp Card
  </h3>

  {stampCards
    .filter((card) => !card.is_expired)
    .map((card) => (
      <div
        key={card.card_id}
        className="
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-3xl
          shadow-2xl
          overflow-hidden
        "
      >
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden">

          {/* Header */}
          <button
            onClick={() => toggleCard(card.card_id)}
            className="
              w-full
              flex
              justify-between
              items-center
              px-6
              py-5
              bg-gradient-to-r
              from-pink-50
              via-purple-50
              to-blue-50
            "
          >
            <div className="text-left">
              <h2 className="text-xl font-bold text-[#1e1b4b]">
                Card #{card.card_id}
              </h2>

              <h2 className="text-lg font-semibold text-[#1e1b4b]">
                {card.card_name}
              </h2>

              <p className="text-gray-600">
                {card.members.length} members
              </p>
            </div>

            {openCards[card.card_id] ? (
              <ChevronDown className="w-6 h-6 text-purple-700" />
            ) : (
              <ChevronRight className="w-6 h-6 text-purple-700" />
            )}
          </button>

          {/* Members */}
          {openCards[card.card_id] && (
            <div className="divide-y divide-purple-100">
              {card.members.map((member) => {
                const progress = Math.round(
                  (member.stamps / member.total_required) * 100
                );

                return (
                  <div
                    key={member.id}
                    className="
                      px-6
                      py-5
                      flex
                      flex-col
                      md:flex-row
                      md:justify-between
                      hover:bg-gradient-to-r
                      hover:from-pink-50/50
                      hover:via-purple-50/50
                      hover:to-blue-50/50
                      transition-all
                    "
                  >
                    {/* Member Info */}
                    <div>
                      <p className="font-semibold text-[#1e1b4b] text-lg">
                        {member.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {member.email}
                      </p>
                    </div>

                    {/* Progress */}
                    <div className="w-full md:w-1/2 mt-4 md:mt-0">
                      {member.reward_redeemed ? (
                        <div className="flex items-center justify-center h-full">
                          <span
                            className="
                              inline-flex
                              items-center
                              gap-2
                              px-4
                              py-2
                              rounded-full
                              font-semibold
                              text-white
                              bg-gradient-to-r
                              from-pink-500
                              via-purple-700
                              to-blue-600
                            "
                          >
                            <Gift className="w-5 h-5" />
                            Reward Redeemed
                          </span>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>
                              {member.stamps} / {member.total_required}
                            </span>

                            <span className="font-medium text-purple-700">
                              {progress}%
                            </span>
                          </div>

                          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div
                              className="
                                h-3
                                rounded-full
                                bg-gradient-to-r
                                from-pink-500
                                via-purple-700
                                to-blue-600
                              "
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    ))}
</section>
      </main>
    </div>
  );
};

export default Members;
