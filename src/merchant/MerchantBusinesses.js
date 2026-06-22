// src/pages/MerchantBusinesses.jsx
import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Mail,
  Edit,
  Trash2,
  Coins,
  Users,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import merchantService from "../services/merchantService";
import { useNavigate } from "react-router-dom";

const MerchantBusinesses = () => {
  const navigate = useNavigate();
  const [businessStats, setBusinessStats] = useState([]);
  const [businessList, setBusinessList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [openCards, setOpenCards] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🧩 Fetch both APIs
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [statsRes, businessesRes] = await Promise.all([
          merchantService.getBusinessStats(),
          merchantService.getAllBusinesses(),
        ]);

        setBusinessStats(statsRes.data || statsRes);
        setBusinessList(businessesRes.data || businessesRes);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // 🔍 Search Filter
  const filteredStats = businessStats.filter(
    (b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredList = businessList.filter(
    (b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📊 Stats
  const totalBusinesses = businessList.length;
  const totalPoints = businessStats.reduce((acc, b) => acc + b.total_points, 0);
  const totalReferrals = businessStats.reduce(
    (acc, b) => acc + (b.total_referral_uses || 0),
    0
  );

  // 📅 Group by Name
  const groupedByName = businessStats.reduce((acc, b) => {
    if (!acc[b.name]) acc[b.name] = [];
    acc[b.name].push(b);
    return acc;
  }, {});

  const toggleCard = (name) =>
    setOpenCards((prev) => ({ ...prev, [name]: !prev[name] }));

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-gray-700">
        Loading merchant businesses...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-lg">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-24 relative overflow-hidden">
      <main className="px-12 py-6 space-y-10 relative z-10">
        {/* Header */}
        {/* <div className="pt-6">
          <h2 className="text-5xl font-bold mb-2">Merchant Businesses</h2>
          <p className="text-gray-800 text-xl">
            View and manage all registered businesses and their performance stats.
          </p>
        </div> */}
        <div className="flex justify-between items-start mb-8 pt-6">

          {/* LEFT SIDE */}
          <div>
            <h1 className="text-4xl font-bold text-white">
             Merchant Businesses
            </h1>
            <p className="text-gray-800 text-xl">
             View and manage all registered businesses and their performance stats.
            </p>
          </div>

          {/* RIGHT SIDE BUTTON */}
          <button
            onClick={() => navigate("/create-business")}
            className="bg-[#EC3186] text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            + Create Business
          </button>

        </div>

        {/* Summary Cards */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl flex flex-col">
            <div className="flex justify-between items-center">
              <span className="text-[#EC3186] text-lg font-semibold">
                Total Businesses
              </span>
              <Briefcase className="text-[#EC3186]" />
            </div>
            <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
              {totalBusinesses}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl flex flex-col">
            <div className="flex justify-between items-center">
              <span className="text-[#EC3186] text-lg font-semibold">
                Total Points Earned
              </span>
              <Coins className="text-[#EC3186]" />
            </div>
            <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
              {totalPoints}
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl flex flex-col">
            <div className="flex justify-between items-center">
              <span className="text-[#EC3186] text-lg font-semibold">
                Total Referral Uses
              </span>
              <Users className="text-[#EC3186]" />
            </div>
            <h3 className="text-3xl text-[#EC3186] font-bold mt-4">
              {totalReferrals}
            </h3>
          </div>
        </section>

        {/* Business Stats Table */}
        <section className="bg-white p-6 rounded-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
            <h3 className="text-2xl font-bold text-[#EC3186]">
              Business Stats
            </h3>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 w-72 focus:ring-2 focus:ring-[#EC3186] focus:outline-none"
            />
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Total Points</th>
                <th className="pb-3">Points/Referral</th>
                <th className="pb-3">Referral Uses</th>
                <th className="pb-3">Created At</th>
              </tr>
            </thead>
            <tbody>
              {filteredStats.map((b) => (
                <tr
                  key={b.id}
                  className="border-t border-gray-200 hover:bg-gray-50 text-gray-700"
                >
                  <td className="py-3 font-medium">{b.name}</td>
                  <td className="py-3">{b.email}</td>
                  <td className="py-3">{b.total_points}</td>
                  <td className="py-3">{b.points_per_referral}</td>
                  <td className="py-3">{b.total_referral_uses}</td>
                  <td className="py-3">
                    {new Date(b.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* All Businesses Table */}
        <section className="bg-white p-6 rounded-xl">
          <h3 className="text-2xl font-bold text-[#EC3186] mb-6">
            All Businesses
          </h3>

          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Points/Referral</th>
                <th className="pb-3">Total Points</th>
                <th className="pb-3">Created At</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((b) => (
                <tr
                  key={b.id}
                  className="border-t border-gray-200 hover:bg-gray-50 text-gray-700"
                >
                  <td className="py-3 font-medium">{b.name}</td>
                  <td className="py-3">{b.email}</td>
                  <td className="py-3">{b.points_per_referral}</td>
                  <td className="py-3">{b.total_points}</td>
                  <td className="py-3">
                    {new Date(b.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 flex gap-3">
                    <button className="text-blue-500 hover:text-blue-700">
                      <Mail size={18} />
                    </button>
                    <button className="text-yellow-500 hover:text-yellow-700">
                      <Edit size={18} />
                    </button>
                    <button className="text-red-500 hover:text-red-700">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Grouped (Accordion Style) */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-[#EC3186] mb-4">
            Businesses (Grouped by Name)
          </h3>
          {Object.entries(groupedByName).map(([name, list]) => (
            <div
              key={name}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleCard(name)}
                className="w-full flex justify-between items-center px-6 py-4 bg-[#ffee8bff] text-left"
              >
                <div>
                  <h2 className="text-xl font-bold text-[#EC3186]">{name}</h2>
                  <p className="text-gray-600">{list.length} record(s)</p>
                </div>
                {openCards[name] ? (
                  <ChevronDown className="w-6 h-6 text-[#EC3186]" />
                ) : (
                  <ChevronRight className="w-6 h-6 text-[#EC3186]" />
                )}
              </button>

              {openCards[name] && (
                <div className="divide-y divide-gray-200">
                  {list.map((b) => (
                    <div
                      key={b.id}
                      className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">{b.email}</p>
                        <p className="text-sm text-gray-500">
                          Points: {b.total_points} | Referrals:{" "}
                          {b.total_referral_uses}
                        </p>
                      </div>
                      <div className="mt-3 md:mt-0">
                        <span className="text-sm text-gray-600">
                          Created: {new Date(b.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default MerchantBusinesses;
