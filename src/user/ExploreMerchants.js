import React, { useState, useEffect } from "react";
import {
  Search,
  Star,
  MapPin,
  Gift,
  Filter,
  Heart,
  Clock,
  Sparkles,
  Coffee,
  Cake,
  Leaf,
  Utensils,
  Scissors,
  Store,
  Dumbbell,
  Stethoscope,
  Pill,
  Shirt,
  Laptop,
  Grid,
  TrendingUp,
  Users,
  Award
} from "lucide-react";
;
import DiscoverMerchantService from "../services/userService/discoverMerchantService";
import { useNavigate } from "react-router-dom";

const ExploreMerchants = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [favorites, setFavorites] = useState([]);
  // ==========================
  // API STATES
  // ==========================
  const [discover, setDiscover] = useState({});
  const [featuredCategories, setFeaturedCategories] = useState([]);
  const [trendingMerchants, setTrendingMerchants] = useState([]);
  const [nearbyMerchants, setNearbyMerchants] = useState([]);
  const [topRewards, setTopRewards] = useState([]);
  const [merchants, setMerchants] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);

  const getUserId = () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      if (currentUser?.id) return currentUser.id;

      const perkyUser = JSON.parse(localStorage.getItem("perkyyy_user"));
      if (perkyUser?.user?.id) return perkyUser.user.id;

      return null;
    } catch (err) {
      console.error("❌ Failed to parse user from localStorage:", err);
      return null;
    }
  };

  const userId = getUserId();
  useEffect(() => {
    const loadDiscoverData = async () => {
      try {
        setLoading(true);

        const [
          discoverRes,
          categoriesRes,
          trendingRes,
          nearbyRes,
          rewardsRes,
          businessesRes,
        ] = await Promise.all([
          DiscoverMerchantService.getDiscover(),
          DiscoverMerchantService.getFeaturedCategories(),
          DiscoverMerchantService.getTrendingMerchants(),
          DiscoverMerchantService.getNearbyMerchants(22.7196, 75.8577),
          DiscoverMerchantService.getTopRewards(),
          DiscoverMerchantService.getAllBusinesses(userId), // ✅ user_id passed
        ]);

        console.log("🔥 All Businesses:", businessesRes);

        setDiscover(discoverRes);

        setFeaturedCategories(
          Array.isArray(categoriesRes)
            ? categoriesRes
            : categoriesRes?.categories ?? []
        );

        setTrendingMerchants(
          Array.isArray(trendingRes)
            ? trendingRes
            : trendingRes?.merchants ?? []
        );

        setNearbyMerchants(
          Array.isArray(nearbyRes)
            ? nearbyRes
            : nearbyRes?.merchants ?? []
        );

        setTopRewards(
          Array.isArray(rewardsRes)
            ? rewardsRes
            : rewardsRes?.rewards ?? []
        );

        // 🆕 MAIN GRID NOW USES BUSINESSES API
        const merchantsData = Array.isArray(businessesRes?.merchants)
          ? businessesRes.merchants
          : [];

        setMerchants(merchantsData);

        // Initialize liked merchants
        setFavorites(
          merchantsData
            .filter((m) => m.is_liked)
            .map((m) => m.id)
        );

      } catch (err) {
        console.error("❌ Discover merchants load failed:", err);
      } finally {
        setLoading(false);
      }
    };

    loadDiscoverData();
  }, []);

  const filteredMerchants = merchants
    .filter((m) => {
      const name = m?.name ?? "";
      const category = m?.category ?? "";

      return (
        (categoryFilter === "All" || category === categoryFilter) &&
        name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    })
    .sort((a, b) => {
      // 1. Following merchants first
      if (a.is_following !== b.is_following) {
        return Number(b.is_following) - Number(a.is_following);
      }

      // 2. Liked merchants next
      if (a.is_liked !== b.is_liked) {
        return Number(b.is_liked) - Number(a.is_liked);
      }

      // 3. Higher followers count
      if ((a.followers_count ?? 0) !== (b.followers_count ?? 0)) {
        return (b.followers_count ?? 0) - (a.followers_count ?? 0);
      }

      // 4. Higher likes count
      if ((a.likes_count ?? 0) !== (b.likes_count ?? 0)) {
        return (b.likes_count ?? 0) - (a.likes_count ?? 0);
      }

      // 5. Existing sorting
      if (sortBy === "rating") {
        return (b.rating ?? 0) - (a.rating ?? 0);
      }

      if (sortBy === "distance") {
        return (
          parseFloat(a.distance_km ?? 9999) -
          parseFloat(b.distance_km ?? 9999)
        );
      }

      return 0;
    });

  // Toggle favorites
  const toggleFavorite = async (businessId) => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    const isLiked = favorites.includes(businessId);

    // Optimistic update
    setFavorites((prev) =>
      isLiked
        ? prev.filter((id) => id !== businessId)
        : [...prev, businessId]
    );

    try {
      if (isLiked) {
        await DiscoverMerchantService.unlikeBusiness({
          user_id: userId,
          business_id: businessId,
        });
      } else {
        await DiscoverMerchantService.likeBusiness({
          user_id: userId,
          business_id: businessId,
        });
      }
    } catch (err) {
      console.error("❌ Like toggle failed:", err);

      // rollback
      setFavorites((prev) =>
        isLiked
          ? [...prev, businessId]
          : prev.filter((id) => id !== businessId)
      );
    }
  };

  // useEffect(() => {
  //   if (!userId || !merchants.length) return;

  //   const loadLikeStatus = async () => {
  //     try {
  //       const likedIds = [];

  //       for (const m of merchants) {
  //         const res = await DiscoverMerchantService.getBusinessStatus(
  //           userId,
  //           m.id
  //         );

  //         if (res?.liked) likedIds.push(m.id);
  //       }

  //       setFavorites(likedIds);
  //     } catch (err) {
  //       console.error("❌ Failed to load like status:", err);
  //     }
  //   };

  //   loadLikeStatus();
  // }, [merchants, userId]);



  const categories = [
    { name: "All", icon: <Grid className="w-4 h-4" /> },
    { name: "Cafe", icon: <Coffee className="w-4 h-4" /> },
    { name: "Bakery", icon: <Cake className="w-4 h-4" /> },
    { name: "Health Bar", icon: <Leaf className="w-4 h-4" /> },
    { name: "Restaurant", icon: <Utensils className="w-4 h-4" /> },
    { name: "Salon", icon: <Scissors className="w-4 h-4" /> },

    // Added from CATEGORY_OPTIONS
    { name: "Retail", icon: <Store className="w-4 h-4" /> },
    { name: "Gym", icon: <Dumbbell className="w-4 h-4" /> },
    { name: "Hospital", icon: <Stethoscope className="w-4 h-4" /> },
    { name: "Pharmacy", icon: <Pill className="w-4 h-4" /> },
    { name: "Supermarket", icon: <Store className="w-4 h-4" /> },
    { name: "Clothing", icon: <Shirt className="w-4 h-4" /> },
    { name: "Electronics", icon: <Laptop className="w-4 h-4" /> },
  ];
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-500">
        Loading merchants near you...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-2 md:py-16 px-4 sm:px-6 md:px-10 lg:px-24 font-sans bg-pink-50/30">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
        <div className="flex items-center justify-between flex-wrap gap-6 mb-10">

          <div className="flex items-center gap-4 pt-4">

            <div
              className="
                w-20
                h-20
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
              <Store className="text-white" size={40} />
            </div>

            <div>

              <h1 className="text-5xl font-bold text-[#1e1b4b]">
                Explore Merchants
              </h1>

              <p className="text-xl text-gray-600 mt-2">
                Discover nearby businesses, collect stamps and redeem rewards.
              </p>

            </div>

          </div>

        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div
            className="
                bg-white/90
                backdrop-blur-xl
                rounded-3xl
                border
                border-purple-100
                shadow-xl
                px-5
                py-4
                flex
                items-center
                "
          >
            <Search className="text-[#EC3186] mr-2 w-5 h-5" />
            <input
              type="text"
              placeholder="Search merchants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="
                flex-1
                bg-transparent
                outline-none
                text-lg
                text-[#1e1b4b]
                placeholder-gray-400
                "
            />
          </div>

          {/* Sort */}
          {/* <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="border-2 border-[#EC3186] rounded-full px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF6D48]"
                          >
                            <option value="rating">Sort by Rating</option>
                            <option value="distance">Sort by Distance</option>
                          </select> */}
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setCategoryFilter(cat.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105 border ${categoryFilter === cat.name
              ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-xl"
              : "bg-white/95 backdrop-blur-xl border border-purple-100 text-[#1e1b4b] hover:bg-purple-50"
              }`}
          >
            {cat.icon}
            {cat.name}
          </button>
        ))}
      </div>

      {/* Merchant Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMerchants.slice(0, visibleCount).map((merchant) => (
          <div key={merchant.id}
            className="relative bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-3xl
                shadow-2xl
                overflow-hidden
                hover:scale-[1.02]
                transition-all rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group"
          >
            <div
              className="
                bg-white/95
                backdrop-blur-xl
                rounded-3xl
                overflow-hidden
                h-full
                "
            >
              {/* Image */}
              <div className="relative">
                <div className="absolute inset-0 " />
                <img
                  src={merchant.logo_url || merchant.cover_image}
                  alt={merchant.name}
                  className="h-64 w-full pt-4 px-4 object-cover rounded-3xl group-hover:scale-110 transition-transform duration-300"
                />

                {merchant.rating > 4.7 && (
                  <div className="absolute top-6 left-6 bg-gradient-to-r
                from-yellow-400
                to-orange-500
                text-white text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Top Pick
                  </div>
                )}
                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(merchant.id)}
                  className="absolute top-6 right-6 bg-white/30
                backdrop-blur-xl
                border
                border-white/30
                shadow-lg backdrop-blur-md p-2 rounded-full  hover:bg-white transition"
                >
                  <Heart
                    className={`w-5 h-5 ${favorites.includes(merchant.id) || merchant.is_liked
                      ? "fill-[#EC3186] text-[#EC3186]"
                      : "text-gray-500"
                      }`}
                  />
                </button>
              </div>

              {/* Details */}
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl
                font-bold
                text-[#1e1b4b] ">
                    {merchant.name}
                  </h2>
                  <div className="flex items-center text-yellow-500">
                    <Star className="w-5 h-5 fill-yellow-400" />
                    <span className="ml-1 font-semibold text-gray-700">
                      {merchant.rating ?? "4.0"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 mr-1 text-[#EC3186]" />
                  {merchant.address} • {merchant.distance_km ?? "--"} km

                </div>

                <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                  <Gift className="w-4 h-4 text-[#EC3186]" />
                  {merchant.reward_title || "Rewards available"}

                </div>
                <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                  <Gift className="w-4 h-4 text-[#EC3186]" />
                  {merchant.reward_text || "Rewards available"}

                </div>

                <div className="flex items-center text-gray-600 text-sm">
                  <Clock className="w-4 h-4 mr-1 text-[#EC3186]" />
                  {merchant.open_hours || "Timing not available"}

                </div>

                <div className="flex flex-wrap gap-2">
                  {Array.isArray(merchant.tags) &&
                    merchant.tags.map((tag) => (
                      <span
                        key={`${merchant.id}-tag-${tag}`}
                        className="inline-block bg-pink-50 text-[#EC3186] px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 bg-gradient-to-r
                from-blue-100
                to-indigo-100
                rounded-full  text-blue-600 px-3 py-1 ">
                      <Users className="w-4 h-4" />
                      <span className="font-semibold">
                        {merchant.followers_count ?? 0}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 bg-pink-50 text-[#EC3186] px-3 py-1 bg-gradient-to-r
                from-pink-100
                to-purple-100
                rounded-full">
                      <Heart
                        className={`w-4 h-4 ${favorites.includes(merchant.id) || merchant.is_liked
                          ? "fill-[#EC3186]"
                          : ""
                          }`}
                      />
                      <span className="font-semibold">
                        {merchant.likes_count ?? 0}
                      </span>
                    </div>
                  </div>
                  <span className="inline-block bg-[#EC3186]/10 text-[#EC3186] px-3 py-1 bg-gradient-to-r
                from-pink-500
                to-purple-700
                text-white
                rounded-full text-xs font-semibold">
                    {merchant.category || "General"}
                  </span>
                </div>

                {/* CTA */}
                <button
                  className="mt-3 w-full bg-gradient-to-r from-pink-500
                via-purple-700
                to-blue-600
                rounded-2xl
                shadow-xl
                hover:scale-[1.02] text-white py-2 rounded-full font-semibold hover:opacity-90 transition-all"
                  onClick={() => navigate(`/user/merchant/${merchant.id}`)}

                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {visibleCount < filteredMerchants.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setVisibleCount((prev) => prev + 10)}
            className="px-6 py-3 bg-gradient-to-r from-pink-500
                via-purple-700
                to-blue-600
                rounded-2xl
                shadow-xl
                hover:scale-[1.02] text-white rounded-full font-semibold shadow-lg hover:scale-105 transition-all"
          >
            Show More
          </button>
        </div>
      )}

      {/* Empty State */}
      {filteredMerchants.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No merchants found. Try adjusting your search or filters.
        </div>
      )}




      {/* Featured Categories */}
      {/* <section className="mt-20">
                        <h2 className="text-3xl font-bold text-[#EC3186] mb-6">
                          Featured Categories
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                          {Array.isArray(featuredCategories) && featuredCategories.map((cat) => (
                            <div key={cat.id} className="...">
                              <Sparkles className="w-8 h-8 text-[#EC3186] mb-3" />
                              <p className="font-semibold text-[#EC3186]">{cat.name}</p>
                            </div>
                          ))}


                        </div>
                      </section> */}


      <section className="mt-20">
        <h2 className="text-3xl font-bold text-[#1e1b4b] mb-6">
          Trending Merchants
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingMerchants.map((merchant) => (
            <div
              key={merchant.id}
              className="
                    min-w-[220px]
                    sm:min-w-[250px]
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-700
                    to-blue-600
                    p-[1px]
                    rounded-3xl
                    shadow-2xl
                    h-full
                  "
            >
              <div
                className="
                      bg-white/95
                      backdrop-blur-xl
                      rounded-3xl
                      h-full
                      flex
                      flex-col
                      overflow-hidden
                    "
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={
                      merchant.business_logo ||
                      "https://via.placeholder.com/400x250?text=Merchant"
                    }
                    alt={merchant.merchant_name}
                    className="pt-4 px-4
                              h-60
                              w-full
                              object-cover
                              rounded-3xl
                              group-hover:scale-110
                              transition-transform
                              duration-300
                            "
                  />

                  <div className="absolute top-6 left-6 bg-[#EC3186] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Trending
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-800">
                    {merchant.merchant_name}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <Award className="w-4 h-4 text-[#EC3186]" />
                    <span>{merchant.categories || "General"}</span>
                  </div>

                  <div className="flex items-start gap-2 mt-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#EC3186] mt-0.5 flex-shrink-0" />
                    <div className="min-h-[48px]">
                      <span className="line-clamp-2">
                        {merchant.business_location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-2">

                    <div className="bg-pink-50 rounded-xl p-3 text-center">
                      <TrendingUp className="w-5 h-5 text-[#EC3186] mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Programs</p>
                      <p className="font-bold text-[#EC3186]">
                        {merchant.active_programs}
                      </p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-3 text-center">
                      <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Followers</p>
                      <p className="font-bold text-blue-600">
                        {merchant.followers_count}
                      </p>
                    </div>

                    <div className="bg-purple-50 rounded-xl p-3 text-center">
                      <Heart className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Likes</p>
                      <p className="font-bold text-purple-600">
                        {merchant.likes_count}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/user/merchant/${merchant.business_id}`);
                    }}
                    className="
                      mt-5
                      w-full
                      bg-gradient-to-r
                      from-[#EC3186]
                      via-[#7C3AED]
                      to-[#2563EB]
                      text-white
                      py-2.5
                      rounded-xl
                      font-semibold
                      hover:scale-[1.02]
                      transition-all
                    "
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nearby Merchants */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold text-[#EC3186] mb-6">
          Nearby Merchants
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nearbyMerchants.map((m) => (
            <div
              key={m.id}
              className="flex items-center bg-white border border-gray-200 rounded-2xl p-4 shadow-sm"
            >
              <img
                src={m.image_url}
                alt={m.name}
                className="w-24 h-24 rounded-xl object-cover mr-4"
              />
              <div>
                <h4 className="font-semibold text-lg text-gray-800">{m.name}</h4>
                <p className="text-sm text-gray-600">
                  {m.distance_km} km away
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Rewards */}
      <section className="mt-20 bg-gradient-to-r from-[#EC3186] via-[#7C3AED] to-[#2563EB] rounded-3xl p-10 text-white">
        <h2 className="text-3xl font-bold mb-6">
          Top Rewards For You
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRewards.filter(
            (reward) => reward.reward_status === "active"
          ).length > 0 ? (
            topRewards
              .filter(
                (reward) => reward.reward_status === "active"
              )
              .map((reward) => (
                <div
                  key={reward.reward_id}
                  onClick={() =>
                    reward.merchant?.merchant_id &&
                    navigate(`/user/merchant/${reward.merchant.merchant_id}`)
                  }
                  className="
                  bg-white/20
                backdrop-blur-xl
                border
                border-white/30
                rounded-3xl

                    p-6
                  
                    border
                    border-white/20
                    cursor-pointer
                    hover:bg-white/20
                    hover:scale-105
                    transition-all
                    duration-300
                  "
                >

                  {/* Reward Title */}
                  <h3 className="text-xl font-bold">
                    {reward.reward_title || "Reward"}
                  </h3>

                  {/* Description */}
                  <p className="text-sm opacity-90 mt-2">
                    {reward.reward_description || "No description available"}
                  </p>

                  {/* Merchant */}
                  <p className="mt-3 text-sm">
                    Merchant:
                    <span className="font-semibold ml-1">
                      {reward.merchant?.business_name || "Unknown"}
                    </span>
                  </p>

                  {/* Program */}
                  <p className="text-sm mt-1">
                    Program:
                    <span className="font-semibold ml-1">
                      {reward.program?.program_title || "N/A"}
                    </span>
                  </p>

                  {/* Stamps Required */}
                  <p className="text-sm mt-2">
                    Stamps Required:
                    <span className="font-semibold ml-1">
                      {reward.stamps_required ?? 0}
                    </span>
                  </p>

                  {/* Redemption Count */}
                  <p className="text-sm mt-1">
                    Redemptions:
                    <span className="font-semibold ml-1">
                      {reward.redemption_count}
                    </span>
                  </p>

                  {/* Status */}
                  <div className="mt-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${reward.reward_status === "active"
                        ? "bg-green-400 text-black"
                        : "bg-red-400 text-black"
                        }`}
                    >
                      {reward.reward_status}
                    </span>
                  </div>
                </div>
              ))
          ) : (
            <p className="text-white/80">
              No rewards available at the moment
            </p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-20 text-center">
        <h2 className="text-3xl font-bold text-[#EC3186] mb-8">
          What Users Say
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              name: "Ananya",
              text: "Love collecting stamps and getting free rewards!",
            },
            {
              name: "Rahul",
              text: "Super smooth experience and lots of offers nearby!",
            },
            {
              name: "Sneha",
              text: "Found my favorite café here and earned free coffee!",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-3xl
                shadow-xl shadow-md rounded-3xl p-6 border border-pink-100"
            >
              <div className="bg-white/95
                backdrop-blur-xl
                rounded-3xl
                p-6">
                <p className="italic text-gray-700 mb-4">“{t.text}”</p>
                <p className="font-bold text-[#EC3186]">- {t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Merchant CTA */}
      <section className="mt-20 bg-pink-50 p-10 rounded-3xl text-center">
        <h2 className="text-3xl font-bold text-[#EC3186] mb-4">
          Are You a Merchant?
        </h2>
        <p className="text-gray-700 mb-6">
          Join our platform and reward loyal customers effortlessly.
        </p>
        <button className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90">
          Register as a Merchant
        </button>
      </section>

      {/* Newsletter Signup */}
      {/* <section className="mt-20 bg-white p-10 rounded-3xl shadow-md text-center mb-10">
                        <h2 className="text-3xl font-bold text-[#EC3186] mb-4">
                          Stay Updated
                        </h2>
                        <p className="text-gray-600 mb-6">
                          Get the latest merchant offers and rewards directly to your inbox.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-3">
                          <input
                            type="email"
                            placeholder="Enter your email"
                            className="border-2 border-[#EC3186] rounded-full px-4 py-2 w-full sm:w-72 focus:outline-none"
                          />
                          <button className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white px-6 py-2 rounded-full font-semibold hover:opacity-90">
                            Subscribe
                          </button>
                        </div>
                      </section> */}
    </div>
  );
};

export default ExploreMerchants;
