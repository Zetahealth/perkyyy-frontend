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
  Sparkles,
  Gift,
  Award,
  Store,
  CheckCircle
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
    <div className="min-h-screen md:py-16 py-4 px-4 sm:px-6 md:px-10 lg:px-16 font-sans bg-pink-50/20">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>

            {/* <h1 className="text-5xl font-bold text-[#1e1b4b]">
                              Explore Merchants
                            </h1>

                            <p className="text-xl text-gray-600 mt-2">
                              Discover nearby businesses, collect stamps and redeem rewards.
                            </p> */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1e1b4b]">Rewards</h1>
            <p className=" mt-2 text-lg md:text-xl text-gray-600 mt-2">Every purchase brings you closer to the next tier — keep earning!</p>
          </div>
          <input
            type="text"
            placeholder="Search rewards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-full md:w-1/2 lg:w-1/3 bg-white/90
              backdrop-blur-xl
              border
              border-purple-100
              rounded-2xl
              shadow-lg
              px-5
              py-4  text-sm focus:outline-none focus:ring-2 focus:ring-purple-700" />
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
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 border ${categoryFilter === cat.name
                    ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white border-transparent"
                    : "bg-white/90 backdrop-blur-xl border border-purple-300 text-[#EC3186] hover:bg-pink-50"
                    }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>


            {/* Rewards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                      className="
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              p-[1px]
              rounded-[32px]
              shadow-2xl
              overflow-hidden
              "
                    >

                      <div
                        className="
              bg-white/95
              backdrop-blur-xl
              rounded-[32px]
              overflow-hidden
              p-5
              "
                      >
                        {/* Reward Image */}
                        <div className="relative">
                          <img
                            src={
                              reward.reward_image ||
                              "https://via.placeholder.com/400x250?text=Reward"
                            }
                            alt={reward.reward_title}
                            className="h-56 w-full object-cover rounded-2xl"
                          />

                          <div className="absolute top-3 right-3">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                              Active
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-1">

                          {/* Title + Favorite */}
                          <div className="flex justify-between items-start gap-4">

                            {/* Left Content */}
                            <div className="flex-1">
                              <h3 className="text-2xl font-bold text-[#1e1b4b] leading-tight">
                                {reward.reward_title || "Reward"}
                              </h3>

                              <p className="text-gray-600 leading-relaxed line-clamp-2 mt-2">
                                {reward.reward_description || "No description available"}
                              </p>
                            </div>

                            {/* Favorite Button */}
                            <button
                              onClick={() => toggleFavorite(reward.reward_id)}
                              className="
                                    flex-shrink-0
                                    w-11
                                    h-11
                                    rounded-2xl
                                    bg-gradient-to-br
                                    from-pink-50
                                    to-purple-100
                                    border
                                    border-purple-100
                                    flex
                                    items-center
                                    justify-center
                                    shadow-md
                                    hover:scale-110
                                    transition-all
                                  "
                            >
                              <Star
                                className={`w-5 h-5 transition-all ${favorites.includes(reward.reward_id)
                                  ? "fill-yellow-400 text-yellow-500"
                                  : "text-gray-400"
                                  }`}
                              />
                            </button>

                          </div>

                          {/* Merchant */}
                          <button
                            onClick={() =>
                              navigate(`/user/merchant/${reward.merchant?.business_id}`)
                            }
                            className="
                      flex
                      items-center
                      gap-1
                      text-pink-600
                      font-semibold
                      hover:text-pink-600
                      transition
                    "
                          >
                            <MapPin className="w-4 h-4" />
                            <span>
                              {reward.merchant?.business_name || "Unknown Merchant"}
                            </span>
                          </button>

                          {/* Program */}
                          <div className="flex items-center gap-3">



                            <div>
                              <p className="text-xs text-gray-500">
                                Program
                              </p>

                              <p className="font-semibold text-[#1e1b4b]">
                                {reward.program?.program_name || "N/A"}
                              </p>
                            </div>

                          </div>

                          {/* Expiry */}
                          <div className="flex items-center gap-3">


                            <div>
                              <p className="text-xs text-gray-500">
                                Expiry Date
                              </p>

                              <p className="font-semibold text-[#1e1b4b]">
                                {reward.expiry_date
                                  ? new Date(reward.expiry_date).toLocaleDateString()
                                  : "N/A"}
                              </p>
                            </div>

                          </div>

                        </div>

                        {/* Progress */}
                        {/* <div className="mb-6">

                  <div className="flex justify-between mb-2">

                    <span className="font-medium text-gray-600">
                      Stamp Progress
                    </span>

                    <span className="font-bold text-[#1e1b4b]">
                      {reward.user_stamps || 0} / {reward.required_stamps || 0}
                    </span>

                  </div>

                  <div className="h-3 bg-purple-100 rounded-full overflow-hidden">

                    <div
                      className="
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        transition-all
                        duration-700
                      "
                      style={{
                        width: `${progress}%`,
                      }}
                    />

                  </div>

                  <p className="text-right text-xs text-gray-500 mt-2">
                    {Math.round(progress)}% Complete
                  </p>

                </div> */}

                        {/* Redeem Button */}
                        {/* <button
                  disabled={!reward.redeemable}
                  onClick={() =>
                    reward.redeemable && setRedeemModal(reward)
                  }
                  className={`
                    w-full
                    py-3.5
                    rounded-2xl
                    font-semibold
                    shadow-xl
                    transition-all
                    duration-300
                    ${
                      reward.redeemable
                        ? `
                          bg-gradient-to-r
                          from-pink-500
                          via-purple-700
                          to-blue-600
                          text-white
                          hover:shadow-2xl
                          hover:scale-[1.02]
                        `
                        : `
                          bg-gray-200
                          text-gray-500
                          cursor-not-allowed
                        `
                    }
                  `}
                >
                  {reward.redeemable
                    ? "Redeem Reward"
                    : `${reward.required_stamps - reward.user_stamps} More Stamps Needed`}
                </button> */}

                      </div>
                    </div>

                  );
                })}
            </div>
          </div>

          {/* Leaderboard Sidebar */}
          {/* <aside className="w-full xl:w-[360px] xl:sticky xl:top-24 h-fit p-5 bg-white rounded-3xl shadow-lg">
                          <h2 className="text-2xl font-bold text-[#EC3186] mb-6">Leaderboard</h2>

                    
                          {leaderboard.length > 0 && (
                            <div className="flex flex-col items-center mb-6">
                              <img src={`https://i.pravatar.cc/150?img=${leaderboard[0].id}`} alt={leaderboard[0].name} className="w-32 h-32 rounded-full border-4 border-[#EC3186] mb-2" />
                              <h3 className="text-xl font-bold">{leaderboard[0].name}</h3>
                              <p className="text-gray-600 font-medium">{leaderboard[0].points} pts</p>
                              <p className="text-sm text-gray-500">{leaderboard[0].rewards} rewards collected</p>
                            </div>
                          )}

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

                        
                          {leaderboard.findIndex(u => u.name === "Alice") > 0 && (
                            <div className="mt-6 p-3 bg-yellow-100 rounded-lg text-center font-semibold">
                              Your Rank: {leaderboard.findIndex(u => u.name === "Alice") + 1}
                            </div>
                          )}
                        </aside> */}
        </div>

        {/* Top Rewards */}
        <section className="mt-24">

          {/* Section Header */}
          <div className="flex items-center gap-4 mb-8">

            <div
              className="
      w-16
      h-16
      rounded-3xl
      bg-gradient-to-br
      from-pink-500
      to-purple-700
      flex
      items-center
      justify-center
      shadow-xl
      "
            >
              <Gift className="text-white w-8 h-8" />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#1e1b4b]">
                Top Rewards For You
              </h2>

              <p className="text-lg text-gray-500 mt-1">
                Recommended rewards based on your loyalty activity.
              </p>
            </div>

          </div>

          {/* Glass Container */}
          <div
            className="
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[32px]
    shadow-2xl
    overflow-hidden
    "
          >

            <div
              className="
      bg-white/95
      backdrop-blur-xl
      rounded-[32px]
      p-8
      "
            >

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                {topRewards.length === 0 ? (

                  <div
                    className="
            col-span-full
            text-center
            py-12
            bg-gradient-to-r
            from-pink-50
            via-purple-50
            to-blue-50
            rounded-3xl
            border
            border-purple-100
            "
                  >
                    <Gift className="mx-auto text-purple-500 w-12 h-12 mb-4" />

                    <h3 className="text-xl font-semibold text-[#1e1b4b]">
                      No Personalized Rewards
                    </h3>

                    <p className="text-gray-500 mt-2">
                      Continue collecting stamps to unlock exclusive rewards.
                    </p>

                  </div>

                ) : (

                  topRewards.map((r) => (

                    <div
                      key={r.id}
                      className="
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              p-[1px]
              rounded-3xl
              shadow-xl
              hover:shadow-2xl
              hover:scale-[1.02]
              transition-all
              duration-300
              "
                    >

                      <div
                        className="
                bg-white/95
                backdrop-blur-xl
                rounded-3xl
                p-6
                h-full
                flex
                flex-col
                "
                      >

                        {/* Reward Icon */}

                        <div
                          className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  to-purple-700
                  flex
                  items-center
                  justify-center
                  shadow-lg
                  mb-5
                  "
                        >
                          <Gift className="text-white w-7 h-7" />
                        </div>

                        <h3 className="text-2xl font-bold text-[#1e1b4b]">
                          {r.name}
                        </h3>

                        <p className="text-gray-600 mt-3 flex-1">
                          {r.description}
                        </p>

                        <div
                          className="
                  mt-5
                  bg-gradient-to-r
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  border
                  border-purple-100
                  rounded-2xl
                  p-3
                  "
                        >
                          <p className="text-sm text-gray-500">
                            Merchant
                          </p>

                          <p className="font-semibold text-[#1e1b4b]">
                            {r.merchant}
                          </p>
                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>

            </div>

          </div>

        </section>


        {/* Reward Redemption History */}
        <section className="mt-24">

          {/* Header */}
          <div className="flex items-center gap-4 mb-8">

            <div
              className="
      w-16
      h-16
      rounded-3xl
      bg-gradient-to-br
      from-pink-500
      to-purple-700
      flex
      items-center
      justify-center
      shadow-xl
      "
            >
              <Award className="text-white w-8 h-8" />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#1e1b4b]">
                Your Redeemed Rewards
              </h2>

              <p className="text-gray-500 text-lg">
                View all rewards you've successfully redeemed.
              </p>
            </div>

          </div>

          {redeemedRewards.length === 0 ? (

            <div
              className="
      bg-gradient-to-r
      from-pink-50
      via-purple-50
      to-blue-50
      border
      border-purple-100
      rounded-3xl
      p-12
      text-center
      "
            >
              <Award className="mx-auto w-14 h-14 text-purple-500 mb-4" />

              <h3 className="text-2xl font-semibold text-[#1e1b4b]">
                No Redeemed Rewards
              </h3>

              <p className="text-gray-500 mt-2">
                Redeem rewards to see your redemption history here.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

              {redeemedRewards.map((reward) => (

                <div
                  key={reward.reward_id}
                  className="
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-3xl
          shadow-2xl
          hover:scale-[1.02]
          hover:shadow-purple-300/40
          transition-all
          duration-300
          "
                >

                  <div
                    className="
            bg-white/95
            backdrop-blur-xl
            rounded-3xl
            overflow-hidden
            h-full
            flex
            flex-col
            "
                  >

                    {/* Reward Image */}

                    <div className="relative">

                      <img
                        src={
                          reward.reward_image ||
                          "https://via.placeholder.com/400x250?text=Reward"
                        }
                        alt={reward.reward_title}
                        className="w-full h-56 object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                      <div className="absolute top-4 right-4">

                        <span
                          className="
                  px-4
                  py-2
                  rounded-full
                  bg-green-500
                  text-white
                  text-xs
                  font-semibold
                  shadow-lg
                  "
                        >
                          Redeemed
                        </span>

                      </div>

                    </div>

                    {/* Card Content */}

                    <div className="p-6 flex flex-col flex-1">

                      <h3 className="text-2xl font-bold text-[#1e1b4b]">
                        {reward.reward_title}
                      </h3>

                      {/* Information Panel */}

                      <div
                        className="
                mt-5
                bg-gradient-to-r
                from-pink-50
                via-purple-50
                to-blue-50
                border
                border-purple-100
                rounded-2xl
                p-4
                space-y-4
                "
                      >

                        <div className="flex items-center gap-3">



                          <Store className="w-5 h-5 text-purple-700" />



                          <div>

                            <p className="text-xs text-gray-500">
                              Merchant
                            </p>

                            <p className="font-semibold text-[#1e1b4b]">
                              {reward.merchant_name}
                            </p>

                          </div>

                        </div>

                        <div className="flex items-center gap-3">



                          <Gift className="w-5 h-5 text-indigo-600" />



                          <div>

                            <p className="text-xs text-gray-500">
                              Program
                            </p>

                            <p className="font-semibold text-[#1e1b4b]">
                              {reward.program_name}
                            </p>

                          </div>

                        </div>

                        <div className="flex items-center gap-3">


                          <Clock className="w-5 h-5 text-orange-400" />


                          <div>

                            <p className="text-xs text-gray-500">
                              Redeemed On
                            </p>

                            <p className="font-semibold text-[#1e1b4b]">
                              {new Date(reward.redeemed_at).toLocaleDateString()}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* Status */}

                      <div className="mt-6">

                        <span
                          className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  bg-green-100
                  text-green-700
                  font-semibold
                  "
                        >
                          <CheckCircle className="w-4 h-4" />

                          {reward.status}
                        </span>

                      </div>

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
