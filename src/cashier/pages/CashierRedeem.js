import React, { useState, useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
  Camera,
  Gift,
  CheckCircle2,
  User,
  X,
  Sparkles,
  Printer,
  Share2,
  MessageSquare
} from "lucide-react";
import Confetti from "react-confetti";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import "./CashierScan.css";
import MilkTea from "../../assets/stampe/OIP.webp";
import cashierRewardService from "../../services/cashireService/cashierRewardService";

const dummyUserInit = {
  id: 1,
  name: "Amit Sharma",
  email: "amit.sharma@example.com",
  joinedProgram: "Coffee Lovers Club",
  currentPoints: 120,
  totalStamps: 8,
  memberSince: "Jan 2023",
  lastVisit: "Oct 20, 2025",
  favoriteDrink: "Cappuccino",
  tier: "Gold",
  streak: 3,
  nextTierPoints: 80,
  availableRewards: [
    { id: 1, name: "Free Iced Latte", cost: 50, value: "₱120", image: MilkTea },
    { id: 2, name: "Buy 1 Get 1 Milk Tea", cost: 80, value: "₱180", image: MilkTea },
    { id: 3, name: "Free Cookie", cost: 30, value: "₱50", image: MilkTea }
  ],
  redemptionHistory: [
    { id: 1, reward: "Free Cookie", points: 30, date: "Oct 20, 2025" },
    { id: 2, reward: "Iced Latte", points: 50, date: "Oct 18, 2025" }
  ]
};

const CashierRedeem = () => {

  const [manualCode, setManualCode] = useState("");
  const [scanned, setScanned] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [success, setSuccess] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const [user, setUser] = useState(null);
  const [availableRewards, setAvailableRewards] = useState([]);
  const [redemptionHistory, setRedemptionHistory] = useState([]);

  const scannerRef = useRef(null);

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
      } catch { }
    }
  };

const extractUserIdFromQR = (qrText) => {
  try {
    if (qrText.startsWith("{")) {
      const parsed = JSON.parse(qrText);
      return parsed.id;   // user id
    }
    return qrText; // if QR contains only ID
  } catch (err) {
    console.error("Invalid QR format", err);
    return null;
  }
};

  useEffect(() => {
    if (isScanning && !scanned) {

      const html5QrCode = new Html5Qrcode("qr-reader");

      html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },

        (decodedText) => {

          console.log("QR scanned:", decodedText);

          stopScanner();

          const cashier = JSON.parse(localStorage.getItem("currentUser"));

          const userId = extractUserIdFromQR(decodedText);

          if (!userId) {
            setError("Invalid QR code");
            return;
          }

          const payload = {
            user_id: cashier.id,
            business_id: cashier.business_id,
            qr_data: userId
          };

          console.log("📡 Collect Stamp Payload:", payload);

          cashierRewardService.collectStamp(payload)
            .then(() => {

              setScanned(true);

              // Demo user load (replace later with API profile)
              setUser(dummyUserInit);
              setAvailableRewards(dummyUserInit.availableRewards);
              setRedemptionHistory(dummyUserInit.redemptionHistory);

            })
            .catch((err) => {

              console.error("Stamp collect failed", err);
              setError("Failed to collect stamp");

            });

        }
      );

      scannerRef.current = html5QrCode;
    }

    return () => stopScanner();

  }, [isScanning, scanned]);


  const handleValidate = async () => {

    if (!manualCode.trim()) {
      setError("Please enter a code");
      return;
    }

    try {

      const cashier = JSON.parse(localStorage.getItem("currentUser"));

      const payload = {
        user_id: cashier.id,
        business_id: cashier.business_id,
        qr_data: manualCode
      };

      console.log("📡 Manual Collect Stamp:", payload);

      await cashierRewardService.collectStamp(payload);

      setError("");
      setScanned(true);

      setUser(dummyUserInit);
      setAvailableRewards(dummyUserInit.availableRewards);
      setRedemptionHistory(dummyUserInit.redemptionHistory);

    } catch (err) {

      console.error("Manual stamp failed", err);
      setError("Failed to validate code");

    }
  };

  const handleRedeemReward = async () => {

    if (!selectedReward) return;

    try {

      const cashier = JSON.parse(localStorage.getItem("currentUser"));

      const payload = {
        user_id: cashier.id,        // cashier id
        customer_id: user.id,       // customer id
        stamp_id: selectedReward.id // reward id
      };

      console.log("🎁 Redeem Payload:", payload);

      await cashierRewardService.redeemStamp(payload);

      setShowConfirm(false);
      setSuccess(true);

      setTimeout(() => setShowReceipt(true), 800);

    } catch (err) {

      console.error("Redeem failed", err);
      setError("Reward redemption failed");

    }

  };



  const handleRescan = () => {
    setScanned(false);
    setIsScanning(false);
    setSelectedReward(null);
    setSuccess(false);
    setError("");
    setShowReceipt(false);
    setUser(null);
  };

  const handlePrintReceipt = () => window.print();

  const handleShareWhatsApp = () => {

    const message = `🎉 Reward Redeemed!

Customer: ${user.name}
Reward: ${selectedReward.name}
Points Used: ${selectedReward.cost}
Remaining Points: ${user.currentPoints}
Date: ${new Date().toLocaleDateString()}
`;

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };



  return (
    <div className="min-h-screen px-6 md:px-20 py-10 text-[#093A66]">

      {success && <Confetti recycle={false} numberOfPieces={250} />}

      <h1 className="text-5xl font-bold mb-6 text-center">
        Redeem Rewards
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* LEFT */}
        <div className="flex-1 space-y-6">

          {scanned && user ? (

            <>
              <div className="bg-white shadow-lg rounded-3xl p-8">

                <div className="flex items-center gap-4">

                  <div className="w-20 h-20 bg-[#EC3186]/10 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-[#EC3186]" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-[#EC3186] font-semibold">{user.joinedProgram}</p>
                  </div>

                  <button onClick={handleRescan} className="ml-auto text-red-500">
                    <X className="w-6 h-6" />
                  </button>

                </div>
              </div>



              {/* Rewards */}

              <div className="bg-[#fff7c2]/60 p-6 rounded-2xl">

                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Gift className="text-[#EC3186]" /> Available Rewards
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  {availableRewards.map((reward) => (

                    <div
                      key={reward.id}
                      onClick={() => setSelectedReward(reward)}
                      className={`p-4 rounded-xl border-2 cursor-pointer
                      ${selectedReward?.id === reward.id
                          ? "border-[#EC3186] bg-[#EC3186]/10"
                          : "border-gray-300"}`}
                    >

                      <img
                        src={reward.image}
                        alt={reward.name}
                        className="w-12 h-12 rounded-full"
                      />

                      <p className="font-semibold">{reward.name}</p>

                      <p className="text-[#EC3186] font-bold">
                        {reward.cost} pts
                      </p>

                    </div>
                  ))}

                </div>

                <div className="mt-6">

                  <NeonGradientButton
                    label="Redeem Selected Reward"
                    onClick={() => setShowConfirm(true)}
                    disabled={!selectedReward}
                    className="w-full py-2"
                  />

                </div>

              </div>
            </>
          ) : (

            <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold">
                User Info will appear here after scanning
              </h2>
            </div>

          )}

        </div>



        {/* RIGHT SCANNER */}

        <div className="flex-1">

          <div className="bg-white shadow-lg rounded-3xl p-8 text-center">

            <h2 className="text-2xl font-bold mb-4">
              Scan User QR
            </h2>

            {!isScanning ? (

              <button
                onClick={() => setIsScanning(true)}
                className="flex flex-col items-center justify-center w-full h-72 bg-[#EC3186]/20 rounded-2xl border-4 border-[#EC3186]"
              >

                <Camera className="w-16 h-16" />

                <span className="font-semibold text-xl">
                  Start Scanning
                </span>

              </button>

            ) : (

              <div id="qr-reader" className="w-72 h-72 mx-auto"></div>

            )}


            {/* Manual Code */}

            <div className="mt-6">

              <input
                type="text"
                placeholder="Enter Code"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                className="w-full border p-3 rounded-md"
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
    </div>
  );
};

export default CashierRedeem;




// // src/cashier/pages/CashierScan.jsx
// import React, { useState, useEffect, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import {
//   Camera,
//   Star,
//   CheckCircle2,
//   User,
//   ArrowRight,
//   X,
//   Gift,
// } from "lucide-react";

// import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
// import cashierRewardService from "../../services/cashireService/cashierRewardService";
// import "./CashierScan.css";

// const CashierRedeem = () => {
//   /* -------------------- STATE -------------------- */
//   const [manualCode, setManualCode] = useState("");
//   const [scanned, setScanned] = useState(false);
//   const [scanResult, setScanResult] = useState(null);
//   const [pointsToAdd, setPointsToAdd] = useState(0);
//   const [success, setSuccess] = useState(false);
//   const [isScanning, setIsScanning] = useState(false);
//   const [error, setError] = useState("");
//   const [showConfirm, setShowConfirm] = useState(false);

//   const [userProfile, setUserProfile] = useState(null);
//   const [rewardHistory, setRewardHistory] = useState([]);
//   const hasScannedRef = useRef(false);


//   const scannerRef = useRef(null);
//   const hardStopScanner = async () => {
//     if (scannerRef.current) {
//       try {
//         await scannerRef.current.stop();
//         await scannerRef.current.clear();
//         scannerRef.current = null;
//       } catch (e) {
//         console.warn("Scanner already stopped");
//       }
//     }
//   };


//   // Static for now (can come from auth/context)
//   const businessId = 5;

//   /* -------------------- SCANNER CONTROL -------------------- */
//   // const stopScanner = async () => {
//   //   if (scannerRef.current) {
//   //     try {
//   //       const state = scannerRef.current.getState();
//   //       if (state === "SCANNING") {
//   //         await scannerRef.current.stop();
//   //       }
//   //     } catch (err) {
//   //       console.warn("⚠️ Scanner stop failed", err);
//   //     }
//   //   }
//   // };

//   /* -------------------- QR SCANNING -------------------- */
//   useEffect(() => {
//     if (isScanning && !scanned) {
//       const html5QrCode = new Html5Qrcode("qr-reader");

//       const facingMode = navigator.userAgent.match(/Mobi/)
//         ? { exact: "environment" }
//         : "user";

//       navigator.mediaDevices
//         .getUserMedia({ video: true })
//         .then(() => {
//           html5QrCode.start(
//             { facingMode },
//             { fps: 10, qrbox: { width: 320, height: 320 } },
//             (decodedText) => {
//               if (hasScannedRef.current) return; // ⛔ HARD LOCK

//               hasScannedRef.current = true;

//               console.log("📸 QR Scanned:", decodedText);

//               const userId = extractUserIdFromQR(decodedText);
//               if (!userId) {
//                 setError("Invalid QR code");
//                 return;
//               }

//               setScanned(true);
//               setIsScanning(false);
//               setError("");

//               hardStopScanner();       // ⛔ kill camera loop
//               fetchUserProfile(userId);
//             },
//             (err) => {
//               if (err?.name !== "NotFoundException") {
//                 console.warn("QR scan error:", err);
//               }
//             }

//           );
//         })
//         .catch(() => setError("Camera access denied or unsupported"));

//       scannerRef.current = html5QrCode;
//     }

//     // return () => stopScanner();
//   }, [isScanning, scanned]);

//   /* -------------------- MANUAL CODE -------------------- */
//   const handleValidate = () => {
//     if (!manualCode.trim()) {
//       setError("Please enter a valid code");
//       return;
//     }

//     const userId = extractUserIdFromQR(manualCode);

//     if (!userId) {
//       setError("Invalid code format");
//       return;
//     }

//     setScanResult(userId);
//     setScanned(true);
//     setError("");

//     fetchUserProfile(userId);
//   };


//   /* -------------------- FETCH USER PROFILE -------------------- */
//   const fetchUserProfile = async (user_id) => {
//     try {
//       console.log("🧪 Fetching user profile", { user_id });

//       const res = await cashierRewardService.scanUserProfile({ user_id });

//       console.log("✅ Raw scan profile response", res);

//       const normalizedUser = {
//         id: res.user.id,
//         name: res.user.name,
//         email: res.user.email,
//         tier: res.user.tier,
//         favorite_item: res.user.favorite_item,
//         last_visit: res.user.last_visit,
//         member_since: res.user.member_since,
//         streak_days: res.user.streak_days,
//         program_name: res.user.program_name,
//         points: res.points?.current_points ?? 0,
//         total_stamps: res.points?.total_stamps ?? 0,
//       };

//       setUserProfile(normalizedUser);

//       // setUserProfile(normalizedUser);

//       const historyRes =
//         await cashierRewardService.getUserRewardHistory({ user_id });

//       setRewardHistory(Array.isArray(historyRes) ? historyRes : []);

//     } catch (err) {
//       console.error("❌ Failed to fetch user profile", err);
//       setError("Invalid or expired QR code");
//       setScanned(false);
//       setUserProfile(null);
//     }
//   };


//   const extractUserIdFromQR = (qrText) => {
//     try {
//       // If QR contains JSON
//       if (qrText.startsWith("{")) {
//         const parsed = JSON.parse(qrText);
//         return parsed.id;
//       }

//       // If QR is already an ID
//       return qrText;
//     } catch (err) {
//       console.error("❌ Invalid QR payload", err);
//       return null;
//     }
//   };

//   /* -------------------- ADD POINTS -------------------- */
//   const handleAddPoints = async () => {
//     try {
//       setShowConfirm(false);

//       const cashier = JSON.parse(localStorage.getItem("currentUser"));
//       if (!cashier?.id) throw new Error("Cashier not logged in");

//       console.log("➕ Adding reward points", {
//         user_id: userProfile.id,
//         business_id: businessId,
//         points: pointsToAdd,
//       });

//       await cashierRewardService.addRewardPoints({
//         user_id: userProfile.id,
//         business_id: businessId,
//         points: pointsToAdd,
//       });

//       await fetchUserProfile(userProfile.id);

//       setSuccess(true);
//       // new Audio("/success-chime.mp3").play();
//     } catch (err) {
//       console.error("❌ Add points failed", err);
//       setError("Failed to add reward points");
//     }
//   };

//   /* -------------------- RESET -------------------- */
//   const handleRescan = () => {
//     hasScannedRef.current = false;
//     setScanned(false);
//     setScanResult(null);
//     setIsScanning(false);
//     setPointsToAdd(0);
//     setSuccess(false);
//     setError("");
//     setUserProfile(null);
//     setRewardHistory([]);
//     hardStopScanner(); // ✅ correct
//   };


//   /* -------------------- UI -------------------- */
//   return (
//     <div className="min-h-screen px-6 md:px-20 py-10 text-[#093A66]">
//       <h1 className="text-5xl font-bold mb-6 text-center">Scan & Redeem</h1>
//       <p className="text-lg text-gray-600 text-center mb-10">
//         Scan the user QR or enter code manually to assign rewards.
//       </p>

//       <div className="flex flex-col lg:flex-row gap-10">
//         {/* LEFT */}
//         <div className="flex-1 space-y-6">
//           {scanned && userProfile ? (
//             <>
//               {/* USER INFO */}
//               <div className="bg-white shadow-lg rounded-3xl p-8">
//                 <div className="flex items-center gap-4">
//                   <div className="w-20 h-20 bg-[#EC3186]/10 rounded-full flex items-center justify-center">
//                     <User className="w-12 h-12 text-[#EC3186]" />
//                   </div>
//                   <div>
//                     <h2 className="text-2xl font-bold">{userProfile.name}</h2>
//                     <p className="text-gray-600">{userProfile.email}</p>
//                     <p className="text-[#EC3186] font-semibold">
//                       {userProfile.program_name}
//                     </p>
//                   </div>
//                   <button onClick={handleRescan} className="ml-auto text-red-500">
//                     <X />
//                   </button>
//                 </div>
//                 <div className="mt-4 text-gray-700 space-y-1 ">
//                   <p className="text-lg font-semibold text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full inline-block w-fit">
//                     🌟 Tier: {userProfile.tier}
//                   </p>

//                   <p>Member Since: <span className="font-semibold text-black">{userProfile.member_since}</span></p>
//                   <p>Last Visit: <span className="font-semibold">{userProfile.last_visit}</span></p>
//                   <p>Favorite Drink: <span className="font-semibold">{userProfile.favorite_item}</span></p>
//                   <p>User Streak: <span className="font-semibold">{userProfile.streak_days}</span></p>
//                 </div>
//               </div>

//               {/* POINTS */}
//               <div className="bg-[#fff2f9] p-6 rounded-2xl border-2 border-[#EC3186] grid grid-cols-3 text-center">
//                 <div>
//                   <span>Current Points</span>
//                   <h3 className="text-2xl font-bold text-[#EC3186]">
//                     {userProfile.points ?? 0}
//                   </h3>
//                 </div>
//                 <div>
//                   <span>Total Rewards</span>
//                   <h3 className="text-2xl font-bold text-[#EC3186]">
//                     {rewardHistory.length}
//                   </h3>
//                 </div>
//                 <div>
//                   <span>Status</span>
//                   <h3 className="text-xl font-bold text-green-600">Active</h3>
//                 </div>
//               </div>

//               {/* ADD POINTS */}
//               <div className="bg-[#fff7c2]/60 p-6 rounded-2xl">
//                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                   <Star /> Add Points
//                 </h3>

//                 <div className="flex gap-3 mb-4">
//                   {[1, 2, 3, 4, 5].map((n) => (
//                     <button
//                       key={n}
//                       onClick={() => setPointsToAdd(n * 10)}
//                       className={`w-14 h-14 rounded-full border-2 font-bold ${pointsToAdd === n * 10
//                         ? "bg-[#EC3186] text-white"
//                         : "border-[#EC3186] text-[#EC3186]"
//                         }`}
//                     >
//                       {n}
//                     </button>
//                   ))}
//                   <ArrowRight />
//                   <span className="font-bold">{pointsToAdd} pts</span>
//                 </div>

//                 <NeonGradientButton
//                   label="Confirm & Add Points"
//                   onClick={() => setShowConfirm(true)}
//                 />

//                 {success && (
//                   <div className="flex items-center gap-2 text-green-600 mt-2">
//                     <CheckCircle2 /> Points added successfully
//                   </div>
//                 )}
//               </div>

//               {/* HISTORY */}
//               {/* HISTORY */}
//               <div className="bg-white rounded-2xl p-6">
//                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
//                   <Gift /> Recent Activity
//                 </h3>

//                 {rewardHistory.length === 0 ? (
//                   <p className="text-gray-500">No activity yet</p>
//                 ) : (
//                   <ul className="space-y-2">
//                     {rewardHistory.map((r, i) => (
//                       <li
//                         key={i}
//                         className="flex justify-between text-sm text-gray-700"
//                       >
//                         <span>
//                           {new Date(r.date).toLocaleDateString()} –{" "}
//                           <span className="capitalize">
//                             {r.action.replace("_", " ")}
//                           </span>
//                         </span>
//                         <span className="font-semibold text-[#EC3186]">
//                           +{r.points} pts
//                         </span>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>

//             </>
//           ) : (
//             // Placeholder before scanning
//             <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
//               <h2 className="text-2xl font-bold mb-4">User Info will appear here after scanning</h2>
//               <p className="text-gray-500">Scan a user QR code or enter their code manually to view details.</p>
//             </div>
//           )}
//         </div>

//         {/* RIGHT */}
//         <div className="flex-1">
//           <div className="bg-white p-8 rounded-3xl text-center">
//             <h2 className="text-2xl font-bold mb-4">Scan User QR</h2>

//             {!isScanning ? (
//               <button
//                 onClick={() => setIsScanning(true)}
//                 className="w-full h-72 bg-[#EC3186]/20 rounded-2xl border-4 border-[#EC3186]"
//               >
//                 <Camera className="mx-auto mb-2" />
//                 Start Scanning
//               </button>
//             ) : (
//               <div className="relative w-72 h-72 mx-auto">
//                 <div id="qr-reader" className="absolute inset-0" />
//               </div>
//             )}

//             {error && <p className="text-red-600 mt-2">{error}</p>}

//             <div className="mt-6 text-left">
//               <p className="font-semibold mb-2">Manual Code</p>
//               <input
//                 value={manualCode}
//                 onChange={(e) => setManualCode(e.target.value)}
//                 className="w-full p-3 border rounded-md"
//               />
//               <button
//                 onClick={handleValidate}
//                 className="w-full mt-3 bg-[#EC3186] text-white py-2 rounded-md"
//               >
//                 Validate
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* CONFIRM MODAL */}
//       {showConfirm && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-2xl text-center">
//             <h2 className="text-xl font-bold mb-2">Confirm Points</h2>
//             <p>Add {pointsToAdd} points?</p>
//             <div className="flex justify-center gap-4 mt-4">
//               <button onClick={() => setShowConfirm(false)}>Cancel</button>
//               <button
//                 onClick={handleAddPoints}
//                 className="bg-[#EC3186] text-white px-4 py-2 rounded-md"
//               >
//                 Confirm
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CashierRedeem;
