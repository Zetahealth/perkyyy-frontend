import React, { useState, useEffect } from "react";
import {
  Star,
  Clock,
  Grid,
  Coffee,
  Cake,
  Leaf,
  Utensils,
  Scissors,
  Flame,
  MapPin,
  Sparkles
} from "lucide-react";
import programRewardsService from "../services/userService/userprogramRewardsService";
import { useNavigate } from "react-router-dom";


// Redeem modal component
const RedeemModal = ({ reward, onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-3xl p-6 sm:p-8 w-[90%] max-w-md relative">
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        onClick={onClose}
      >
        ✕
      </button>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Redeem {reward.name}?
      </h2>
      <p className="text-gray-600 mb-6">{reward.description}</p>
      <button
        className="w-full py-2 rounded-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white font-semibold hover:opacity-90 transition"
        onClick={() => handleRedeem(reward)}
      >
        Confirm Redeem
      </button>

    </div>
  </div>
);

const UserRewards = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");
  const [sortBy, setSortBy] = useState("points");
  const [favorites, setFavorites] = useState([]);
  const [userPoints] = useState(45);
  const [redeemModal, setRedeemModal] = useState(null);
  const [rewards, setRewards] = useState([]);
  const [featuredRewards, setFeaturedRewards] = useState([]);
  const [topRewards, setTopRewards] = useState([]);
  const [redeemedRewards, setRedeemedRewards] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log("🧪 programRewardsService keys:", Object.keys(programRewardsService));

  const handleRedeem = async (reward) => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

      if (!currentUser?.id) {
        alert("User not logged in");
        return;
      }

      await programRewardsService.redeemReward({
        reward_id: reward.id,
        user_id: currentUser.id,
      });

      alert("Reward redeemed successfully 🎉");

      setRedeemModal(null);

      // Refresh redeemed rewards after redeem
      const redeemedRes = await programRewardsService.getRedeemedRewards();
      setRedeemedRewards(redeemedRes?.data || redeemedRes || []);

    } catch (err) {
      console.error("❌ Redeem failed", err);
      alert("Failed to redeem reward");
    }
  };

  const categories = [
    { name: "All", icon: <Grid className="w-4 h-4" /> },
    { name: "Cafe", icon: <Coffee className="w-4 h-4" /> },
    { name: "Bakery", icon: <Cake className="w-4 h-4" /> },
    { name: "Health Bar", icon: <Leaf className="w-4 h-4" /> },
    { name: "Restaurant", icon: <Utensils className="w-4 h-4" /> },
    { name: "Salon", icon: <Scissors className="w-4 h-4" /> },
  ];
  const tags = [
    { name: "All", icon: <Grid className="w-4 h-4" /> },
    { name: "Popular", icon: <Flame className="w-4 h-4" /> },
    { name: "Nearby", icon: <MapPin className="w-4 h-4" /> },
    { name: "Limited", icon: <Sparkles className="w-4 h-4" /> },
  ];

  // const rewards = [
  //   { id: 1, name: "Free Coffee", points: 50, merchant: "Coffee Haven", description: "Redeem after collecting 50 points", expiry: "31 Oct 2025", category: "Cafe", image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80", tag: "Popular" },
  //   { id: 2, name: "Free Muffin", points: 30, merchant: "Bakery Corner", description: "Redeem after collecting 30 points", expiry: "15 Nov 2025", category: "Bakery", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80", tag: "Nearby" },
  //   { id: 3, name: "Smoothie Discount", points: 70, merchant: "Smoothie Spot", description: "10% off on your next smoothie", expiry: "10 Dec 2025", category: "Health Bar", image: "https://images.unsplash.com/photo-1570872625453-4f7b2a63d67a?w=800&q=80", tag: "Limited" },
  //   { id: 4, name: "Pizza Free Topping", points: 40, merchant: "Pizza Planet", description: "Add one free topping", expiry: "5 Nov 2025", category: "Restaurant", image: "https://images.unsplash.com/photo-1601924582971-c9b1f1b3a5c1?w=800&q=80", tag: "Popular" },
  //   { id: 5, name: "Salon Discount", points: 60, merchant: "Glow Salon", description: "20% off on next visit", expiry: "30 Nov 2025", category: "Salon", image: "https://images.unsplash.com/photo-1582095133179-2988c57c81e3?w=800&q=80", tag: "Nearby" },
  // ];

  // const redeemedRewards = [
  //   { id: 101, name: "Free Coffee", merchant: "Coffee Haven", redeemedOn: "12 Oct 2025", pointsUsed: 50 },
  //   { id: 102, name: "Smoothie Discount", merchant: "Smoothie Spot", redeemedOn: "5 Oct 2025", pointsUsed: 70 },
  // ];




  useEffect(() => {
    const fetchRewardsData = async () => {
      try {
        setLoading(true);

        const [
          rewardsRes,
          featuredRes,
          topForYouRes,
          redeemedRes,
        ] = await Promise.allSettled([
          programRewardsService.getAllRewards(),
          programRewardsService.getFeaturedRewards({ filter: "popular" }),
          programRewardsService.getTopForYouRewards().catch(() => null),
          programRewardsService.getRedeemedRewards().catch(() => null),
        ]);


        if (rewardsRes.status === "fulfilled") {
          const rewardsData =
            rewardsRes.value?.rewards ||
            rewardsRes.value?.data?.rewards ||
            [];

          setRewards(Array.isArray(rewardsData) ? rewardsData : []);
        }

        if (featuredRes.status === "fulfilled") {
          const featured =
            featuredRes.value?.featured_rewards ||
            featuredRes.value?.data?.featured_rewards ||
            [];


          setFeaturedRewards(Array.isArray(featured) ? featured : []);
        }

       if (topForYouRes?.status === "fulfilled") {
  console.log(
    "🔥 Top Rewards Response:",
    topForYouRes.value
  );

  const top =
    topForYouRes.value?.rewards ||
    topForYouRes.value?.data?.rewards ||
    [];

  setTopRewards(Array.isArray(top) ? top : []);
}

if (redeemedRes?.status === "fulfilled") {
  console.log(
    "🎁 Redeemed Rewards Response:",
    redeemedRes.value
  );

  const redeemed =
    redeemedRes.value?.redeemed_rewards ||
    redeemedRes.value?.data?.redeemed_rewards ||
    [];

  setRedeemedRewards(
    Array.isArray(redeemed) ? redeemed : []
  );
}



      } catch (err) {
        console.error("❌ Rewards page fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRewardsData();
  }, []);

  const leaderboard = [
    { id: 1, name: "Alice", points: 150, rewards: 8 },
    { id: 2, name: "Bob", points: 120, rewards: 6 },
    { id: 3, name: "Charlie", points: 110, rewards: 5 },
    { id: 4, name: "David", points: 95, rewards: 4 },
    { id: 5, name: "Eva", points: 90, rewards: 3 },
  ];



  const safeRewards = Array.isArray(rewards) ? rewards : [];

const filteredRewards = safeRewards
  .filter((r) =>
    r.reward_title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .sort((a, b) => {
    if (sortBy === "points")
      return (
        (a.required_stamps || 0) -
        (b.required_stamps || 0)
      );

    if (sortBy === "expiry")
      return (
        new Date(a.expiry_date || 0) -
        new Date(b.expiry_date || 0)
      );

    return 0;
  });

  console.log("🧪 rewards type:", Array.isArray(rewards), rewards);

  const toggleFavorite = (id) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);

  return (
    <div className="min-h-screen md:py-14 py-4 px-4 sm:px-6 md:px-10 lg:px-12 font-sans bg-pink-50/20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#EC3186]">Rewards</h1>
            <p className="text-white mt-2 text-lg md:text-xl">Every purchase brings you closer to the next tier — keep earning!</p>
          </div>
          <input
            type="text"
            placeholder="Search rewards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-full md:w-1/2 lg:w-1/3 border-2 border-[#EC3186] rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6D48]" />
        </div>

        {/* Layout: Rewards + Leaderboard */}
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Rewards Section */}
          <div className="flex-1">

            {/* <h2 className="text-3xl font-bold text-[#EC3186] mb-4">Featured Rewards</h2>
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-8">
              {tags.map(tag => (
                <button
                  key={tag.name}
                  onClick={() => setTagFilter(tag.name)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${tagFilter === tag.name
                    ? "bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white border-transparent"
                    : "bg-white border-[#EC3186] text-[#EC3186] hover:bg-pink-50"
                    }`}
                >
                  {tag.icon}
                  {tag.name}
                </button>
              ))}
            </div> */}
            {/* Featured Rewards Carousel */}
            {/* <section className="mt-10">

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 mb-4">
                {featuredRewards.length === 0 ? (
                  <div className="text-gray-400 col-span-full text-center">
                    No featured rewards
                  </div>
                ) : (
                  featuredRewards.map((r) => (
                    <div
                      key={r.id}
                      className="bg-white rounded-3xl shadow-md overflow-hidden hover:scale-105 transition-all duration-300"
                    >
                      <img
                        src={r.image}
                        alt={r.name}
                        className="h-48 w-full object-cover"
                      />
                      <div className="p-4">
                        <h2 className="text-base sm:text-lg font-bold text-gray-800">{r.name}</h2>
                        <p className="text-sm text-gray-600">{r.merchant}</p>
                        <p className="text-xs text-gray-500">{r.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </section> */}

            {/* Filters */}
            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-3 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setCategoryFilter(cat.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 border ${categoryFilter === cat.name
                    ? "bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white border-transparent"
                    : "bg-white border-[#EC3186] text-[#EC3186] hover:bg-pink-50"
                    }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>


            {/* Rewards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRewards
                .filter((reward) => reward.reward_status === "active")
                .map((reward) => {
                  const progress = Math.min(
                    ((reward.user_stamps || 0) /
                      (reward.required_stamps || 1)) *
                    100,
                    100
                  );

                  return (
                    <div
                      key={reward.reward_id}
                      className={`
            relative overflow-hidden
            bg-white rounded-3xl shadow-lg
            hover:shadow-2xl hover:-translate-y-2
            transition-all duration-300
            border border-pink-100
          `}
                    >
                      {/* Reward Image */}
                      <div className="relative">
                        <img
                          src={
                            reward.reward_image ||
                            "https://via.placeholder.com/400x250?text=Reward"
                          }
                          alt={reward.reward_title}
                          className="h-52 w-full object-cover"
                        />

                        <div className="absolute top-3 right-3">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                            Active
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">

                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold text-gray-800">
                            {reward.reward_title || "Reward"}
                          </h3>

                          <button
                            onClick={() =>
                              toggleFavorite(reward.reward_id)
                            }
                          >
                            <Star
                              className={`w-5 h-5 ${favorites.includes(reward.reward_id)
                                  ? "fill-yellow-400 text-yellow-500"
                                  : "text-gray-400"
                                }`}
                            />
                          </button>
                        </div>

                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                          {reward.reward_description ||
                            "No description available"}
                        </p>

                        {/* Merchant */}
                        <button
                          onClick={() =>
                            navigate(
                              `/user/merchant/${reward.merchant?.merchant_id}`
                            )
                          }
                          className="mt-3 flex items-center gap-2 text-[#EC3186] font-semibold hover:underline"
                        >
                          <MapPin className="w-4 h-4" />
                          {reward.merchant?.business_name ||
                            "Unknown Merchant"}
                        </button>

                        {/* Program */}
                        <p className="text-xs text-gray-500 mt-2">
                          Program:{" "}
                          {reward.program?.program_name || "N/A"}
                        </p>

                        {/* Expiry */}
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Expires:{" "}
                          {reward.expiry_date
                            ? new Date(
                              reward.expiry_date
                            ).toLocaleDateString()
                            : "N/A"}
                        </p>

                        {/* Progress */}
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>
                              {reward.user_stamps || 0} /{" "}
                              {reward.required_stamps || 0} Stamps
                            </span>

                            <span>{Math.round(progress)}%</span>
                          </div>

                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-[#EC3186] via-[#7C3AED] to-[#2563EB]"
                              style={{
                                width: `${progress}%`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Redeem Button */}
                        <button
                          disabled={!reward.redeemable}
                          onClick={() =>
                            reward.redeemable &&
                            setRedeemModal(reward)
                          }
                          className={`mt-5 w-full py-3 rounded-xl font-semibold transition-all ${reward.redeemable
                              ? "bg-gradient-to-r from-[#EC3186] via-[#7C3AED] to-[#2563EB] text-white hover:scale-[1.02]"
                              : "bg-gray-200 text-gray-500 cursor-not-allowed"
                            }`}
                        >
                          {reward.redeemable
                            ? "Redeem Reward"
                            : `${reward.required_stamps -
                            reward.user_stamps} More Stamps Needed`}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Leaderboard Sidebar */}
          <aside className="w-full xl:w-[360px] xl:sticky xl:top-24 h-fit p-5 bg-white rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-[#EC3186] mb-6">Leaderboard</h2>

            {/* Top Collector */}
            {leaderboard.length > 0 && (
              <div className="flex flex-col items-center mb-6">
                <img src={`https://i.pravatar.cc/150?img=${leaderboard[0].id}`} alt={leaderboard[0].name} className="w-32 h-32 rounded-full border-4 border-[#EC3186] mb-2" />
                <h3 className="text-xl font-bold">{leaderboard[0].name}</h3>
                <p className="text-gray-600 font-medium">{leaderboard[0].points} pts</p>
                <p className="text-sm text-gray-500">{leaderboard[0].rewards} rewards collected</p>
              </div>
            )}

            {/* Other users */}
            <div className="divide-y divide-gray-200">
              {leaderboard.slice(1).map((user, index) => {
                const rank = index + 2;
                const isCurrentUser = user.name === "Alice";
                return (
                  <div key={user.id} className={`flex justify-between items-center py-3 px-2 rounded-lg ${isCurrentUser ? "bg-[#EC3186]/20" : ""}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-gray-800">{rank}</span>
                      <img src={`https://i.pravatar.cc/40?img=${user.id}`} alt={user.name} className="w-10 h-10 rounded-full border-2 border-[#EC3186]" />
                      <div className="flex flex-col">
                        <span className="text-gray-800 font-semibold">{user.name}</span>
                        <span className="text-gray-500 text-sm">{user.rewards} rewards</span>
                        <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                          <div className="h-2 rounded-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48]" style={{ width: `${(user.points / leaderboard[0].points) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                    <span className="font-bold text-gray-800">{user.points} pts</span>
                  </div>
                );
              })}
            </div>

            {/* Current user rank */}
            {leaderboard.findIndex(u => u.name === "Alice") > 0 && (
              <div className="mt-6 p-3 bg-yellow-100 rounded-lg text-center font-semibold">
                Your Rank: {leaderboard.findIndex(u => u.name === "Alice") + 1}
              </div>
            )}
          </aside>
        </div>

        {/* Top Rewards */}
        <section className="mt-20 bg-gradient-to-r from-[#EC3186] to-[#FF6D48] rounded-3xl p-10 text-white">
          <h2 className="text-3xl font-bold mb-6">Top Rewards for You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topRewards.length === 0 ? (
              <p className="text-white/70">No personalized rewards yet</p>
            ) : (
              topRewards.map((r) => (
                <div
                  key={r.id}
                  className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm"
                >
                  <h3 className="text-xl font-semibold">{r.name}</h3>
                  <p className="text-sm">{r.description}</p>
                  <p className="text-xs mt-1">{r.merchant}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Reward Redemption History */}
{/* Reward Redemption History */}
<section className="mt-20">
  <h2 className="text-3xl font-bold text-[#EC3186] mb-6">
    Your Redeemed Rewards
  </h2>

  {redeemedRewards.length === 0 ? (
    <p className="text-gray-500">
      You haven't redeemed any rewards yet.
    </p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {redeemedRewards.map((reward) => (
        <div
          key={reward.reward_id}
          className="
            bg-white
            rounded-3xl
            shadow-lg
            overflow-hidden
            border border-pink-100
            hover:shadow-2xl
            hover:-translate-y-1
            transition-all
            duration-300
          "
        >
          {/* Image */}
          <img
            src={
              reward.reward_image ||
              "https://via.placeholder.com/400x250?text=Reward"
            }
            alt={reward.reward_title}
            className="w-full h-48 object-cover"
          />

          <div className="p-5">
            {/* Title */}
            <h3 className="text-xl font-bold text-gray-800">
              {reward.reward_title}
            </h3>

            {/* Merchant */}
            <p className="text-sm text-gray-600 mt-2">
              Merchant:
              <span className="font-semibold ml-1 text-[#EC3186]">
                {reward.merchant_name}
              </span>
            </p>

            {/* Program */}
            <p className="text-sm text-gray-600 mt-1">
              Program:
              <span className="font-semibold ml-1">
                {reward.program_name}
              </span>
            </p>

            {/* Redeemed Date */}
            <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#EC3186]" />
              Redeemed on{" "}
              {new Date(
                reward.redeemed_at
              ).toLocaleDateString()}
            </p>

            {/* Status */}
            <div className="mt-4">
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                {reward.status}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}
</section>

        {/* Empty State */}
        {filteredRewards.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No rewards found. Try adjusting your search or filters.
          </div>
        )}

        {/* Redeem Modal */}
        {redeemModal && <RedeemModal reward={redeemModal} onClose={() => setRedeemModal(null)} />}
      </div>
    </div>
  );
};

export default UserRewards;
