import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Link, useNavigate } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import { ChevronsRight } from "lucide-react";
import * as htmlToImage from "html-to-image";

import {
  Camera,
  Star,
  CheckCircle2,
  User,
  ArrowRight,
  X,
  Gift,
  Calendar,
  Target,
  TrendingUp,
  Clock,
  AlertCircle
} from "lucide-react";

import cashierRewardService from "../services/cashireService/cashierRewardService";
import UserStampService from "../services/userService/userStampService";
import "../cashier/pages/CashierScan.css";

const MerchantDashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [referralToken, setReferralToken] = useState("");
  const [scannerError, setScannerError] = useState("");

  // 🧠 Load current merchant from localStorage
  useEffect(() => {
    const saved =
      localStorage.getItem("currentUser") || localStorage.getItem("perkyyy_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCurrentUser(parsed);
      } catch (err) {
        console.error("Failed to parse stored user:", err);
      }
    }
  }, []);

  // 🏷️ Generate referral token for merchant
  useEffect(() => {
    if (!currentUser?.email) return;
    let token = localStorage.getItem(`referralToken_${currentUser.email}`);
    if (!token) {
      token = Math.random().toString(36).substring(2, 12);
      localStorage.setItem(`referralToken_${currentUser.email}`, token);
    }
    setReferralToken(token);
  }, [currentUser]);

  // 🧹 Cleanup on unmount
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => { });
      }
    };
  }, []);

  /* -------------------- STATE -------------------- */
  const [manualCode, setManualCode] = useState("");
  const [scanned, setScanned] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [pointsToAdd, setPointsToAdd] = useState(0);
  const [success, setSuccess] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [joinedStamps, setJoinedStamps] = useState([]);
  const [showResultModal, setShowResultModal] = useState(false);
  const [stampResult, setStampResult] = useState(null);

  const [userProfile, setUserProfile] = useState(null);
  const [rewardHistory, setRewardHistory] = useState([]);
  const hasScannedRef = useRef(false);
  const [showStampModal, setShowStampModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [stampPoints, setStampPoints] = useState(1);
  const [loadingStamp, setLoadingStamp] = useState(false);
  const [redeemLoading, setRedeemLoading] = useState(false);
  const [redeemResult, setRedeemResult] = useState(null);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [showRedeemConfirm, setShowRedeemConfirm] = useState(false);
  const [redeemCard, setRedeemCard] = useState(null);
  const [stampConditions, setStampConditions] = useState([]);
  const [conditionsLoading, setConditionsLoading] = useState(false);


  const scannerRef = useRef(null);
  const hardStopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        await scannerRef.current.clear();
        scannerRef.current = null;
      } catch (e) {
        console.warn("Scanner already stopped");
      }
    }
  };


  // Static for now (can come from auth/context)
  const businessId = 5;

  /* -------------------- SCANNER CONTROL -------------------- */
  // const stopScanner = async () => {
  //   if (scannerRef.current) {
  //     try {
  //       const state = scannerRef.current.getState();
  //       if (state === "SCANNING") {
  //         await scannerRef.current.stop();
  //       }
  //     } catch (err) {
  //       console.warn("⚠️ Scanner stop failed", err);
  //     }
  //   }
  // };

  /* -------------------- QR SCANNING -------------------- */
  useEffect(() => {
    if (isScanning && !scanned) {

      const cameraConfig = {
        facingMode: "environment",
      };

const html5QrCode = new Html5Qrcode("qr-reader");

html5QrCode.start(
  { facingMode: "environment" },
  {
    fps: 10,
    qrbox: 250,
  },
  (decodedText) => {
    if (hasScannedRef.current) return;

    hasScannedRef.current = true;

    console.log("QR Scanned:", decodedText);

    const userId = extractUserIdFromQR(decodedText);

    if (!userId) {
      setError("Invalid QR code");
      return;
    }

    setScanned(true);
    setIsScanning(false);
    setError("");

    hardStopScanner();
    fetchUserProfile(userId);
  },
  (errorMessage) => {
    // Ignore "not found" while scanning
    if (!String(errorMessage).includes("NotFound")) {
      console.log("Scanner:", errorMessage);
    }
  }
);
    }

    // return () => stopScanner();
  }, [isScanning, scanned]);

  /* -------------------- MANUAL CODE -------------------- */
  const handleValidate = () => {
    if (!manualCode.trim()) {
      setError("Please enter a valid code");
      return;
    }

    const userId = extractUserIdFromQR(manualCode);

    if (!userId) {
      setError("Invalid code format");
      return;
    }

    setScanResult(userId);
    setScanned(true);
    setError("");

    fetchUserProfile(userId);
  };


  /* -------------------- FETCH USER PROFILE -------------------- */
  const fetchUserProfile = async (user_id) => {
    try {
      console.log("🧪 Fetching user profile", { user_id });

      // 🔥 Run all APIs in parallel
      const [profileRes, historyRes, stampsRes] = await Promise.all([
        cashierRewardService.scanUserProfile({ user_id }),
        cashierRewardService.getUserRewardHistory({ user_id }),
        UserStampService.getJoinedStamps(user_id, "all"), // 👈 your API
      ]);

      console.log("✅ Profile:", profileRes);
      console.log("🎁 Joined Stamps:", stampsRes);

      // ✅ Normalize profile
      const normalizedUser = {
        id: profileRes.user.id,
        name: profileRes.user.name,
        email: profileRes.user.email,
        tier: profileRes.user.tier,
        favorite_item: profileRes.user.favorite_item,
        last_visit: profileRes.user.last_visit,
        member_since: profileRes.user.member_since,
        streak_days: profileRes.user.streak_days,
        program_name: profileRes.user.program_name,
        points: profileRes.points?.current_points ?? 0,
        total_stamps: profileRes.points?.total_stamps ?? 0,
      };

      setUserProfile(normalizedUser);

      // ✅ Reward history
      setRewardHistory(Array.isArray(historyRes) ? historyRes : []);

      // ✅ Joined stamps
      const rawCards = stampsRes?.joined_stamps || [];

      // ✅ get cashier business id
      const cashier = JSON.parse(localStorage.getItem("currentUser"));
      const cashierBusinessId = cashier?.business_id;

      // ✅ filter cards
      const filteredCards = rawCards
        .filter((card) => card.merchant?.business_id === cashierBusinessId)
        .map((card) => ({
          ...card,
          reward_redeemed: card.reward_redeemed ?? false, // ✅ force boolean
        }));
      console.log("Cashier Business ID:", cashierBusinessId);
      console.log("Card Business IDs:", rawCards.map(c => c.merchant?.business_id));
      console.log("🎯 Filtered Stamps:", filteredCards);

      setJoinedStamps(filteredCards);
      console.log("🎁 Joined Stamps:", stampsRes);

    } catch (err) {
      console.error("❌ Failed to fetch user profile", err);
      setError("Invalid or expired QR code");
      setScanned(false);
      setUserProfile(null);
      setJoinedStamps([]);
    }
  };

  const extractUserIdFromQR = (qrText) => {
    try {
      // If QR contains JSON
      if (qrText.startsWith("{")) {
        const parsed = JSON.parse(qrText);
        return parsed.id;
      }

      // If QR is already an ID
      return qrText;
    } catch (err) {
      console.error("❌ Invalid QR payload", err);
      return null;
    }
  };

  const sortedStamps = [...joinedStamps].sort((a, b) => {
    const now = new Date();

    const isExpiredA = new Date(a.valid_till) < now;
    const isExpiredB = new Date(b.valid_till) < now;

    const isRedeemedA = a.reward_redeemed;
    const isRedeemedB = b.reward_redeemed;

    const isActiveA = !isExpiredA && !isRedeemedA;
    const isActiveB = !isExpiredB && !isRedeemedB;

    // ✅ Active cards first
    if (isActiveA && !isActiveB) return -1;
    if (!isActiveA && isActiveB) return 1;

    // ✅ Then non-redeemed before redeemed
    if (!isRedeemedA && isRedeemedB) return -1;
    if (isRedeemedA && !isRedeemedB) return 1;

    // ✅ Then non-expired before expired
    if (!isExpiredA && isExpiredB) return -1;
    if (isExpiredA && !isExpiredB) return 1;

    return 0;
  });
  const handleCollectStamp = async () => {
    if (selectedCard?.reward_redeemed) {
      alert("❌ Cannot add stamps. Reward already redeemed.");
      return;
    }
    try {
      setLoadingStamp(true);


      const merchant = JSON.parse(localStorage.getItem("currentUser"));

      const res = await cashierRewardService.collectStamp({
        user_id: userProfile.id,
        business_id: merchant.business_id,
        cashier_id: merchant.id,   // ✅ IMPORTANT FIX
        stamp_id: selectedCard.stamp_id,
        point: stampPoints,
      });

      console.log("✅ Stamp Collected:", res);

      // ✅ Update UI instantly
      setJoinedStamps((prev) =>
        prev.map((card) =>
          card.stamp_id === selectedCard.stamp_id
            ? {
              ...card,
              stamps_collected: res.collected_stamps,
              remaining_stamps: res.remaining,
              required_stamps: res.required_stamps,
            }
            : card
        )
      );

      // ✅ SAVE RESPONSE FOR MODAL
      setStampResult(res);
      setShowResultModal(true);

      setShowStampModal(false);
      setSelectedCard(null);
      setStampPoints(1);

    } catch (err) {
      console.error("❌ Collect stamp failed", err);
      setError("Failed to collect stamp");
    } finally {
      setLoadingStamp(false);
    }
  };


  const handleRedeemStamp = async () => {
    if (!redeemCard) return;

    if (redeemCard?.reward_redeemed) {
      alert("❌ Reward already redeemed");
      return;
    }

    try {
      setRedeemLoading(true);

      const merchant = JSON.parse(localStorage.getItem("currentUser"));

      const res = await cashierRewardService.redeemStamp({
        user_id: userProfile.id,
        business_id: merchant.business_id, // ✅ FIXED
        cashier_id: merchant.id,           // (backend expects actor_id)
        stamp_id: redeemCard.stamp_id,
      });

      console.log("🎁 Redeem Response:", res);

      setRedeemResult(res);
      setShowRedeemModal(true);

      await fetchUserProfile(userProfile.id);

    } catch (err) {
      console.error("❌ Redeem failed", err);

      const errorData = err?.response?.data;

      if (errorData) {
        setRedeemResult(errorData);
        setShowRedeemModal(true);
      } else {
        setError("Failed to redeem reward");
      }
    } finally {
      setRedeemLoading(false);
      setShowRedeemConfirm(false);
      setRedeemCard(null);
    }
  };

  /* -------------------- ADD POINTS -------------------- */
  // const handleAddPoints = async () => {
  //   try {
  //     setShowConfirm(false);

  //     const cashier = JSON.parse(localStorage.getItem("currentUser"));
  //     if (!cashier?.id) throw new Error("Cashier not logged in");

  //     console.log("➕ Adding reward points", {
  //       user_id: userProfile.id,
  //       business_id: businessId,
  //       points: pointsToAdd,
  //     });

  //     await cashierRewardService.addRewardPoints({
  //       user_id: userProfile.id,
  //       business_id: businessId,
  //       points: pointsToAdd,
  //     });

  //     await fetchUserProfile(userProfile.id);

  //     setSuccess(true);
  //     // new Audio("/success-chime.mp3").play();
  //   } catch (err) {
  //     console.error("❌ Add points failed", err);
  //     setError("Failed to add reward points");
  //   }
  // };

  /* -------------------- RESET -------------------- */
  const handleRescan = () => {
    hasScannedRef.current = false;

    setScanned(false);
    setScanResult(null);
    setIsScanning(false);

    setUserProfile(null);      // ✅ CLEAR USER
    setJoinedStamps([]);       // ✅ CLEAR CARDS
    setRewardHistory([]);      // ✅ CLEAR HISTORY

    setSelectedCard(null);     // ✅ FIX ERROR
    setStampResult(null);
    setRedeemResult(null);

    setShowStampModal(false);
    setShowResultModal(false);
    setShowRedeemModal(false);
    setShowRedeemConfirm(false);

    setError("");
    setPointsToAdd(0);
    setSuccess(false);

    hardStopScanner(); // stop camera
  };


  const fetchStampConditions = async (stampId) => {
    try {

      setConditionsLoading(true);

      const res =
        await cashierRewardService.getStampConditions(
          stampId
        );

      console.log(
        "📋 Stamp Conditions:",
        res
      );

      setStampConditions(
        res?.conditions || []
      );

    } catch (error) {

      console.error(
        "❌ Failed loading conditions:",
        error
      );

      setStampConditions([]);

    } finally {

      setConditionsLoading(false);
    }
  };

  // 🖨 PRINT
  const handlePrint = () => {
    window.print();
  };

  // 📥 DOWNLOAD IMAGE
  const handleDownload = () => {
    const node = document.getElementById("redeem-receipt");

    htmlToImage.toPng(node).then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "reward-receipt.png";
      link.href = dataUrl;
      link.click();
    });
  };

  // 📩 SEND EMAIL (backend required)
  const handleSendEmail = async () => {
    try {
      await cashierRewardService.sendRedeemEmail({
        user_id: redeemResult.user_id,
        reward_title: redeemResult.reward_title,
      });

      alert("Email sent successfully 📩");
    } catch (err) {
      console.error(err);
      alert("Failed to send email");
    }
  };

  const isRedeemed = !!(
    redeemResult?.reward_redeemed ||
    redeemResult?.error === "Reward already redeemed"
  );

  // 🕑 Show loading until user loads
  if (!currentUser) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#fcd600ff] text-[#EC3186] text-2xl font-bold">
        Loading merchant data...
      </div>
    );
  }

  return (
    <div className="min-h-screen  text-white font-sans pt-32 px-4 md:px-12 relative overflow-hidden">


      {/* Dashboard */}
      <div className="flex-1 overflow-y-auto flex justify-center relative z-10">
        <div className="w-full max-w-7xl space-y-6">
          {/* Greeting */}
          <div className="w-full max-w-3xl mx-auto space-y-6 ">
            <div className=" p-6 text-center bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 
                                    p-[1px] rounded-3xl shadow-2xl">
              <div className="bg-white/95 backdrop-blur-xl p-5 rounded-3xl h-full">
                <h2 className="text-3xl md:text-5xl font-bold text-[#FF6748]">
                  Hello, {currentUser.full_name?.split(" ")[0] || "Merchant"}!
                </h2>
                <p className="text-gray-400 text-xl my-2">
                  Manage your loyalty program with QR codes
                </p>
                <div className=" 
                          px-4
                          py-2
                          rounded-full
                          bg-gradient-to-r
                          from-pink-100
                          via-purple-100
                          to-blue-100
                          text-[#EC3186]
                          text-sm
                          font-semibold
                          shadow rounded-lg p-6 text-center">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    Merchant Information
                  </h3>
                  <p className="text-gray-700 text-lg">
                    <strong>Email:</strong> {currentUser.email}
                  </p>
                  <p className="text-gray-700 text-lg">
                    <strong>Phone:</strong> {currentUser.phone_number}
                  </p>
                  {/* <p className="text-gray-700">
                                    <strong>Role:</strong> {currentUser.role}
                                  </p> */}
                </div>
              </div>
            </div>

            {/* Merchant Info */}


            {/* Merchant QR Code */}
            <div
              className="
                      bg-gradient-to-br
                      from-pink-500
                      via-purple-700
                      to-blue-600
                      p-[1px]
                      rounded-[32px]
                      shadow-2xl
                      hover:shadow-purple-300/40
                      transition-all
                      duration-300
                    "
            >
              <div
                className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                        p-8
                        overflow-hidden
                        text-center
                      "
              >
                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl"></div>

                {/* Badge */}
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 text-[#EC3186] font-semibold text-sm mb-6">
                  Merchant QR
                </div>

                {/* Heading */}
                {/* <h3 className="text-2xl font-bold text-[#1e1b4b] mb-8">
                        Your Merchant QR Code
                      </h3> */}

                {/* QR Container */}
                <div className="rounded-3xl bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 border border-purple-100 p-6 flex justify-center items-center shadow-inner">

                  {currentUser.qr_code_url ? (
                    <img
                      src={currentUser.qr_code_url}
                      alt="Merchant QR Code"
                      className="w-64 h-64 md:w-72 md:h-72 object-contain rounded-2xl bg-white shadow-lg"
                    />
                  ) : (
                    <p className="text-gray-500 text-lg">
                      QR Code not available
                    </p>
                  )}

                </div>

                {/* Description */}
                <p className="mt-6 text-gray-500 text-lg leading-7 max-w-md mx-auto">
                  Share this QR code with customers so they can quickly scan,
                  join stamp cards, and participate in your loyalty program.
                </p>
              </div>
            </div>
          </div>


          <div className="flex flex-row gap-4 items-center justify-center">
            {/* Apple Wallet Link */}
            {currentUser.apple_wallet_pass_url && (
              <div className="text-center mb-12">
                <a
                  href={currentUser.apple_wallet_pass_url}
                  className="inline-block bg-black text-white px-6 py-3 rounded-lg shadow-md hover:opacity-90 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Add to Apple Wallet
                </a>
              </div>
            )}
            <div className=" flex gap-4 flex-wrap pb-12">
              <NeonGradientButton
                type="button"
                label="Create Business"
                // disabled={loading}
                onClick={() => navigate("/create-business")}
                customColors={{
                  from: "#ff7cb7ff",
                  via: "#EC3186",
                  to: "#ff7cb7ff",
                  shadow: "#EC3186",
                }}
                icon={<ChevronsRight size={20} />}
                className="py-4 sm:py-3 px-3 text-xl w-full"
              />

            </div>
          </div>

          {/* QR Scanner */}

          <div className="min-h-screen px-6 md:px-12 pb-12 text-[#093A66]">
            <h1 className="text-xl font-bold mb-2 text-center">Scan & Reward</h1>
            <p className="text-lg text-gray-600 text-center mb-10">
              Scan the user QR or enter code manually to assign rewards.
            </p>

            <div className="flex flex-col lg:flex-row gap-4 items-stretch">
              {/* LEFT */}
              <div className="lg:w-[60%] flex flex-col justify-between h-full space-y-6">
                {scanned && userProfile ? (
                  <>
                    {/* USER INFO */}
                    <div className="
                                  bg-gradient-to-br
                                  from-pink-500
                                  via-purple-700
                                  to-blue-600
                                  p-[1px]
                                  rounded-3xl
                                  shadow-2xl
                                  ">
                      <div
                        className="
                                  bg-white/95
                                  backdrop-blur-xl
                                  rounded-3xl
                                  p-8
                                  "
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 bg-[#EC3186]/10 rounded-full flex items-center justify-center">
                            <User className="w-12 h-12 text-[#EC3186]" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold">{userProfile.name}</h2>
                            <p className="text-gray-600">{userProfile.email}</p>
                            <p className="text-[#EC3186] font-semibold">
                              {userProfile.program_name}
                            </p>
                          </div>
                          <button onClick={handleRescan} className="ml-auto text-red-500">
                            <X />
                          </button>
                        </div>

                        <div className="mt-4 text-gray-700 space-y-1 ">
                          <p className="text-lg font-semibold text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full inline-block w-fit">
                            🌟 Tier: {userProfile.tier}
                          </p>

                          <p>Member Since: <span className="font-semibold text-black">{userProfile.member_since}</span></p>
                          <p>Last Visit: <span className="font-semibold">{userProfile.last_visit}</span></p>
                          <p>Favorite item: <span className="font-semibold">{userProfile.favorite_item}</span></p>
                          <p>User Streak: <span className="font-semibold">{userProfile.streak_days}</span></p>
                        </div>
                      </div>
                    </div>
                    {/* POINTS */}
                    <div className="bg-gradient-to-r
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  border
                  border-purple-100
                  rounded-3xl  p-6 grid grid-cols-3 text-center">

                      <div>
                        <span>Current Points</span>
                        <h3 className="text-4xl font-bold text-[#1e1b4b]">
                          {userProfile.points ?? 0}
                        </h3>
                      </div>
                      <div>
                        <span>Total Rewards</span>
                        <h3 className="text-4xl font-bold text-[#1e1b4b]">
                          {rewardHistory.length}
                        </h3>
                      </div>
                      <div>
                        <span>Status</span>
                        <h3 className="text-xl font-bold text-green-600">Active</h3>
                      </div>
                    </div>




                  </>
                ) : (
                  // Placeholder before scanning
                  <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
                    <h2 className="text-2xl font-bold mb-4">User Info will appear here after scanning</h2>
                    <p className="text-gray-500">Scan a user QR code or enter their code manually to view details.</p>
                  </div>
                )}
              </div>

              {/* RIGHT */}
              <div className="lg:w-[40%] flex">
                <div className="bg-white p-8 rounded-3xl text-center w-full h-full flex flex-col justify-between">
                  <h2 className="text-2xl font-bold mb-4">Scan User QR</h2>

                  {!isScanning ? (
                    <button
                      onClick={() => setIsScanning(true)}
                      className="w-full h-72 bg-[#EC3186]/20 rounded-2xl border-4 border-[#EC3186]"
                    >
                      <Camera className="mx-auto mb-2" />
                      Start Scanning
                    </button>
                  ) : (
                    <div className="relative w-72 h-72 mx-auto">
                      <div id="qr-reader" className="absolute inset-0" />
                    </div>
                  )}

                  {error && <p className="text-red-600 mt-2">{error}</p>}

                  <div className="mt-6 text-left">
                    <p className="font-semibold mb-2">Manual Code</p>
                    <input
                      value={manualCode}
                      onChange={(e) => setManualCode(e.target.value)}
                      className="w-full p-3 border rounded-md"
                    />
                    <button
                      onClick={handleValidate}
                      className="w-full mt-3 bg-[#EC3186] text-white py-2 rounded-md"
                    >
                      Validate
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* STAMP CARDS */}
            {scanned && userProfile && (
              <div className="">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Gift /> Stamp Cards
                </h3>

                {joinedStamps.length === 0 ? (
                  <p className="text-gray-500">No stamp cards found</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sortedStamps.map((card) => {
                      const progress = card.required_stamps
                        ? Math.min(
                          100,
                          Math.round(
                            (card.stamps_collected / card.required_stamps) * 100
                          )
                        )
                        : 0;

                      const formattedDate = new Date(card.valid_till).toLocaleDateString();
                      const isExpired = new Date(card.valid_till) < new Date();

                      return (
                        <div
                          key={card.stamp_id}
                          className={`bg-white p-5 space-y-3 rounded-2xl text-black shadow-lg border 
                        ${isExpired ? "opacity-60 border-red-300" : ""}`}
                        >
                          {/* IMAGE */}
                          <img
                            src={
                              card.image_url ||
                              card.merchant?.logo_url ||
                              "https://via.placeholder.com/300"
                            }
                            alt={card.card_title}
                            className="w-full h-56 object-cover rounded-2xl"
                          />

                          {/* HEADER */}
                          <div className="flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-800">
                              {card.merchant?.name}
                            </h2>

                            <span className="text-xs font-semibold bg-gradient-to-br from-pink-500 to-purple-700 text-white px-2 py-1 rounded-full">
                              {card.program_title}
                            </span>
                          </div>

                          {/* CARD TITLE */}
                          <h3 className="font-bold text-lg">{card.card_title}</h3>

                          {/* STATS */}
                          <div className="flex justify-between text-sm">
                            <div className="flex items-center gap-1">
                              <Target className="w-4 h-4 text-[#EC3186]" />
                              <span>Required: {card.required_stamps}</span>
                            </div>

                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-[#EC3186]" />
                              <span>Collected: {card.stamps_collected}</span>
                            </div>
                          </div>

                          {/* REMAINING */}
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <TrendingUp className="w-4 h-4" />
                            <span>
                              Remaining: <b>{card.remaining_stamps}</b>
                            </span>
                          </div>

                          {/* PROGRESS */}
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Progress
                              </span>
                              <span>
                                {card.stamps_collected}/{card.required_stamps}
                              </span>
                            </div>

                            <div className="bg-gray-200 h-2 rounded">
                              <div
                                className="bg-[#EC3186] h-2 rounded transition-all duration-500"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>

                          {/* REWARD */}
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <Gift className="w-4 h-4 text-[#EC3186]" />
                            {card.reward_title}
                          </div>

                          {/* VALIDITY */}
                          <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-1 text-gray-500">
                              <Calendar className="w-4 h-4" />
                              {formattedDate}
                            </span>

                            {isExpired ? (
                              <span className="flex items-center gap-1 text-red-500 font-semibold">
                                <AlertCircle className="w-4 h-4" /> Expired
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-green-600 font-semibold">
                                <CheckCircle2 className="w-4 h-4" /> Active
                              </span>
                            )}
                          </div>



                          {/* ACTION */}

                          {/* ACTION */}

                          {isExpired ? (
                            <button
                              disabled
                              className="w-full bg-gray-300 text-gray-600 py-2 rounded-full cursor-not-allowed"
                            >
                              Expired
                            </button>

                          ) : card.reward_redeemed ? (
                            <button
                              disabled
                              className="w-full bg-gray-400 text-white py-2 rounded-full cursor-not-allowed"
                            >
                              ✅ Already Redeemed
                            </button>

                          ) : card.remaining_stamps === 0 ? (
                            <button
                              onClick={() => {
                                setRedeemCard(card);
                                setShowRedeemConfirm(true);
                              }}
                              disabled={redeemLoading}
                              className="w-full bg-green-500 text-white py-2 rounded-full font-semibold"
                            >
                              Redeem Reward
                            </button>

                          ) : (
                            <button
                              onClick={async () => {

                                setSelectedCard(card);

                                // ✅ call conditions API
                                await fetchStampConditions(
                                  card.stamp_id
                                );

                                setShowStampModal(true);
                              }}
                              className="w-full bg-gradient-to-r
                                                from-pink-500
                                                via-purple-700
                                                to-blue-600
                                                shadow-lg
                                                hover:scale-[1.02]
                                                transition-all text-white py-2 rounded-full font-semibold"
                            >
                              Add Stamps
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}


            {showStampModal && selectedCard && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pt-24">
                <div
                  className="
                  bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  p-[1px]
                  rounded-3xl
                  shadow-2xl
                  w-[450px]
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

                    {/* HEADER */}
                    <h2 className="text-xl font-bold text-center flex items-center justify-center gap-2">
                      <Gift className="w-5 h-5 text-[#EC3186]" />
                      Add Stamps
                    </h2>

                    {/* CARD PREVIEW */}
                    <div className="border rounded-2xl overflow-hidden shadow-sm">

                      {/* IMAGE */}
                      <img
                        src={
                          selectedCard.image_url ||
                          selectedCard.merchant?.logo_url ||
                          "https://via.placeholder.com/300"
                        }
                        alt={selectedCard.card_title}
                        className="w-full h-32 object-cover"
                      />

                      {/* INFO */}
                      <div className="p-3 space-y-1">
                        <p className="font-semibold text-gray-800">
                          {selectedCard.merchant?.name}
                        </p>

                        <p className="inline-block text-xs bg-[#EC3186]/10 text-[#EC3186] px-2 py-1 rounded-full mt-1">
                          {selectedCard.program_title}
                        </p>

                        {/* PROGRAM BADGE */}
                        <p className="font-semibold text-gray-800">
                          {selectedCard.card_title}
                        </p>
                      </div>
                    </div>
                    {/* CONDITIONS */}

                    <div className="bg-gradient-to-r
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  border
                  border-purple-100
                  rounded-2xl p-4 mt-2">

                      <h3 className="font-semibold text-[#EC3186] mb-2">
                        Stamp Conditions
                      </h3>

                      {conditionsLoading ? (

                        <p className="text-sm text-gray-500">
                          Loading conditions...
                        </p>

                      ) : stampConditions.length > 0 ? (

                        <ul className="space-y-2 text-sm text-gray-700">

                          {stampConditions.map((c, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />

                              <span>
                                {c.condition_text ||
                                  c.title ||
                                  c.description}
                              </span>
                            </li>
                          ))}
                        </ul>

                      ) : (

                        <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-xl">
                          No conditions configured for this stamp card.
                        </div>
                      )}
                    </div>
                    {/* POINT SELECT */}
                    <div>
                      <p className="font-semibold mb-2 flex items-center gap-2">
                        <Target className="w-4 h-4 text-[#EC3186]" />
                        Select Points
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {[1, 2, 3, 4, 5, 6].map((p) => (
                          <button
                            key={p}
                            onClick={() => setStampPoints(p)}
                            className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all
                                  ${stampPoints === p
                                ? "bg-[#EC3186] text-white scale-105 shadow"
                                : "border-gray-300 hover:border-[#EC3186]"
                              }`}
                          >
                            +{p}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* ACTION */}
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => setShowStampModal(false)}
                        className="w-1/2 py-2 rounded-full border border-gray-300 text-gray-600 font-semibold"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={handleCollectStamp}
                        disabled={loadingStamp}
                        className="w-1/2 bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  text-white

                  shadow-lg text-white py-2  text-white py-2 rounded-full font-semibold shadow-md"
                      >
                        {loadingStamp ? "Adding..." : "Confirm"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {showResultModal && stampResult && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  p-[1px]
                  rounded-3xl
                  shadow-2xl w-[420px] space-y-4 text-center">

                  <div
                    className="
                  bg-white/95
                  backdrop-blur-xl
                  rounded-3xl
                  p-6
                  "
                  >
                    {/* ICON */}
                    <div className="flex justify-center">
                      <CheckCircle2 className="w-12 h-12 text-green-500" />
                    </div>

                    {/* TITLE */}
                    <h2 className="text-xl font-bold text-green-600">
                      {stampResult.message}
                    </h2>

                    {/* DETAILS */}
                    <div className="text-sm text-gray-700 space-y-1">
                      <p><b>Cashier:</b> {stampResult.cashier_name}</p>
                      <p><b>Stamp Card:</b> {stampResult.card_title}</p>
                      <p><b>Stamps Added:</b> +{stampResult.added_points}</p>
                      <p><b>Collected Stamps:</b> {stampResult.collected_stamps}</p>
                      <p><b>Remaining Stamps:</b> {stampResult.remaining}</p>
                      <p><b>available Reward:</b> {stampResult.reward_title}</p>
                      <p><b>Reward Details:</b> {stampResult.reward_description}</p>
                    </div>

                    {/* REWARD UNLOCK */}
                    {stampResult.reward_unlocked && (
                      <div className="bg-green-100 text-green-700 p-2 rounded-lg font-semibold">
                        🎉 Reward Unlocked!
                      </div>
                    )}

                    {/* ACTION */}
                    <button
                      onClick={() => {
                        setShowResultModal(false);
                        handleRescan(); // 🔥 RESET FULL SCREEN
                      }}
                      className="w-full  bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  text-white

                  shadow-lg text-white py-2 text-white py-2 rounded-md"
                    >
                      OK
                    </button>

                  </div>
                </div>
              </div>
            )}


            {/* CONFIRM MODAL */}
            {showConfirm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                <div className="bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  p-[1px]
                  rounded-3xl
                  shadow-2xl">
                  <div className="bg-white/95
                  backdrop-blur-xl
                  rounded-3xl
                  p-6">
                    <h2 className="text-xl font-bold mb-2">Confirm Points</h2>
                    <p>Add {pointsToAdd} points?</p>
                    <div className="flex justify-center gap-4 mt-4">
                      <button onClick={() => setShowConfirm(false)}>Cancel</button>
                      <button
                        onClick={handleAddPoints}
                        className="bg-[#EC3186] text-white px-4 py-2 rounded-md"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showRedeemModal && redeemResult && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pt-20">
                <div className="from-pink-500
                  via-purple-700
                  to-blue-600
                  p-[1px]
                  rounded-3xl
                  shadow-2xl
                            w-[420px] space-y-4 text-center">
                  <div className="bg-white/95
                  backdrop-blur-xl
                  rounded-3xl
                  p-6">
                    {/* RECEIPT WRAPPER */}
                    <div id="redeem-receipt">

                      {/* ICON */}
                      <div className="flex justify-center">
                        {redeemResult?.reward_redeemed ? (
                          <CheckCircle2 className="w-12 h-12 text-green-500" />
                        ) : (
                          <AlertCircle className="w-12 h-12 text-red-500" />
                        )}
                      </div>

                      {/* TITLE */}
                      <h2
                        className={`text-xl font-bold ${isRedeemed ? "text-green-600" : "text-red-600"
                          }`}
                      >
                        {isRedeemed
                          ? "✅ Reward Already Redeemed"
                          : redeemResult.error || "Failed"}
                      </h2>

                      {/* DETAILS */}
                      <div className="text-sm text-gray-700 space-y-1 text-left mt-4">
                        <p><b>Cashier:</b> {redeemResult.cashier_name}</p>
                        <p><b>User ID:</b> {redeemResult.user_id}</p>
                        <p><b>Card:</b> {redeemResult.card_title}</p>
                        <p><b>Reward:</b> {redeemResult.reward_title}</p>
                        <p><b>Description:</b> {redeemResult.reward_description}</p>
                        <div className="text-sm text-gray-700 space-y-1">
                          <p><b>Collected:</b> {redeemResult.collected_stamps}</p>
                          <p><b>Required:</b> {redeemResult.required_stamps}</p>

                          {isRedeemed && (
                            <p className="text-green-600 font-semibold">
                              🎉 This reward has already been claimed
                            </p>
                          )}
                        </div>
                        <p><b>Date:</b> {new Date().toLocaleString()}</p>
                      </div>

                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-col gap-2 mt-4">

                      <button
                        onClick={handlePrint}
                        className="w-full bg-blue-500 text-white py-2 rounded-md"
                      >
                        🖨 Print Receipt
                      </button>

                      <button
                        onClick={handleDownload}
                        className="w-full bg-purple-500 text-white py-2 rounded-md"
                      >
                        📥 Download Image
                      </button>

                      <button
                        onClick={handleSendEmail}
                        className="w-full bg-green-500 text-white py-2 rounded-md"
                      >
                        📩 Send to Email
                      </button>

                      <button
                        onClick={() => setShowRedeemModal(false)}
                        className="w-full bg-[#EC3186] text-white py-2 rounded-md"
                      >
                        OK
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            )}


            {showRedeemConfirm && redeemCard && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-2xl w-[420px] space-y-5 shadow-xl text-center">

                  {/* ICON */}
                  <div className="flex justify-center">
                    <Gift className="w-10 h-10 text-[#EC3186]" />
                  </div>

                  {/* TITLE */}
                  <h2 className="text-xl font-bold text-gray-800">
                    Confirm Redemption
                  </h2>

                  {/* CARD INFO */}
                  <div className="text-sm text-gray-600">
                    <p><b>{redeemCard.card_title}</b></p>
                    <p>{redeemCard.merchant?.name}</p>
                  </div>

                  {/* DETAILS */}
                  <div className="bg-gray-100 p-3 rounded-lg text-sm">
                    <p>Collected: <b>{redeemCard.stamps_collected}</b></p>
                    <p>Required: <b>{redeemCard.required_stamps}</b></p>
                  </div>

                  {/* WARNING */}
                  <p className="text-sm text-red-500">
                    ⚠️ This action cannot be undone
                  </p>

                  {/* ACTIONS */}
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => {
                        setShowRedeemConfirm(false);
                        setRedeemCard(null);
                      }}
                      className="w-1/2 py-2 rounded-full border border-gray-300 text-gray-600 font-semibold"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={handleRedeemStamp}
                      disabled={redeemLoading}
                      className="w-1/2 bg-green-500 text-white py-2 rounded-full font-semibold"
                    >
                      {redeemLoading ? "Processing..." : "Confirm"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>


          {/* Links */}

        </div>
      </div>

      {/* Reward Modal */}
      {/* {rewardModal && (
              <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-lg p-6 w-80 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    User Scanned
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Email: <span className="font-medium">{rewardModal.userEmail}</span>
                  </p>
                  <p className="text-gray-700 mb-4">
                    Token: <span className="font-medium">{rewardModal.claimToken}</span>
                  </p>
                  <button
                    onClick={handleReward}
                    className="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition"
                  >
                    Add Reward Points
                  </button>
                </div>
              </div>
            )} */}
    </div>
  );
};

export default MerchantDashboard;
