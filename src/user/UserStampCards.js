import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  QrCode, X, Star, Gift, Award, MapPin, Clock, Download, Layers, CheckCircle, Search,
  Heart,
  Users,
  Store,
  BadgeCheck,
} from "lucide-react";

import { QRCodeCanvas } from "qrcode.react";
import { useNavigate, useLocation } from "react-router-dom";
import UserStampService from "../services/userService/userStampService";
import discoverMerchantService from "../services/userService/discoverMerchantService";



/* ---------------- CONSTANTS ---------------- */
const TABS = ["ALL", "ACTIVE", "COMPLETED", "EXPIRED"];
const CATEGORIES = ["All", "Food", "Shopping", "Fitness", "Grocery"];

/* ---------------- DUMMY DATA ---------------- */
// const DUMMY_STAMP_CARDS = [
//   {
//     id: 1,
//     merchantId: 101,
//     merchantName: "Star Café",
//     tags: ["Cafe", "Popular"],
//     location: "Indiranagar",
//     rewards: "Free Coffee",
//     open: "Open • 8 AM – 11 PM",
//     merchantLogo: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80",
//     stampcode: "B343H3",
//     earnedStamps: 6,
//     totalStamps: 10,
//     status: "ACTIVE",
//     expiresAt: "15 Mar 2026",
//     category: "Food",
//     distanceKm: 1.2,
//     merchantRating: 4.6,
//     isFavorite: true,
//   },
//   {
//     id: 2,
//     merchantId: 102,
//     merchantName: "Burger Hub",
//     merchantLogo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
//     stampcode: "B343H3",
//     tags: ["Cafe", "Popular"],
//     location: "Indiranagar",
//     rewards: "Free Coffee",
//     open: "Open • 8 AM – 11 PM",
//     earnedStamps: 3,
//     totalStamps: 5,
//     status: "ACTIVE",
//     expiresAt: "02 Apr 2026",
//     category: "Food",
//     distanceKm: 2.5,
//     merchantRating: 4.2,
//     isFavorite: false,
//   },
//   {
//     id: 3,
//     merchantId: 103,
//     merchantName: "Pizza Palace",
//     merchantLogo: "https://via.placeholder.com/100",
//     stampcode: "B343H3",
//     tags: ["Cafe", "Popular"],
//     location: "Indiranagar",
//     rewards: "Free Coffee",
//     open: "Open • 8 AM – 11 PM",
//     earnedStamps: 8,
//     totalStamps: 8,
//     status: "COMPLETED",
//     expiresAt: "Redeem Anytime",
//     category: "Food",
//     distanceKm: 3.1,
//     merchantRating: 4.8,
//     isFavorite: true,
//   },
//   {
//     id: 4,
//     merchantId: 104,
//     merchantName: "Green Grocery",
//     merchantLogo: "https://via.placeholder.com/100",
//     stampcode: "B343H3",
//     tags: ["Cafe", "Popular"],
//     location: "Indiranagar",
//     rewards: "Free Coffee",
//     open: "Open • 8 AM – 11 PM",
//     earnedStamps: 12,
//     totalStamps: 12,
//     status: "COMPLETED",
//     expiresAt: "Redeem Before 30 Jan 2026",
//     category: "Grocery",
//     distanceKm: 0.8,
//     merchantRating: 4.4,
//     isFavorite: false,
//   },
//   {
//     id: 5,
//     merchantId: 105,
//     merchantName: "Fashion Point",
//     merchantLogo: "https://via.placeholder.com/100",
//     stampcode: "B343H3",
//     tags: ["Cafe", "Popular"],
//     location: "Indiranagar",
//     rewards: "Free Coffee",
//     open: "Open • 8 AM – 11 PM",
//     earnedStamps: 4,
//     totalStamps: 6,
//     status: "EXPIRED",
//     expiresAt: "Expired on 10 Jan 2026",
//     category: "Shopping",
//     distanceKm: 5.4,
//     merchantRating: 4.1,
//     isFavorite: false,
//   },
// ];

// const DUMMY_AVAILABLE_PROGRAMS = [
//   {
//     id: 3,
//     merchantId: 1,
//     merchantName: "Brew Haven Café",
//     merchantLogo:
//       "https://images.unsplash.com/photo-1559925393-8be0ec4767c8",
//     category: "Cafe",
//     location: "Vijay Nagar, Indore",
//     distanceKm: 1.2,
//     merchantRating: 4.8,
//     isJoined: false,

//     name: "Weekend Special Rewards",
//     description:
//       "Earn 5 weekend visits & unlock a surprise reward.",
//     total_stampcards: 1,

//     stampcards: [
//       {
//         id: 301,
//         title: "Weekend Visit Card",
//         required_stamps: 5,
//         collected_stamps: 0,
//         reward_title: "Surprise Gift Hamper",
//         reward_description:
//           "Visit 5 weekends and get an exclusive gift hamper.",
//         reward_image:
//           "https://images.unsplash.com/photo-1515169067868-5387ec356754",
//         expiry_date: "2025-12-31",
//         min_purchase_amount: 299,
//         terms_conditions:
//           "Valid only on Saturday & Sunday.",
//         start_date: "2025-04-01",
//         status: "active",
//         total_members: 120,
//       },
//     ],
//   },
//   {
//     id: 202,
//     merchantId: 202,
//     merchantName: "Urban Fitness",
//     merchantLogo: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800&q=80",
//     description: "Attend 12 sessions & get 1 month free.",
//     category: "Fitness",
//     totalStamps: 12,
//     rewards: "1 Month Free Membership",
//     location: "HSR Layout",
//     distanceKm: 3.5,
//     merchantRating: 4.7,
//     isJoined: false,
//   },
// ];

// const userStats = [
//   {
//     icon: <Gift className="w-10 h-10 text-[#EC3186]" />,
//     title: "Rewards",
//     value: 8,
//     bg: "bg-pink-500",
//     data: [
//       { value: 2 }, { value: 4 }, { value: 6 }, { value: 8 }, { value: 7 }
//     ]
//   },
//   {
//     icon: <Users className="w-10 h-10 text-[#EC3186]" />,
//     title: "Stamp Cards",
//     value: 3,
//     bg: "bg-yellow-500",
//     data: [
//       { value: 1 }, { value: 2 }, { value: 3 }, { value: 2 }, { value: 3 }
//     ]
//   },
//   {
//     icon: <Star className="w-10 h-10 text-[#EC3186]" />,
//     title: "Favorites",
//     value: 5,
//     bg: "bg-blue-500",
//     data: [
//       { value: 3 }, { value: 4 }, { value: 5 }, { value: 4 }, { value: 5 }
//     ]
//   },
// ];

/* ---------------- MAIN COMPONENT ---------------- */
const UserStampCards = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location?.state;

  const [activeTab, setActiveTab] = useState("ALL");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [stampCards, setStampCards] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [nearbySearch, setNearbySearch] = useState("");
  const [availablePrograms, setAvailablePrograms] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [favoriteShops, setFavoriteShops] = useState([]);


  /* QR Modal State */
  const [showQR, setShowQR] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const cardRef = useRef(null);



  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        setLocationError("Location permission denied");
      }
    );
  }, []);
  const mapSrc = userLocation
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${userLocation.lng - 0.02}%2C${userLocation.lat - 0.02}%2C${userLocation.lng + 0.02}%2C${userLocation.lat + 0.02}&layer=mapnik&marker=${userLocation.lat}%2C${userLocation.lng}`
    : "https://www.openstreetmap.org/export/embed.html?bbox=77.55%2C12.93%2C77.64%2C13.02&layer=mapnik";


  const mapStampCards = (cards = []) => {
    return cards.map((card) => {
      const earned = card.stamps_collected || 0;
      const total = card.required_stamps || 0;

      const isCompleted = earned === total;
      const isExpired = new Date(card.valid_till) < new Date();

      let status = "ACTIVE";

      if (isExpired) status = "EXPIRED";
      else if (card.reward_redeemed) status = "COMPLETED";

      return {
        id: card.stamp_id,
        merchantId: card.merchant?.business_id,
        merchantName: card.merchant?.name || "Unknown Merchant",

        merchantLogo:
          card.image_url ||
          card.merchant?.logo_url ||
          "https://via.placeholder.com/300",

        earnedStamps: earned,
        totalStamps: total,

        rewardRedeemed: card.reward_redeemed || false,

        // ✅ ADD THIS
        status,

        // ✅ ALSO STORE expiry
        isExpired,

        stampcode: card.card_title || "STAMP",
        rewards: card.reward_title || "Reward",

        location: "Unknown",
        distanceKm: 0,
        merchantRating: 0,
        category: "Food",
        expiresAt: card.valid_till,
        tags: ["Loyalty"],
        isFavorite: false,
      };
    });
  };

  const getUserId = () => {
    try {
      const user = JSON.parse(localStorage.getItem("currentUser"));
      return user?.id || null;
    } catch (error) {
      console.error("Error reading currentUser from localStorage", error);
      return null;
    }
  };

  const userId = getUserId();

  const getUserQR = () => {
    try {
      const userData = JSON.parse(localStorage.getItem("currentUser")) || {};
      const qrUrl =
        userData?.qr_code_url ||
        JSON.parse(localStorage.getItem("perkyyy_user"))?.qr_code_url;

      // console.log("🔍 QR URL from localStorage:", qrUrl);

      return qrUrl;
    } catch (err) {
      console.error("❌ Failed to read QR from localStorage", err);
      return null;
    }
  };

  const userQR = getUserQR();

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!userId) {
          console.warn("User ID not found in localStorage");
          return;
        }

        console.log("Fetching stamps for user:", userId, "Tab:", activeTab);
        let response;

        if (activeTab === "ACTIVE") {
          response = await UserStampService.getActiveStamps(userId);
        } else if (activeTab === "EXPIRED") {
          response = await UserStampService.getExpiredStamps(userId);
        } else {

          response = await UserStampService.getJoinedStamps(userId);
        }

        console.log("JOINED STAMPS API RESPONSE:", response);

        const rawCards = response?.joined_stamps || [];

        const mappedCards = mapStampCards(rawCards);

        setStampCards(mappedCards);

        // optional (unchanged)
        const programs = await UserStampService.getAllLoyaltyPrograms();
        setAvailablePrograms(programs || []);

      } catch (error) {
        console.error("Error fetching stamp cards:", error);
      }
    };

    fetchData();
  }, [userId, activeTab]);



  useEffect(() => {
    console.log("STAMP CARDS STATE UPDATED:", stampCards);
  }, [stampCards]);


  // useEffect(() => {



  //   const fetchPrograms = async () => {
  //     try {

  //       console.log("Fetching loyalty programs...");

  //       const programs = await UserStampService.getAllLoyaltyPrograms();

  //       setAvailablePrograms(programs || []);

  //     } catch (error) {
  //       console.error("Error fetching programs:", error);
  //     }
  //   };

  //   fetchPrograms();

  // }, []);

  useEffect(() => {
    if (locationState?.joinedProgram) {
      const program = locationState.joinedProgram;

      const newStampCard = {
        id: Date.now(),
        merchantId: program.merchantId,
        merchantName: program.merchantName,
        merchantLogo: program.merchantLogo,
        stampcode: "NEW-" + Math.floor(Math.random() * 9999),
        earnedStamps: 0,
        totalStamps: program.totalStamps,
        status: "ACTIVE",
        expiresAt: "12 Months",
        category: program.category,
        distanceKm: program.distanceKm,
        merchantRating: program.merchantRating,
        rewards: program.rewards,
        tags: ["New"],
        isFavorite: false,
      };

      setStampCards((prev) => [...prev, newStampCard]);
    }
  }, [locationState]);

  /* ---------------- FILTERING ---------------- */
  const filteredCards = useMemo(() => {
    const filtered = stampCards.filter((c) => {
      const name = c?.merchantName || "";

      const isCompleted =
        c.earnedStamps === c.totalStamps;

      const isExpired =
        new Date(c.expiresAt) < new Date();

      // TAB FILTER
      if (activeTab === "COMPLETED" && !isCompleted) return false;
      if (activeTab === "ACTIVE" && (isCompleted || isExpired)) return false;
      if (activeTab === "EXPIRED" && !isExpired) return false;

      return (
        (category === "All" || c.category === category) &&
        name.toLowerCase().includes(search.toLowerCase())
      );
    });

    // 🔥 ADD SORTING HERE (IMPORTANT)
    return filtered.sort((a, b) => {
      const now = new Date();

      const isExpiredA = new Date(a.expiresAt) < now;
      const isExpiredB = new Date(b.expiresAt) < now;

      const isRedeemedA = a.rewardRedeemed;
      const isRedeemedB = b.rewardRedeemed;

      const isActiveA = !isExpiredA && !isRedeemedA;
      const isActiveB = !isExpiredB && !isRedeemedB;

      // ✅ Active first
      if (isActiveA && !isActiveB) return -1;
      if (!isActiveA && isActiveB) return 1;

      // ✅ Then completed (ready to redeem)
      const isCompletedA = a.earnedStamps === a.totalStamps;
      const isCompletedB = b.earnedStamps === b.totalStamps;

      if (isCompletedA && !isCompletedB) return -1;
      if (!isCompletedA && isCompletedB) return 1;

      // ✅ Redeemed below that
      if (isRedeemedA && !isRedeemedB) return 1;
      if (!isRedeemedA && isRedeemedB) return -1;

      // ✅ Expired last
      if (isExpiredA && !isExpiredB) return 1;
      if (!isExpiredA && isExpiredB) return -1;

      return 0;
    });
  }, [activeTab, category, search, stampCards]);

  const redeemedCards = stampCards.filter(
    (card) => card.rewardRedeemed === true
  );
  /* ---------------- DOWNLOAD ---------------- */
  const downloadCard = () => {
    alert("PNG download will be enabled via html2canvas");
  };


  const nearbyShops = [...stampCards].sort(
    (a, b) => a.distanceKm - b.distanceKm
  );

  /* ---------------- ANALYTICS ---------------- */
  const totalStamps = stampCards.reduce(
    (sum, c) => sum + c.earnedStamps,
    0
  );
  const activeCount = stampCards.filter((c) => c.status === "ACTIVE").length;
  const completedCount = stampCards.filter(
    (c) => c.status === "COMPLETED"
  ).length;


  const filteredNearbyShops = nearbyShops.filter((shop) => {
    const name = shop?.merchantName || shop?.merchant_name || "";
    return name.toLowerCase().includes(nearbySearch.toLowerCase());
  });

  /* ---------------- QR PAYLOAD ---------------- */
  const qrPayload =
    selectedCard &&
    JSON.stringify({
      type: "STAMP_REDEEM",
      userId: 999, // from auth
      merchantId: selectedCard.merchantId,
      stampCardId: selectedCard.id,
      timestamp: Date.now(),
    });



  const analyticsStats = [
    {
      title: "Total Stamps",
      value: totalStamps,
      icon: <Layers className="w-10 h-10 text-[#EC3186]" />,
    },
    {
      title: "Active Programs",
      value: activeCount,
      icon: <Gift className="w-10 h-10 text-[#EC3186]" />,
    },
    {
      title: "Rewards Earned",
      value: completedCount,
      icon: <CheckCircle className="w-10 h-10 text-[#EC3186]" />,
    },
    {
      title: "Favorite Shops",
      value: favoriteShops.length,
      icon: <Star className="w-10 h-10 text-[#EC3186]" />,
    },
  ];
  const formatDate = (date) => {
    if (!date) return "No expiry";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);


  useEffect(() => {
    const fetchFavoriteShops = async () => {
      try {
        const userId = getUserId();

       const response =
        await discoverMerchantService.getAllBusinesses(userId);

      const businesses = response?.merchants || [];
        console.log("⭐ Discover Businesses:", response);

       
        const favorites = businesses.filter(
          (merchant) =>
            merchant.is_following === true ||
            merchant.is_liked === true
        );

        setFavoriteShops(favorites);
      } catch (error) {
        console.error(
          "Failed to fetch favorite shops",
          error
        );
      }
    };

    fetchFavoriteShops();
  }, []);



  const sortedPrograms = [...availablePrograms]
    .filter((program) => {
      const expiry =
        program.ends_at ||
        program.expiry_date;

      // no valid date => hide
      if (!expiry) return false;

      const expiryDate = new Date(expiry);
      expiryDate.setHours(23, 59, 59, 999);

      return expiryDate >= today;
    })
    .filter((program) => !program.isJoined)
    .sort(
      (a, b) =>
        new Date(b.created_at) -
        new Date(a.created_at)
    );

  const visiblePrograms = sortedPrograms.slice(0, visibleCount);
  console.log("Available Programs:", availablePrograms);
  console.log("Sorted Programs:", sortedPrograms);
  return (
    <div className="p-4 sm:p-6 max-w-8xl md:mx-16 mx-auto pt-4 md:pt-20 space-y-10 text-black">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-[#EC3186]">
          My Stamp Cards
        </h1>
        <p className="text-gray-500">
          Track rewards, discover shops & redeem instantly
        </p>
      </div>

      {/* ANALYTICS – PREMIUM STATS CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsStats.map((stat, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-xl cursor-pointer
                 transform hover:scale-105 transition-all duration-300"
            style={{ background: "#FFFFFF" }}
          >
            {/* Decorative Glow */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 bg-[#EC3186] blur-3xl"></div>

            <div className="relative z-10 p-6 flex flex-col gap-3">
              {/* Title + Icon */}
              <div className="flex justify-between items-center">
                <span className="text-[#EC3186] font-semibold text-lg sm:text-xl">
                  {stat.title}
                </span>
                <div className="p-3 rounded-full bg-[#EC3186]/10">
                  {stat.icon}
                </div>
              </div>

              {/* Value */}
              <span className="text-[#EC3186] text-3xl sm:text-4xl font-bold">
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </section>


      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center">
        {/* SEARCH */}
        <div className="relative w-full sm:w-[420px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            placeholder="Search shops..."
            className="w-full pl-12 pr-4 py-3 border rounded-full
                 focus:outline-none focus:ring-2 focus:ring-[#EC3186]/40
                 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <select
          className="px-4 py-3 border rounded-full
               focus:outline-none focus:ring-2 focus:ring-[#EC3186]/40"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>


      {/* TABS */}
      <div className="flex flex-wrap gap-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 sm:px-6 py-2 rounded-full font-semibold ${activeTab === tab
              ? "bg-[#0B61FF] text-white"
              : "bg-gray-100 text-gray-600"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ================= STAMP CARD GRID (NEW DESIGN) ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCards.map((merchant) => {


          const progress =
            merchant.totalStamps > 0
              ? (merchant.earnedStamps / merchant.totalStamps) * 100
              : 0;

          // ✅ FIXED LOGIC (inside map)
          const isCompleted =
            merchant.earnedStamps === merchant.totalStamps;

          const isRedeemed =
            merchant.rewardRedeemed === true;

          return (
            <div
              key={merchant.id}
              ref={cardRef}
              className="relative bg-white p-5 space-y-3 rounded-2xl shadow-lg"
            >
              {/* IMAGE */}
              <img
                src={merchant.merchantLogo}
                alt={merchant.merchantName}
                className="w-full h-48 sm:h-64 object-cover rounded-2xl"
              />

              {/* HEADER */}
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  {merchant.merchantName}
                </h2>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-5 h-5 fill-yellow-400" />
                  <span className="ml-1 font-semibold text-gray-700">
                    {merchant.merchantRating}
                  </span>
                </div>
              </div>

              {/* STAMP INFO */}
              <h3 className="text-xl font-bold">
                Stamp Card – {merchant.stampcode}
              </h3>

              {/* UNITS */}
              <div className="flex flex-row gap-6">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#EC3186]" />
                  <span className="font-semibold">
                    Units – {merchant.totalStamps}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#EC3186]" />
                  <span className="font-semibold">
                    Collected – {merchant.earnedStamps}
                  </span>
                </div>
              </div>

              {/* PROGRESS */}
              <div>
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>
                    {merchant.earnedStamps}/{merchant.totalStamps}
                  </span>
                </div>
                <div className="bg-gray-200 h-2 rounded">
                  <div
                    className="bg-[#EC3186] h-2 rounded"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* META */}
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-1 text-[#EC3186]" />
                {merchant.location} • {merchant.distanceKm} km
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <Gift className="w-4 h-4 text-[#EC3186]" />
                {merchant.rewards}
              </div>
              <div className="flex items-center text-sm">
                <Clock className="w-4 h-4 mr-1 text-[#EC3186]" />
                <span className={merchant.isExpired ? "text-red-500 font-semibold" : "text-gray-600"}>
                  {merchant.isExpired
                    ? `Expired on ${formatDate(merchant.expiresAt)}`
                    : `Valid till ${formatDate(merchant.expiresAt)}`}
                </span>
              </div>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2">
                {merchant.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-pink-50 text-[#EC3186] px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
                <span className="bg-[#EC3186]/10 text-[#EC3186] px-3 py-1 rounded-full text-xs font-semibold">
                  {merchant.category}
                </span>
              </div>
              {/* {merchant.isExpired && (
                <div className="absolute inset-0 bg-black/60 rounded-2xl z-10 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    Expired
                  </span>
                </div>
              )} */}
              {/* ACTION */}
              {merchant.isExpired ? (
                <button
                  onClick={() => {
                    if (merchant.isExpired) return; // ❌ block
                    setSelectedCard(merchant);
                    setShowQR(true);
                  }}
                  disabled
                  className="w-full bg-gray-400 text-white py-2 rounded-full cursor-not-allowed"
                >
                  Expired
                </button>
              ) : isRedeemed ? (
                <button
                  disabled
                  className="w-full bg-green-100 text-green-600 py-2 rounded-full font-semibold cursor-not-allowed"
                >
                  Reward Redeemed ✅
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSelectedCard(merchant);
                    setShowQR(true);
                  }}
                  className="w-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white py-2 rounded-full font-semibold"
                >
                  {isCompleted ? "Redeem via QR" : "Collect More Stamps"}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-pink-600 flex items-center gap-2">

          Redeemed Stamp Cards
        </h2>

        {redeemedCards.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 shadow text-center text-gray-500">
            No redeemed rewards yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {redeemedCards.map((merchant) => (
              <div
                key={merchant.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                {/* Image */}
                <img
                  src={merchant.merchantLogo}
                  alt={merchant.merchantName}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5 space-y-3">
                  {/* Merchant */}
                  <h3 className="text-xl font-bold text-gray-800">
                    {merchant.merchantName}
                  </h3>

                  {/* Program */}
                  <p className="text-sm text-gray-500">
                    {merchant.stampcode}
                  </p>

                  {/* Reward */}
                  <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#EC3186]" />
                    <span>{merchant.rewards}</span>
                  </div>

                  {/* Units */}
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#EC3186]" />
                    <span>
                      {merchant.totalStamps}/{merchant.totalStamps} Stamps
                    </span>
                  </div>

                  {/* Expiry */}
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4 text-[#EC3186]" />
                    Redeemed Successfully
                  </div>

                  {/* Status */}
                  <button
                    disabled
                    className="w-full flex flex-row justify-center bg-green-100 text-green-700 py-2 rounded-full font-semibold cursor-not-allowed"
                  >
                    Reward Redeemed  <CheckCircle className="w-7 h-7" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* NEARBY SHOPS */}
      {/* <section className="bg-white rounded-2xl shadow-lg p-6 space-y-5">
  
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-xl font-bold text-[#093A66] flex items-center gap-2">
            <span className="text-2xl">📍</span>
            Nearby Shops
          </h2>

     
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              placeholder="Search nearby shops..."
              value={nearbySearch}
              onChange={(e) => setNearbySearch(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 border rounded-full
                   focus:outline-none focus:ring-2 focus:ring-[#EC3186]/40"
            />
          </div>
        </div>

      
        {!userLocation && (
          <p className="text-sm text-gray-500">
            {locationError || "Allow location access to see shops near you."}
          </p>
        )}

      
        <div className="overflow-hidden rounded-xl border">
          <iframe
            className="w-full h-56 sm:h-72"
            src={mapSrc}
            title="Nearby Shops"
          />
        </div>
      </section> */}

      {/* FAVORITES */}

      <section>
        <h2 className="text-2xl font-bold mb-6 text-[#EC3186]">
          ⭐ Favorite Shops
        </h2>

        {favoriteShops.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-md text-gray-500">
            No favorite shops found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6">
            {favoriteShops.map((merchant) => (
              <div
                key={merchant.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                {/* IMAGE */}
                <div className="relative">
                  <img
                    src={
                      merchant.logo_url ||
                      "https://via.placeholder.com/400x250?text=Merchant"
                    }
                    alt={merchant.name}
                    className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute top-3 left-3 bg-[#EC3186] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Favorite
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-5 space-y-4">
                  {/* Merchant Name */}
                  <div className="flex items-center gap-2">
                    <Store className="w-5 h-5 text-[#EC3186]" />
                    <h3 className="text-xl font-bold text-gray-800">
                      {merchant.name}
                    </h3>
                  </div>

                  {/* Category */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-[#EC3186] text-xs font-semibold">
                    <BadgeCheck className="w-4 h-4" />
                    {merchant.category || "General"}
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#2563EB] mt-0.5 flex-shrink-0" />
                    <span>{merchant.address}</span>
                  </div>

                  {/* Reward */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Gift className="w-4 h-4 text-[#7C3AED]" />
                    <span>{merchant.reward_text}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex justify-between border-t pt-3">
                    <div className="flex items-center gap-2">
                      <Heart
                        className={`w-5 h-5 ${merchant.is_liked
                          ? "fill-[#EC3186] text-[#EC3186]"
                          : "text-gray-400"
                          }`}
                      />
                      <span className="font-semibold text-[#EC3186]">
                        {merchant.likes_count}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#2563EB]" />
                      <span className="font-semibold text-[#2563EB]">
                        {merchant.followers_count}
                      </span>
                    </div>
                  </div>

                  {/* Following Badge */}
                  {merchant.is_following && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold">
                      <Users className="w-4 h-4" />
                      Following
                    </div>
                  )}

                  {/* Button */}
                  <button
                    onClick={() => navigate(`/user/merchant/${merchant.id}`)}
                    className="
      w-full
      mt-2
      bg-gradient-to-r
      from-[#EC3186]
      via-[#7C3AED]
      to-[#2563EB]
      text-white
      py-2.5
      rounded-full
      font-semibold
      hover:scale-[1.02]
      transition-all
      duration-300
    "
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>


      {/* JOIN NEW PROGRAMS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#093A66]">
          🔥 Discover New Programs
        </h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePrograms.map((program, index) => (
            <div key={program.id}
              className="bg-white rounded-2xl shadow-lg p-5 space-y-4"
            >

              {/* IMAGE WRAPPER */}
              <div className="relative">

                {/* 🔥 BADGE ON IMAGE */}
                {index < 3 && (
                  <span
                    className="absolute top-2 left-2 bg-white/80 backdrop-blur text-[#EC3186] text-xs px-3 py-1 rounded-full  shadow-md">
                    New
                  </span>
                )}

                {/* IMAGE */}
                <img
                  src={program.logo_url}
                  className="w-full h-48 object-cover rounded-xl"
                  alt={program.business_name}
                />

              </div>
              <h3 className="text-xl font-bold">
                business: {program.business_name}
              </h3>

              <p className="text-gray-600 text-md">
                program: {program.program_title}
              </p>

              <p className="text-gray-600 text-sm">
                program description: {program.program_description}
              </p>
              <p className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
                program Type : {program.program_type?.replaceAll("_", " ")}
              </p>
              <div className="text-sm text-gray-500 flex flex-col gap-1">

                <span>
                  📅 {new Date(program.starts_at).toLocaleDateString()} -{" "}
                  {new Date(program.ends_at).toLocaleDateString()}
                </span>

                <span
                  className={`font-semibold ${program.status === "active"
                    ? "text-green-600"
                    : "text-red-600"
                    }`}
                >
                  ● {program.status}
                </span>
              </div>

              <button
                onClick={() =>
                  navigate(
                    `/user/merchant/${program?.business_id}`
                  )
                }
                className="w-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48]
          text-white py-2 rounded-full font-semibold"
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {visibleCount < sortedPrograms.length && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-6 py-2 rounded-full border border-[#EC3186] text-[#EC3186] font-semibold hover:bg-pink-50"
            >
              Show More
            </button>
          </div>
        )}
      </section>

      {/* QR MODAL */}
      {showQR && selectedCard && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-5 sm:p-6 w-[90%] max-w-md text-center mx-auto relative">
            <button
              className="absolute top-3 right-3"
              onClick={() => setShowQR(false)}
            >
              <X />
            </button>
            <h2 className="font-bold text-xl mb-2">
              Show QR to Cashier
            </h2>
            {userQR ? (
              <img
                src={userQR}
                alt="User QR Code"
                className="w-64 h-64 mx-auto object-contain"
              />
            ) : (
              <p className="text-gray-400">QR not available</p>
            )}
            <p className="text-xs text-gray-400 mt-3">
              Valid for a limited time
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStampCards;
