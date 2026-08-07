import React, { useEffect, useState } from "react";
import { MapPin, Star, Clock, Gift, Award, CheckCircle, Heart, MessageCircle, Users } from "lucide-react";
import { useToast } from "../components/Toast/toastContext";

import { useLocation, useNavigate, useParams } from "react-router-dom";
import DiscoverMerchantService from "../services/userService/discoverMerchantService";
import MerchantProgramsService from "../services/userService/MerchantProgramsService";
import FeedbackService from "../services/feedbackService";


// const dummyMerchant = {
//   id: 1,
//   name: "Brew Haven Café",
//   logo_url:
//     "https://images.unsplash.com/photo-1559925393-8be0ec4767c8",
//   cover_image:
//     "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
//   rating: 4.8,
//   total_reviews: 1284,
//   category: "Cafe",
//   location: "Vijay Nagar, Indore, MP",
//   full_address: "12, Vijay Nagar Square, Indore, Madhya Pradesh 452010",
//   distance_km: 1.2,
//   open_hours: "9:00 AM - 10:00 PM",
//   is_open: true,
//   phone: "+91 98765 43210",
//   email: "contact@brewhaven.com",
//   website: "www.brewhaven.com",
//   total_members: 3240,
//   total_programs: 3,
//   description:
//     "A cozy café offering handcrafted coffee, desserts, and exclusive loyalty rewards.",
// };


// const dummyPrograms = [
//   {
//     id: 1,
//     name: "Coffee Lovers Program",
//     description: "Buy coffee and earn free drinks.",
//     total_stampcards: 2,
//     stampcards: [
//       {
//         id: 101,
//         title: "Classic Coffee Card",
//         required_stamps: 10,
//         collected_stamps: 6,
//         reward_title: "Free Classic Coffee",
//         reward_description: "Get 1 free classic coffee after 10 stamps.",
//         reward_image:
//           "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
//         expiry_date: "2025-12-31",
//         min_purchase_amount: 199,
//         terms_conditions:
//           "Valid for dine-in only. Cannot be combined with other offers.",
//         start_date: "2025-01-01",
//         status: "active",
//         total_members: 1240,
//       },
//       {
//         id: 102,
//         title: "Premium Coffee Card",
//         required_stamps: 8,
//         collected_stamps: 8,
//         reward_title: "Free Premium Latte",
//         reward_description:
//           "Collect 8 stamps and enjoy a free premium latte.",
//         reward_image:
//           "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
//         expiry_date: "2025-09-30",
//         min_purchase_amount: 249,
//         terms_conditions:
//           "Valid for takeaway and dine-in. One reward per customer.",
//         start_date: "2025-02-01",
//         status: "active",
//         total_members: 860,
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "Dessert Rewards",
//     description: "Earn sweet rewards with every dessert purchase.",
//     total_stampcards: 1,
//     stampcards: [
//       {
//         id: 201,
//         title: "Sweet Treat Card",
//         required_stamps: 6,
//         collected_stamps: 3,
//         reward_title: "Free Brownie",
//         reward_description: "Get a free brownie after 6 dessert purchases.",
//         reward_image:
//           "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
//         expiry_date: "2025-11-30",
//         min_purchase_amount: 149,
//         terms_conditions:
//           "Applicable on selected desserts only.",
//         start_date: "2025-03-01",
//         status: "active",
//         total_members: 540,
//       },
//     ],
//   },
// ];

// const dummyUserPrograms = [
//   {
//     id: 1,
//     program_name: "Coffee Lovers Program",
//     card_title: "Classic Coffee Card",
//     reward_title: "Free Classic Coffee",
//     reward_image:
//       "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
//     required_stamps: 10,
//     collected_stamps: 7,
//     expiry_date: "2025-12-31",
//     last_stamp_date: "2025-02-10",
//     total_visits: 7,
//     points_earned: 350,
//     status: "active",
//   },
//   {
//     id: 2,
//     program_name: "Dessert Rewards",
//     card_title: "Sweet Treat Card",
//     reward_title: "Free Brownie",
//     reward_image:
//       "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
//     required_stamps: 6,
//     collected_stamps: 6,
//     expiry_date: "2025-09-30",
//     last_stamp_date: "2025-02-12",
//     total_visits: 6,
//     points_earned: 420,
//     status: "completed",
//   },
// ];


// const dummyAvailablePrograms = [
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
// ];



function MerchantDetail() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const location = useLocation();
  const locationState = location?.state;

  const { merchantId } = useParams();

  const [merchant, setMerchant] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [userPrograms, setUserPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [issue, setIssue] = useState("");
  const [followersCount, setFollowersCount] = useState(0);
  const userjoinedPrograms = programs.filter(p => p.joined === true);


  const getUserId = () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const perkyUser = JSON.parse(localStorage.getItem("perkyyy_user"));

      const id =
        currentUser?.id ||
        perkyUser?.user?.id ||
        null;

      console.log("🔥 USER ID FOUND:", id);

      return id ? Number(id) : null; // ✅ FORCE NUMBER
    } catch (err) {
      console.error("User parse error", err);
      return null;
    }
  };

  const userId = getUserId();


  useEffect(() => {
    // wait until programs loaded
    if (!programs || programs.length === 0) return;

    const hasJoined = programs.some(p => p.joined === true);

    if (!hasJoined) return;

    const alreadyGiven = localStorage.getItem(`feedback_given_${merchantId}`);
    const dismissed = localStorage.getItem(`feedback_dismissed_${merchantId}`);

    // ✅ only block if already interacted
    if (alreadyGiven || dismissed) return;

    const timer = setTimeout(() => {
      setShowFeedbackModal(true);
    }, 7000);

    return () => clearTimeout(timer);

  }, [programs, merchantId]);

  const handleSubmitFeedback = async () => {
    if (rating === 0) {
      showToast("Please select a rating", "error");
      return;
    }

    if (!feedback.trim()) {
      showToast("Please enter feedback", "error");
      return;
    }

    try {
      setSubmitting(true);

      const res = await FeedbackService.submitFeedback({
        user_id: Number(userId),
        business_id: Number(merchantId),
        rating,
        feedback: issue
          ? `${feedback} (Issue: ${issue})`
          : feedback,
        suggestion,
      });

      console.log("✅ Feedback Response:", res);

      // ✅ SUCCESS TOAST (FROM API MESSAGE)
      showToast(res?.message || "Feedback submitted successfully", "success");

      // 🔥 OPTIONAL: update rating UI instantly
      if (res?.data?.average_rating) {
        setMerchant((prev) => ({
          ...prev,
          rating: res.data.average_rating,
          total_reviews: (prev.total_reviews || 0) + 1,
        }));
      }

      localStorage.setItem(`feedback_given_${merchantId}`, true);

      // RESET
      setShowFeedbackModal(false);
      setFeedback("");
      setSuggestion("");
      setRating(0);
      setIssue("");

    } catch (err) {
      console.error("❌ Feedback Error:", err);

      let errorMessage = "Failed to submit feedback";

      // ✅ Case 1: Custom Error (your api.js)
      if (err?.message) {
        errorMessage = err.message;
      }

      // ✅ Case 2: Axios error (fallback)
      const apiMessage = err?.response?.data?.message;

      if (Array.isArray(apiMessage)) {
        errorMessage = apiMessage[0];
      } else if (typeof apiMessage === "string") {
        errorMessage = apiMessage;
      }

      showToast(errorMessage, "error");

      // ✅ Handle already submitted case
      if (errorMessage.includes("already submitted")) {
        localStorage.setItem(`feedback_given_${merchantId}`, true);
        setShowFeedbackModal(false);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseFeedback = () => {
    localStorage.setItem(`feedback_dismissed_${merchantId}`, true);
    setShowFeedbackModal(false);
  };
  useEffect(() => {
    if (!userId || !merchantId) return;

    const loadStatus = async () => {
      try {
        const res = await DiscoverMerchantService.getBusinessStatus(
          userId,
          merchantId
        );

        console.log("📊 Business Status:", res);

        setIsFollowing(res?.is_following || false);
        setIsLiked(res?.is_liked || false);
        setLikesCount(res?.likes_count || 0);
        setFollowersCount(res?.followers_count || 0);
      } catch (err) {
        console.error("❌ Failed to load status:", err);
      }
    };

    loadStatus();
  }, [merchantId, userId]);

  const handleFollowToggle = async () => {
    const uid = Number(userId);
    const bid = Number(merchantId);

    console.log("🟡 [FOLLOW CLICK]");
    console.log("userId:", uid);
    console.log("merchantId:", bid);
    console.log("isFollowing BEFORE:", isFollowing);

    if (!uid) {
      console.warn("❌ No userId");
      alert("Please login first");
      return;
    }

    const prevState = isFollowing;
    setIsFollowing(!prevState);
    setFollowersCount((prev) => (prevState ? prev - 1 : prev + 1));
    try {
      if (prevState) {
        console.log("👉 Calling UNFOLLOW API...");
        const res = await DiscoverMerchantService.unfollowBusiness({
          user_id: uid,
          business_id: bid,
        });
        console.log("✅ UNFOLLOW RESPONSE:", res);
      } else {
        console.log("👉 Calling FOLLOW API...");
        const res = await DiscoverMerchantService.followBusiness({
          user_id: uid,
          business_id: bid,
        });
        console.log("✅ FOLLOW RESPONSE:", res);
      }
    } catch (err) {
      console.error("❌ Follow toggle failed:", err?.response?.data || err);
      setIsFollowing(prevState);
    }

    console.log("isFollowing AFTER:", !prevState);
  };


  const toggleFavorite = async (businessId) => {
    const uid = Number(userId);
    const bid = Number(businessId);

    console.log("🟡 [LIKE CLICK]");
    console.log("userId:", uid);
    console.log("businessId:", bid);
    console.log("isLiked BEFORE:", isLiked);

    if (!uid || !bid) {
      console.warn("❌ Invalid IDs", { uid, bid });
      alert("Invalid user or business ID");
      return;
    }

    const prevLiked = isLiked;

    setIsLiked(!prevLiked);
    setLikesCount((prev) => (prevLiked ? prev - 1 : prev + 1));

    try {
      if (prevLiked) {
        console.log("👉 Calling UNLIKE API...");
        const res = await DiscoverMerchantService.unlikeBusiness({
          user_id: uid,
          business_id: bid,
        });
        console.log("✅ UNLIKE RESPONSE:", res);
      } else {
        console.log("👉 Calling LIKE API...");
        const res = await DiscoverMerchantService.likeBusiness({
          user_id: uid,
          business_id: bid,
        });
        console.log("✅ LIKE RESPONSE:", res);
      }
    } catch (err) {
      console.error("❌ Like toggle failed:", err?.response?.data || err);

      setIsLiked(prevLiked);
      setLikesCount((prev) => (prevLiked ? prev + 1 : prev - 1));
    }

    console.log("isLiked AFTER:", !prevLiked);
  };

  // useEffect(() => {
  //   const loadMerchantDetails = async () => {
  //     try {
  //       setLoading(true);

  //       const response =
  //         await DiscoverMerchantService.getBusinessPublicProfile(merchantId);

  //       console.log("📄 Public Profile API Response:", response);

  //       if (!response || response.status !== "ok") {
  //         setMerchant(null);
  //         return;
  //       }

  //       const m = response.merchant;

  //       // ✅ Set merchant exactly matching your UI structure
  //       setMerchant({
  //         id: m.id,
  //         name: m.name,
  //         category: m.category,
  //         description: m.description,
  //         banner_url: m.banner_url,
  //         logo_url: m.logo_url,
  //         address: m.address,
  //         phone: m.phone,
  //         email: m.email,
  //         website: m.website,
  //         rating: m.rating || 0,
  //         total_reviews: m.total_reviews || 0,
  //         distance_km: 0,
  //         open_hours: m.business_time || "Not Available",
  //         is_open: m.active_program || false,
  //         total_members: m.total_points || 0,
  //         total_programs: m.active_programs_count || 0,
  //       });

  //       // 🔥 Map Loyalty Programs to your existing structure
  //       const mappedPrograms = (response.active_loyalty_programs || []).map(program => {
  //         const stampGroup = (response.active_stamp_cards || [])
  //           .find(s => s.program_id === program.id);

  //         return {
  //           id: program.id,
  //           name: program.title,
  //           description: program.description,
  //           total_stampcards: stampGroup?.cards?.length || 0,
  //           stampcards: (stampGroup?.cards || []).map(card => ({
  //             id: card.stamp_id,
  //             title: card.card_title,
  //             required_stamps: card.required_stamps,
  //             collected_stamps: card.stamps_collected,
  //             reward_title: card.reward_title,
  //             reward_description: program.description,
  //             image_url: card.image_url || m.banner_url, // ✅ FIXED
  //             expiry_date: card.valid_till,
  //             min_purchase_amount: card.min_purchase,
  //             total_members: 0,
  //             status: program.status,
  //           }))
  //         };
  //       });

  //       setPrograms(mappedPrograms);


  //       // 🔥 Map Active Stamp Cards → Your Active Stamp Cards Section
  //       const mappedUserPrograms = (response.active_stamp_cards || []).flatMap(group =>
  //         group.cards.map(card => ({
  //           id: card.stamp_id,
  //           program_name: group.program_title,
  //           card_title: card.card_title,
  //           reward_title: card.reward_title,
  //           reward_image: card.image_url || m.banner_url, // ✅ FIXED
  //           required_stamps: card.required_stamps,
  //           collected_stamps: card.stamps_collected,
  //           expiry_date: card.valid_till,
  //           last_stamp_date: card.last_stamp_date,
  //           total_visits: card.stamps_collected,
  //           points_earned: card.points_earned,
  //           status: card.reward_ready ? "completed" : "active"
  //         }))
  //       );

  //       setUserPrograms(mappedUserPrograms);

  //     } catch (err) {
  //       console.error("❌ Failed to load public profile:", err);
  //       setMerchant(null);
  //       setPrograms([]);
  //       setUserPrograms([]);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadMerchantDetails();
  // }, [merchantId]);


  useEffect(() => {
    const loadMerchantDetails = async () => {
      try {
        setLoading(true);

        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

        if (!currentUser?.id) {
          console.error("❌ No logged-in user found");
          return;
        }

        const response =
          await MerchantProgramsService.getBusinessPublicProfileWithUser(
            merchantId,
            currentUser.id
          );

        console.log("📄 Public Profile API Response:", response);

        if (!response) {
          setMerchant(null);
          return;
        }

        const m = response.merchant;

        // ✅ Set merchant exactly matching your UI structure
        setMerchant({
          id: m.id,
          name: m.name,
          category: m.category,
          description: m.description,
          banner_url: m.banner_url,
          logo_url: m.logo_url,
          address: m.address,
          phone: m.phone,
          email: m.email,
          website: m.website,
          rating: m.rating || 0,
          total_reviews: m.total_reviews || 0,
          distance_km: 0,
          open_hours: m.business_time || "Not Available",
          is_open: m.active_program || false,
          total_members: m.total_points || 0,
          total_programs: m.active_programs_count || 0,
        });

        // 🔥 Map Loyalty Programs to your existing structure
        const today = new Date().toISOString().split("T")[0];

        const mappedPrograms = (response.active_loyalty_programs || [])
          .filter(
            (program) =>
              program.status === "active" &&
              program.ends_at >= today
          )
          .map((program) => {
            const stampGroup = (response.active_stamp_cards || [])
              .find(s => s.program_id === program.id);

            return {
              id: program.id,
              name: program.title,
              description: program.description,
              joined: program.joined,   // ⭐ IMPORTANT
              total_stampcards: stampGroup?.cards?.length || 0,

              stampcards: (stampGroup?.cards || []).map(card => ({
                id: card.stamp_id,
                title: card.card_title,
                required_stamps: card.required_stamps,
                collected_stamps: card.stamps_collected,
                reward_title: card.reward_title,
                reward_description: program.description,
                reward_image: card.image_url || m.logo_url,
                expiry_date: card.valid_till,
                min_purchase_amount: card.min_purchase,
                total_members: 0,
                joined: card.joined,
                // NEW
                reward_ready: card.reward_ready,
                reward_redeemed: card.reward_redeemed,
                reward_status: card.reward_status,


              }))  // ❗ NO STAMP CARDS if not joined
            };
          });

        setPrograms(mappedPrograms);




        const mappedUserPrograms = (response.active_stamp_cards || []).flatMap(group => {
          // Find corresponding program
          const program = (response.active_loyalty_programs || []).find(
            p => p.id === group.program_id
          );

          // Skip if program not joined or expired
          if (
            !program ||
            !program.joined ||
            program.status !== "active" ||
            program.ends_at < today
          ) {
            return [];
          }

          return group.cards
            .filter(
              card =>
                card.joined === true &&
                card.valid_till >= today
            )
            .map(card => ({
              id: card.stamp_id,
              program_name: group.program_title,
              card_title: card.card_title,
              reward_title: card.reward_title,
              reward_image: card.image_url || m.logo_url,
              required_stamps: card.required_stamps,
              collected_stamps: card.stamps_collected,
              expiry_date: card.valid_till,
              last_stamp_date: card.last_stamp_date,
              total_visits: card.stamps_collected,
              points_earned: card.points_earned,

              reward_ready: card.reward_ready,
              reward_redeemed: card.reward_redeemed,
              reward_status: card.reward_status,
              status: card.reward_ready ? "completed" : "active",
            }));
        });

        setUserPrograms(mappedUserPrograms);

      } catch (err) {
        console.error("❌ Failed to load public profile:", err);
        setMerchant(null);
        setPrograms([]);
        setUserPrograms([]);
      } finally {
        setLoading(false);
      }
    };

    loadMerchantDetails();
  }, [merchantId]);


  useEffect(() => {
    if (locationState?.joinedProgram) {
      const newProgram = locationState.joinedProgram;

      setUserPrograms(prev => [
        ...prev,
        {
          id: Date.now(),
          program_name: newProgram.name,
          card_title: newProgram.stampcards[0].title,
          reward_title: newProgram.stampcards[0].reward_title,
          reward_image: newProgram.stampcards[0].reward_image,
          required_stamps: newProgram.stampcards[0].required_stamps,
          collected_stamps: 0,
          expiry_date: newProgram.stampcards[0].expiry_date,
          total_visits: 0,
          points_earned: 0,
          status: "active"
        }
      ]);
    }
  }, [locationState]);

  const handleJoinStampCard = async (stampId) => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

      if (!currentUser?.id) {
        alert("User not logged in");
        return;
      }

      await MerchantProgramsService.joinStampCard({
        user_id: currentUser.id,
        stamp_id: stampId,
      });

      console.log("✅ Stamp card joined");

      // update UI instantly
      setPrograms(prev =>
        prev.map(program => ({
          ...program,
          stampcards: program.stampcards.map(card =>
            card.id === stampId ? { ...card, joined: true } : card
          )
        }))
      );

    } catch (err) {
      console.error("❌ Failed to join stamp card:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading merchant details...
      </div>
    );
  }

  if (!merchant) {
    return <div className="p-10">Merchant not found</div>;
  }

  const joinedPrograms = programs.filter(
    (p) => p.joined === true
  );

  const availablePrograms = programs.filter(
    (p) => p.joined === false
  );

  {
    joinedPrograms.length === 0 && (
      <p className="text-gray-600">
        You haven't joined any loyalty programs yet.
      </p>
    )
  }
  return (
    <div className="min-h-screen bg-pink-50/30 px-6 md:px-24 py-20">


      {/* =========================
    BUSINESS HEADER
========================== */}
      <section className="mb-20">

        {/* Cover Image */}
        <div
          className="
relative
h-[420px]
rounded-[32px]
overflow-hidden
shadow-2xl
"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
          <img
            src={merchant.logo_url}
            alt="cover"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Logo + Name */}
          <div className="absolute bottom-12 left-6 flex items-center gap-6">
            <img
              src={merchant.logo_url}
              alt={merchant.name}
              className="
w-36
h-36
rounded-3xl
border-[5px]
border-white
shadow-2xl
bg-white
object-cover
"
            />

            <div className="text-white">
              <h1 className="text-4xl font-bold">
                {merchant.name}
              </h1>
              <p className="text-sm opacity-90">
                {merchant.category}
              </p>
            </div>
          </div>

          {/* Open / Closed Badge */}
          <div className="absolute top-6 right-6">
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${merchant.is_open
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
                }`}
            >
              {merchant.is_open ? "Open Now" : "Closed"}
            </span>
          </div>
        </div>

        {/* Merchant Details Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8 -mt-10 relative z-10">

          {/* Rating + Distance */}
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-5">
              <Star className="w-8 h-8 mr-3 text-yellow-500 " />
              {merchant.rating} ({merchant.total_reviews} reviews)
            </div>
            <div className="flex items-center bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-5 ">
              <Heart className="w-8 h-8 mr-3 text-[#EC3186] mr-1" />
              {likesCount} Likes
            </div>

            <div className="flex items-center bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-5">
              <MapPin className="w-8 h-8 mr-3 text-[#EC3186] mr-1" />
              {merchant.distance_km} km away
            </div>

            <div className="flex items-center bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-5 ">
              <Clock className="w-8 h-8 mr-3 text-[#EC3186] mr-1" />
              {merchant.open_hours}
            </div>
          </div>

          <div className="bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
rounded-2xl
border
border-purple-100
p-4 mb-4">
            {/* Description */}
            <p className="text-gray-700 mb-6">
              {merchant.description}
            </p>

            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 mb-8">
              <div>
                <p><strong>Address:</strong> {merchant.address}</p>
                <p><strong>Phone:</strong> {merchant.phone}</p>
                <p><strong>Email:</strong> {merchant.email}</p>
              </div>

              <div>
                {/* <p><strong>Website:</strong> {merchant.website}</p> */}
                <p><strong>Total Members:</strong> {merchant.total_members}</p>
                <p><strong>Active Programs:</strong> {merchant.total_programs}</p>
                <p><strong>Followers:</strong> {followersCount}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}

          <div className="flex flex-wrap items-center justify-between gap-4 mt-8">

            {/* Left Actions */}
            <div className="flex flex-wrap gap-4">

              {/* Follow */}
              <button
                onClick={handleFollowToggle}
                className={`
        flex items-center gap-2
        px-7 py-3.5
        rounded-2xl
        font-semibold
        shadow-lg
        transition-all
        duration-300
        hover:scale-105
        ${isFollowing
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                    : "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white"
                  }
      `}
              >
                <Users className="w-5 h-5" />
                {isFollowing ? "Following" : "Follow Merchant"}
              </button>

              {/* Like */}
              <button
                onClick={() => toggleFavorite(merchant.id)}
                className="
        flex
        items-center
        justify-center
        gap-2
        px-5
        py-3.5
        rounded-2xl
        bg-white/90
        backdrop-blur-xl
        border
        border-purple-100
        shadow-lg
        hover:shadow-xl
        hover:scale-105
        transition-all
      "
              >
                <Heart
                  className={`
          w-6 h-6
          transition-all
          ${isLiked
                      ? "fill-pink-500 text-pink-500 scale-110"
                      : "text-gray-500"
                    }
        `}
                />

                <span className="font-semibold text-[#1e1b4b]">
                  {likesCount}
                </span>
              </button>

            </div>

            {/* Feedback */}
            <button
              onClick={() => {
                setShowFeedbackModal(true);
                localStorage.removeItem(`feedback_dismissed_${merchantId}`);
              }}
              className="
      flex
      items-center
      gap-3
      px-7
      py-3.5
      rounded-2xl
      bg-gradient-to-r
      from-pink-500
      via-purple-700
      to-blue-600
      text-white
      font-semibold
      shadow-lg
      hover:shadow-2xl
      hover:scale-105
      transition-all
    "
            >
              <MessageCircle className="w-5 h-5" />
              Give Feedback
            </button>

          </div>
        </div>

      </section>

      {/* =========================
    ACTIVE PROGRAMS
========================== */}
      <section className="mb-24">

        <div className="flex items-center gap-4 mb-8">



          <div>
            <h2 className="text-4xl font-bold text-[#1e1b4b]">
              Active Loyalty Programs
            </h2>

            <p className="text-gray-500 text-lg">
              Join stamp programs and unlock exciting rewards.
            </p>
          </div>

        </div>

        {joinedPrograms.length === 0 ? (
          <p className="text-gray-600">
            No active programs available.
          </p>
        ) : (
          joinedPrograms.map((program) => (
            <div key={program.id} className="mb-16">

              {/* Program Header */}
              <div className="flex items-center justify-between mb-6">

                <div className="flex items-center gap-4">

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
      "
                  >
                    <Gift className="text-white" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold text-[#1e1b4b]">
                      {program.name}
                    </h3>

                    <p className="text-gray-500">
                      {program.total_stampcards} Stamp Cards
                    </p>
                  </div>

                </div>

              </div>

              {/* Stampcards Grid (ONE ROW STYLE) */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {program.stampcards?.map((card) => {
                  const progress =
                    (card.collected_stamps / card.required_stamps) * 100;

                  return (

                    <div
                      key={card.id}
                      className="
    mb-12
    bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[30px]
    shadow-2xl
  "
                    >
                      <div
                        className="
      bg-white/95
      backdrop-blur-xl
      rounded-[30px]

    "
                      >
                        {/* Reward Image */}
                        <img
                          src={card.reward_image || merchant.logo_url}
                          alt={card.reward_title}
                          className="w-full h-56 object-cover   rounded-t-[30px]"
                        />
                        <div className="p-6 flex flex-col flex-1">
                          <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-gray-800">
                              {card.title}
                            </h4>
                            <div
                              className="
w-10
h-10
rounded-xl
bg-gradient-to-br
from-pink-500
to-purple-700
flex
items-center
justify-center
"
                            >
                              <Gift className="text-white w-5 h-5" />
                            </div>
                          </div>

                          <p className="text-sm text-gray-600 mt-2">
                            {card.reward_description}
                          </p>

                          {/* Progress Bar */}
                          {/* <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] h-3 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>

                        <p className="text-xs mt-2 text-gray-600">
                          {card.collected_stamps} / {card.required_stamps} Stamps
                        </p>
                      </div> */}

                          {/* Extra Info */}
                          <div className="mt-4 text-xs text-gray-500 space-y-1">
                            <p>Minimum Purchase: ₹{card.min_purchase_amount}</p>
                            <p>Valid Till: {card.expiry_date}</p>
                            <p>Members Joined: {card.total_members}</p>
                          </div>

                          {!card.joined ? (
                            <button
                              onClick={() => handleJoinStampCard(card.id)}
                              className="mt-4 w-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white py-2 rounded-full font-semibold"
                            >
                              Join Stamp Card
                            </button>
                          ) : (
                            <>
                              {card.reward_redeemed && card.reward_status === "redeemed" ? (
                                <div className="flex items-center justify-center text-blue-600 text-sm font-semibold mt-5">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Reward Redeemed
                                </div>
                              ) : (
                                <>
                                  {/* Progress Bar */}
                                  <div className="mt-4">
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                      <div
                                        className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] h-3 rounded-full"
                                        style={{ width: `${progress}%` }}
                                      />
                                    </div>

                                    <p className="text-xs mt-2 text-gray-600">
                                      {card.collected_stamps} / {card.required_stamps} Stamps
                                    </p>
                                  </div>

                                  {card.reward_ready ||
                                    card.collected_stamps >= card.required_stamps ? (
                                    <div className="flex items-center text-green-600 text-sm font-semibold mt-3">
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Reward Ready to Redeem
                                    </div>
                                  ) : null}
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider Between Programs */}
              <div className="mt-12 border-t border-pink-100"></div>

            </div>

          ))
        )}
      </section>

      {/* =========================
    AVAILABLE PROGRAMS
========================== */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold text-[#1e1b4b] mb-8">
          Discover More Programs
        </h2>

        {availablePrograms.length === 0 ? (
          <p className="text-gray-600">
            No programs available or no newly created programs.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {availablePrograms.map((program) => (
              <div
                key={program.id}
                className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-xl shadow-md rounded-3xl p- border border-pink-100"
              >
                <div className="bg-white/95
backdrop-blur-xl
rounded-3xl
">

                  <img
                    src={merchant.logo_url}
                    className="w-full h-48 object-cover rounded-t-3xl"
                    alt={program.merchantName}
                  />
                  <div className=" px-6">
                    <h3 className="flex justify-between text-xl text-black font-bold py-2">
                      {program.merchantName}
                      <span className="flex items-center gap-2 ml-1 font-semibold text-gray-700">
                        <Star className="w-5 h-5 fill-yellow-400" />
                        {merchant.rating}
                      </span>
                    </h3>

                    <h3 className="text-xl font-bold text-gray-800">
                      {program.name}
                    </h3>

                    <p className="text-sm text-gray-600 mt-2">
                      {program.description}
                    </p>

                    <p className="text-xs text-gray-500 mt-2">
                      Total Stamp Cards: {program.total_stampcards}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Category: {program.category}
                    </p>

                    <div className="text-sm text-gray-500">
                      📍 {program.location} • {program.distanceKm} km
                    </div>

                    <button
                      onClick={() =>
                        navigate(`/user/program/${program.id}`, {
                          state: {
                            program: {
                              ...program,
                              merchantLogo: merchant.logo_url,
                              merchantName: merchant.name,
                              location: merchant.address,
                              merchantRating: merchant.rating,
                            }
                          }
                        })
                      }
                      className="mt-4 w-full  text-xl mb-6
      items-center
      gap-3
      px-7
      py-3.5
      rounded-2xl
      bg-gradient-to-r
      from-pink-500
      via-purple-700
      to-blue-600
      text-white
      font-semibold
      shadow-lg
      hover:shadow-2xl
      hover:scale-105
      transition-all"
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



      {/* =========================
          USER ENROLLED PROGRAMS
      ========================== */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold text-[#EC3186] mb-8">
          Your Active Stamp Cards
        </h2>

        {userPrograms.length === 0 ? (
          <p className="text-gray-600">
            You are not enrolled in any program yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userPrograms.map((userProgram) => {
              const progress =
                (userProgram.collected_stamps / userProgram.required_stamps) * 100;

              return (
                <div
                  key={userProgram.id}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition"
                >
                  {/* Reward Image */}
                  <img
                    src={userProgram.reward_image || merchant.logo_url || merchant.banner_url}
                    alt={userProgram.reward_title}
                    className="w-full h-72 object-cover"
                  />


                  <div className="p-6">
                    {/* Program Name */}
                    <h3 className="font-bold text-lg text-gray-800">
                      {userProgram.program_name}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      {userProgram.card_title}
                    </p>

                    {/* Progress Bar */}
                    {/* Progress */}
                    {!(userProgram.reward_redeemed &&
                      userProgram.reward_status === "redeemed") && (
                        <div className="mt-4">
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-gradient-to-r from-[#EC3186] to-[#FF6D48] h-3 rounded-full transition-all duration-500"
                              style={{ width: `${progress}%` }}
                            />
                          </div>

                          <p className="text-xs mt-2 text-gray-600">
                            {userProgram.collected_stamps} / {userProgram.required_stamps} Stamps
                            Collected
                          </p>
                        </div>
                      )}

                    {/* Stats */}
                    <div className="mt-4 text-sm text-gray-600 space-y-1">
                      <p>Points Earned: {userProgram.points_earned}</p>
                      <p>Total Visits: {userProgram.total_visits}</p>
                      <p>Last Stamp: {userProgram.last_stamp_date}</p>
                      <p>Valid Till: {userProgram.expiry_date}</p>
                    </div>

                    {/* Status */}

                    {userProgram.reward_redeemed &&
                      userProgram.reward_status === "redeemed" ? (

                      <div className="flex items-center mt-5 text-blue-600 font-semibold">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Reward Redeemed
                      </div>

                    ) : userProgram.reward_ready ||
                      userProgram.status === "completed" ? (

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center text-green-600 text-sm font-semibold">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Reward Ready!
                        </div>

                        <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:opacity-90">
                          Redeem
                        </button>
                      </div>

                    ) : (

                      <div className="mt-4 text-sm text-[#EC3186] font-semibold">
                        {userProgram.required_stamps - userProgram.collected_stamps} more stamps to
                        unlock reward
                      </div>

                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>


      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center text-black justify-center bg-black/50">

          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative">

            {/* Close */}
            <button
              onClick={handleCloseFeedback}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-5">
              <MessageCircle className="w-6 h-6 text-[#EC3186]" />
              <h2 className="text-xl font-bold text-[#EC3186]">
                Share Your Feedback
              </h2>
            </div>


            {/* ⭐ Rating */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold">
                  How would you rate this service?
                </label>


                {rating > 0 && (
                  <span className="text-sm font-semibold text-[#EC3186]">
                    {rating} / 5
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className={`w-7 h-7 cursor-pointer transition ${star <= (hoverRating || rating)
                      ? "fill-yellow-400 text-yellow-400 scale-110"
                      : "text-gray-300"
                      }`}
                  />
                ))}

              </div>

            </div>
            {rating > 0 && rating <= 3 && (
              <div className="flex flex-wrap gap-2">
                {["Poor service", "Slow service", "High price", "Bad quality"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setIssue(item)}
                    className={`px-3 py-1 rounded-full border ${issue === item
                      ? "bg-red-500 text-white"
                      : "text-gray-600"
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {/* Feedback */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Feedback *
              </label>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                rows={3}
                placeholder="Tell us about your experience..."
              />

              <p className="text-sm text-gray-500 mb-3">
                Your feedback helps us improve the experience
              </p>

            </div>
            {/* Suggestion */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">
                Suggestions (Optional)
              </label>
              <textarea
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                rows={2}
                placeholder="Any improvements you'd like?"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCloseFeedback}
                className="flex-1 border rounded-full py-2 font-medium"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitFeedback}
                disabled={submitting}
                className="flex-1 bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white rounded-full py-2 font-semibold"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MerchantDetail;
