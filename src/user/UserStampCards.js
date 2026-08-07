import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  QrCode, X, Star, Gift, Award, MapPin, Clock, Download, Layers, CheckCircle, Search,
  Heart,
  Users,
  Store,
  BadgeCheck,
  CreditCard,
  FileText,
  Calendar,
} from "lucide-react";

import { QRCodeCanvas } from "qrcode.react";
import { useNavigate, useLocation } from "react-router-dom";
import UserStampService from "../services/userService/userStampService";
import discoverMerchantService from "../services/userService/discoverMerchantService";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";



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
        programtitle: card.program_title,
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
      {/* ===================== HERO SECTION ===================== */}

      <div
        className="
  relative
  overflow-hidden
  
"
      >
        <div className="relative flex flex-col lg:flex-row justify-between items-center gap-8">

          {/* Left */}
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-5xl font-bold text-[#1e1b4b]">
                My Stamp Cards
              </h1>

              <p className="text-lg text-gray-500 mt-3 max-w-2xl">
                Manage your active loyalty cards, collect stamps,
                unlock rewards, and track your redemption progress.
              </p>

            </div>

          </div>

          {/* Right */}

          <NeonGradientButton
            label="Explore Merchants"
            icon={<Store size={22} />}
            onClick={() => navigate("/user/merchant")}
            className="px-7 py-4 rounded-2xl"
          />

        </div>

      </div>

      {/* ANALYTICS – PREMIUM STATS CARDS */}
      {/* ===================== DASHBOARD ANALYTICS ===================== */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {analyticsStats.map((stat, index) => (
          <div
            key={index}
            className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      rounded-[28px]
      p-[1px]
      shadow-2xl
      hover:scale-[1.03]
      hover:shadow-purple-300/40
      transition-all
      duration-300
      "
          >
            <div
              className="
        relative
        overflow-hidden
        bg-white/95
        backdrop-blur-xl
        rounded-[28px]
        p-6
        h-full
        "
            >

              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-pink-400/20 via-purple-500/20 to-blue-500/20 rounded-full blur-3xl"></div>

              <div className="relative flex items-start justify-between">

                {/* Left */}
                <div>

                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">
                    {stat.title}
                  </p>

                  <h2 className="text-4xl font-bold text-[#1e1b4b] mt-3">
                    {stat.value}
                  </h2>

                </div>

                {/* Icon */}
                <div
                  className="
            w-16
            h-16
            rounded-2xl
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            flex
            items-center
            justify-center
            shadow-xl
            "
                >
                  {React.cloneElement(stat.icon, {
                    className: "w-8 h-8 text-white",
                  })}
                </div>

              </div>



            </div>
          </div>
        ))}

      </section>


      {/* FILTERS */}
      {/* ===================== SEARCH & FILTER ===================== */}

      <div className="flex flex-col lg:flex-row gap-5 justify-between items-center mt-4">

        {/* Search */}

        <div
          className="
    flex
    items-center
    w-full
    lg:w-[420px]
    bg-white/95
    backdrop-blur-xl
    border
    border-purple-100
    rounded-2xl
    shadow-lg
    px-5
    py-3
    "
        >
          <Search className="text-purple-500 w-6 h-6" />

          <input
            type="text"
            placeholder="Search merchants, rewards..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
      flex-1
      ml-3
      bg-transparent
      outline-none
      text-[#1e1b4b]
      placeholder:text-gray-400
      "
          />
        </div>

        {/* Category */}

        <div
          className="
    bg-white/95
    backdrop-blur-xl
    border
    border-purple-100
    rounded-2xl
    shadow-lg
    px-4
    py-3
    "
        >
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
      bg-transparent
      outline-none
      text-[#1e1b4b]
      font-medium
      cursor-pointer
      "
          >
            {CATEGORIES.map((c) => (
              <option key={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

      </div>


      {/* TABS */}
      {/* ===================== DASHBOARD TABS ===================== */}

      <div className="flex flex-wrap gap-4 ">

        {TABS.map((tab) => (

          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
      px-6
      py-2
      rounded-2xl
      font-semibold
      transition-all
      duration-300
      shadow-md

      ${activeTab === tab
                ? `
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          text-white
          shadow-xl
          hover:scale-105
          `
                : `
          bg-white/95
          backdrop-blur-xl
          border
          border-purple-100
          text-[#1e1b4b]
          hover:bg-purple-50
          hover:shadow-lg
          `
              }
      `}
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
              className="
                  bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  p-[1px]
                  rounded-[30px]
                  shadow-2xl
                  hover:shadow-purple-300/40
                  hover:scale-[1.02]
                  transition-all
                  duration-300
                  "
            >
              <div
                className="
                    relative
                    bg-white/95
                    backdrop-blur-xl
                    rounded-[30px]
                    overflow-hidden
                    h-full
                    flex
                    flex-col
                    p-4
                    "
              >
                <div className="relative">

                  <img
                    src={merchant.merchantLogo}
                    alt={merchant.merchantName}
                    className="
                      w-full
                      h-60
                      object-cover
                      rounded-2xl
                      "
                  />



                  <div className="absolute top-2 left-2">

                    <span
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-gradient-to-r
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        text-white
                        text-xs
                        font-semibold
                        shadow-lg
                        "
                    >
                      {merchant.category}
                    </span>

                  </div>

                  <div className="absolute top-2 right-2">

                    <div
                      className="
                        bg-white/90
                        backdrop-blur-xl
                        rounded-xl
                        px-2
                        py-1
                        flex
                        items-center
                        gap-2
                        shadow-lg
                        "
                    >
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />

                      <span className="font-bold">
                        {merchant.merchantRating}
                      </span>

                    </div>

                  </div>

                </div>


                <div className="flex justify-between pt-2">

                  <div>

                    <h2 className="text-2xl font-bold text-[#1e1b4b]">
                      store: {merchant.merchantName}
                    </h2>

                    {/* <h3 className="text-lg font-semibold"> {merchant.programtitle} </h3> */}
                  </div>

                </div>


                {/* UNITS */}
                <div
                  className="
                  mt-3
                  bg-gradient-to-r
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  border
                  border-purple-100
                  rounded-2xl
                  px-5 py-2
                  space-y-2
                  "
                >

                  <div className="flex justify-between">

                    <div>

                      <p className="text-gray-500 text-sm">
                        Stamp Card
                      </p>

                      <p className="font-bold text-[#1e1b4b]">
                        {merchant.stampcode}
                      </p>

                    </div>

                    <div>

                      <p className="text-gray-500 text-sm">
                        Collected
                      </p>

                      <p className="font-bold text-[#1e1b4b]">
                        {merchant.earnedStamps}/{merchant.totalStamps}
                      </p>

                    </div>

                  </div>
                  <div className="flex justify-between mb-2">

                    <span className="font-medium text-gray-600">
                      Progress
                    </span>

                    <span className="font-bold text-[#1e1b4b]">
                      {Math.round(progress)}%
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
                      style={{ width: `${progress}%` }}
                    />

                  </div>

                  {/* META */}
                  <div className="flex items-center gap-3">

                    <MapPin className="text-pink-500 w-5 h-5" />

                    <div>

                      <p className="font-semibold text-[#1e1b4b]">
                        {merchant.location}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <Gift className="text-purple-600 w-5 h-5" />

                    <div>
                      <p className="font-semibold text-[#1e1b4b]">
                        {merchant.rewards}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-orange-500 w-5 h-5" />
                    <div>
                      <p className="font-semibold">
                        {merchant.isExpired
                          ? `Expired ${formatDate(merchant.expiresAt)}`
                          : `Valid till ${formatDate(merchant.expiresAt)}`}
                      </p>

                    </div>

                  </div>
                </div>



                {/* TAGS */}
                {/* <div className="flex flex-wrap gap-2 mt-2">

                  {merchant.tags.map((tag, i) => (

                    <span
                      key={i}
                      className="
                  px-4
                  py-2
                  rounded-full
                  bg-gradient-to-r
                  from-pink-100
                  via-purple-100
                  to-blue-100
                  text-[#1e1b4b]
                  font-semibold
                  text-xs
                  "
                    >

                      {tag}

                    </span>

                  ))}

                </div> */}
                {/* {merchant.isExpired && (
                                  <div className="absolute inset-0 bg-black/60 rounded-2xl z-10 flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">
                                      Expired
                                    </span>
                                  </div>
                                )} */}
                {/* ACTION */}
                <div className="mt-3">

                  {merchant.isExpired ? (

                    <button
                      disabled
                      className="
                  w-full
                  py-3
                  rounded-2xl
                  bg-gray-200
                  text-gray-500
                  font-semibold
                  "
                    >

                      Expired

                    </button>

                  ) : isRedeemed ? (

                    <div
                      className="
                  w-full
                  py-3
                  rounded-2xl
                  bg-green-100
                  text-green-700
                  font-semibold
                  flex
                  items-center
                  justify-center
                  gap-2
                  "
                    >

                      <CheckCircle className="w-5 h-5" />

                      Reward Redeemed

                    </div>

                  ) : (

                    <button

                      onClick={() => {
                        setSelectedCard(merchant);
                        setShowQR(true);
                      }}

                      className="
                  w-full
                  py-3
                  rounded-2xl
                  font-semibold
                  text-white
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  shadow-xl
                  hover:shadow-2xl
                  hover:scale-[1.02]
                  transition-all
                  "

                    >

                      {isCompleted
                        ? "Redeem via QR"
                        : "Collect More Stamps"}

                    </button>

                  )}

                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-24">

        <div className="flex items-center gap-4 mb-8">

          <div>

            <h2 className="text-4xl font-bold text-[#1e1b4b]">
              Redeemed Stamp Cards
            </h2>

            <p className="text-gray-500 text-lg mt-1">
              View all stamp cards that have been successfully redeemed.
            </p>

          </div>

        </div>

        {redeemedCards.length === 0 ? (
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

            <Gift className="mx-auto w-14 h-14 text-purple-500 mb-4" />

            <h3 className="text-2xl font-bold text-[#1e1b4b]">
              No Redeemed Rewards
            </h3>

            <p className="text-gray-500 mt-2">
              Your redeemed stamp cards will appear here.
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {redeemedCards.map((merchant) => (
              <div
                key={merchant.id}
                className="
                                            bg-gradient-to-br
                                            from-pink-500
                                            via-purple-700
                                            to-blue-600
                                            p-[1px]
                                            rounded-[30px]
                                            shadow-2xl
                                            hover:shadow-purple-300/40
                                            hover:scale-[1.02]
                                            transition-all
                                            duration-300
                                            "
              >
                <div
                  className="
                                            bg-white/95
                                            backdrop-blur-xl
                                            rounded-[30px]
                                            overflow-hidden
                                            h-full
                                            flex
                                            flex-col
                                            p-4
                                            "
                >
                  {/* Image */}
                  <div className="relative">

                    <img
                      src={merchant.merchantLogo}
                      alt={merchant.merchantName}
                      className="
                                            w-full
                                            h-60
                                            object-cover
                                            rounded-2xl
                                            "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    <div className="absolute top-4 right-4">

                      <span
                        className="
                                            px-4
                                            py-2
                                            rounded-full
                                            bg-green-500
                                            text-white
                                            font-semibold
                                            text-xs
                                            shadow-lg
                                            "
                      >

                        Redeemed

                      </span>

                    </div>

                  </div>

                  <div className="p-1 space-y-2">
                    {/* Merchant */}
                    <h3 className="text-2xl font-bold text-[#1e1b4b]">
                      {merchant.merchantName}
                    </h3>

                    <p className="text-gray-500 ">
                      Stamp Card Reward
                    </p>

                    {/* Program */}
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
                                            p-5
                                            space-y-4
                                            "
                    >

                      <div className="flex items-center gap-3">



                        <CreditCard className="w-5 h-5 text-purple-700" />



                        <div>



                          <p className="font-semibold text-[#1e1b4b]">
                            {merchant.stampcode}
                          </p>

                        </div>

                      </div>

                      <div className="flex items-center gap-3">



                        <Gift className="w-5 h-5 text-orange-500" />



                        <div>



                          <p className="font-semibold text-[#1e1b4b]">
                            {merchant.rewards}
                          </p>

                        </div>

                      </div>

                      <div className="flex items-center gap-3">



                        <Award className="w-5 h-5 text-indigo-600" />


                        <div>



                          <p className="font-semibold text-[#1e1b4b]">
                            Collected: {merchant.totalStamps}/{merchant.totalStamps}
                          </p>

                        </div>

                      </div>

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
        <div className="flex items-center gap-4 mb-8">

          <div>

            <h2 className="text-4xl font-bold text-[#1e1b4b]">
              Favorite Shops
            </h2>

            <p className="text-gray-500 text-lg mt-1">
              Businesses you follow and interact with the most.
            </p>

          </div>

        </div>
        {favoriteShops.length === 0 ? (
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

            <Heart className="mx-auto w-14 h-14 text-pink-500 mb-4" />

            <h3 className="text-2xl font-bold text-[#1e1b4b]">
              No Favorite Shops
            </h3>

            <p className="text-gray-500 mt-2">
              Start following merchants to see them here.
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6">
            {favoriteShops.map((merchant) => (
              <div
                key={merchant.id}
                className="
                                      bg-gradient-to-br
                                      from-pink-500
                                      via-purple-700
                                      to-blue-600
                                      p-[1px]
                                      rounded-[30px]
                                      shadow-2xl
                                      hover:shadow-purple-300/40
                                      hover:scale-[1.02]
                                      transition-all
                                      duration-300
                                      "
              >
                <div
                  className="
                                      bg-white/95
                                      backdrop-blur-xl
                                      rounded-[30px]
                                      overflow-hidden
                                      h-full
                                      flex
                                      flex-col
                                      p-4
                                      "
                >
                  {/* IMAGE */}
                  <div className="relative">

                    <img
                      src={
                        merchant.logo_url ||
                        "https://via.placeholder.com/400x250?text=Merchant"
                      }
                      alt={merchant.name}
                      className="
                                      w-full
                                      h-60
                                      object-cover
                                      rounded-2xl
                                      "
                    />


                    <div className="absolute top-3 left-3">

                      <span
                        className="
                                      px-2.5
                                      py-1.5
                                      rounded-full
                                      bg-gradient-to-r
                                      from-pink-500
                                      via-purple-700
                                      to-blue-600
                                      text-white
                                      text-xs
                                      font-semibold
                                      shadow-lg
                                      "
                      >

                        Favorite

                      </span>

                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="py-2 space-y-4">
                    {/* Merchant Name */}
                    <div className="flex items-center gap-2">
                      <Store className="w-5 h-5 text-[#EC3186]" />
                      <h3 className="text-xl font-bold text-gray-800">
                        {merchant.name}
                      </h3>
                    </div>

                    {/* Category */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 text-[#EC3186] text-xs font-semibold">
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
                    <div className="grid grid-cols-2 gap-20 mt-5">

                      <div
                        className="flex 
                                      bg-pink-50
                                      rounded-2xl
                                      p-4
                                      text-center
                                      "
                      >

                        <Heart className="mx-auto text-pink-500 fill-pink-500" />


                        <p className="font-bold text-xl text-[#EC3186]">
                          {merchant.likes_count}
                        </p>

                      </div>

                      <div
                        className=" flex
                                      bg-blue-50
                                      rounded-2xl
                                      p-4
                                      text-center
                                      "
                      >

                        <Users className="mx-auto text-blue-600" />


                        <p className="font-bold text-xl text-blue-600">
                          {merchant.followers_count}
                        </p>

                      </div>

                    </div>

                    {/* Following Badge */}
                    {merchant.is_following && (
                      <div className="inline-flex items-center
                                      gap-2
                                      px-4
                                      py-2
                                      rounded-full
                                      bg-blue-100
                                      text-blue-700
                                      font-semibold  text-[#2563EB] text-xs font-semibold">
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
              </div>
            ))}
          </div>
        )}
      </section>


      {/* JOIN NEW PROGRAMS */}
      <section className="space-y-6">
        <div className="flex items-center gap-4 mb-8">

          <div>
            <h2 className="text-4xl font-bold text-[#1e1b4b]">
              Discover New Programs
            </h2>

            <p className="text-gray-500 text-lg mt-1">
              Explore newly launched loyalty programs and start collecting rewards.
            </p>
          </div>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePrograms.map((program, index) => (
            <div key={program.id}
              className="
                              bg-gradient-to-br
                              from-pink-500
                              via-purple-700
                              to-blue-600
                              p-[1px]
                              rounded-[30px]
                              shadow-2xl
                              hover:shadow-purple-300/40
                              hover:scale-[1.02]
                              transition-all
                              duration-300
                              p-5 space-y-4"
            >
              <div
                className="
                                bg-white/95
                                backdrop-blur-xl
                                rounded-[30px]
                                overflow-hidden
                                h-full
                                flex
                                flex-col
                                p-4
                                "
              >
                {/* IMAGE WRAPPER */}
                <div className="relative">

                  {index < 3 && (
                    <span
                      className="
                                    absolute
                                    top-2
                                    left-2
                                    px-3
                                    py-1.5
                                    rounded-full
                                    bg-gradient-to-r
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    text-white
                                    text-xs
                                    font-semibold
                                    shadow-lg
                                    "
                    >
                      NEW
                    </span>
                  )}

                  <img
                    src={program.logo_url}
                    alt={program.business_name}
                    className="
                                    w-full
                                    h-60
                                    object-cover
                                    rounded-2xl
                                  "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent   rounded-2xl" />

                </div>


                <div className="mt-3">

                  <h3 className="text-2xl font-bold text-[#1e1b4b]">
                    {program.business_name}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {program.program_title}
                  </p>

                </div>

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
                                p-5
                                space-y-4
                                "
                >

                  {/* Description */}

                  <div className="flex items-start gap-3">

                    <FileText className="w-5 h-5 text-pink-600 mt-1" />

                    <p className="text-gray-700 text-sm line-clamp-3">
                      {program.program_description}
                    </p>

                  </div>

                  {/* Type */}

                  <div className="flex items-center gap-3">

                    <BadgeCheck className="w-5 h-5 text-purple-700" />

                    <p className="font-semibold text-[#1e1b4b]">
                      {program.program_type?.replaceAll("_", " ")}
                    </p>

                  </div>

                  {/* Dates */}

                  <div className="flex items-center gap-3">

                    <Calendar className="w-5 h-5 text-blue-600" />

                    <p className="text-gray-700">
                      {new Date(program.starts_at).toLocaleDateString()} —{" "}
                      {new Date(program.ends_at).toLocaleDateString()}
                    </p>

                  </div>
                  <div className="pt-1">
                    <span
                      className={`
                                    px-4
                                    py-2
                                    rounded-full
                                    text-xs
                                    font-semibold
                                    shadow-lg
                                    ${program.status === "active"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                        }
                                    `}
                    >
                      {program.status}
                    </span>

                  </div>
                </div>

                <button
                  onClick={() =>
                    navigate(
                      `/user/merchant/${program?.business_id}`
                    )
                  }
                  className="
                              w-full
                              mt-1
                              py-3
                              rounded-2xl
                              font-semibold
                              text-white
                              bg-gradient-to-r
                              from-pink-500
                              via-purple-700
                              to-blue-600
                              shadow-xl
                              hover:shadow-2xl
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

        {/* Show More Button */}
        {visibleCount < sortedPrograms.length && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="
                              px-8
                              py-3
                              rounded-2xl
                              font-semibold
                              bg-white/95
                              backdrop-blur-xl
                              border
                              border-purple-100
                              text-[#1e1b4b]
                              shadow-lg
                              hover:bg-purple-50
                              hover:shadow-xl
                              transition-all
                              "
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
