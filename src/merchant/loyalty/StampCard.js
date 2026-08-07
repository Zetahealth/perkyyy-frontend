// // src/components/StampCards.js
// import React, { useState, useEffect } from "react";
// import {
//     Star,
//     Coffee,
//     Scissors,
//     Pizza,
//     IceCream,
//     Rocket,
//     Download,
//     Trash2,
//     Save,
//     Plus,
//     X,
//     Share2,
//     Gift,
//     CheckCircle2,
// } from "lucide-react";
// import Coffe from "../../assets/stampe/Coffee.png";
// import { useNavigate } from "react-router-dom";
// import merchantStampsService from "../../services/merchantStampsService";


// // Template Definitions
// const templates = [
//     {
//         name: "Classic Star",
//         icon: Star,
//         images: [
//             Coffe,
//             "/templates/star2.png",
//             "/templates/star3.png",
//             "/templates/star4.png",
//             "/templates/star5.png",
//         ],
//     },
//     {
//         name: "Coffee Mug",
//         icon: Coffee,
//         images: [
//             "/templates/coffee1.png",
//             "/templates/coffee2.png",
//             "/templates/coffee3.png",
//             "/templates/coffee4.png",
//             "/templates/coffee5.png",
//         ],
//     },
//     {
//         name: "Scissor Cut",
//         icon: Scissors,
//         images: [
//             "/templates/scissor1.png",
//             "/templates/scissor2.png",
//             "/templates/scissor3.png",
//             "/templates/scissor4.png",
//             "/templates/scissor5.png",
//         ],
//     },
//     {
//         name: "Pizza Slice",
//         icon: Pizza,
//         images: [
//             "/templates/pizza1.png",
//             "/templates/pizza2.png",
//             "/templates/pizza3.png",
//             "/templates/pizza4.png",
//             "/templates/pizza5.png",
//         ],
//     },
//     {
//         name: "Ice Cream",
//         icon: IceCream,
//         images: [
//             "/templates/icecream1.png",
//             "/templates/icecream2.png",
//             "/templates/icecream3.png",
//             "/templates/icecream4.png",
//             "/templates/icecream5.png",
//         ],
//     },
//     {
//         name: "Rocket",
//         icon: Rocket,
//         images: [
//             "/templates/rocket1.png",
//             "/templates/rocket2.png",
//             "/templates/rocket3.png",
//             "/templates/rocket4.png",
//             "/templates/rocket5.png",
//         ],
//     },
// ];

// const StampCards = () => {
//     const [stamps, setStamps] = useState([]);
//     const [membership, setMembership] = useState("");
//     const [programType, setProgramType] = useState("");
//     const [eventType, setEventType] = useState("");
//     const [voucher, setVoucher] = useState("");
//     const [points, setPoints] = useState("");
//     const [selectedTemplate, setSelectedTemplate] = useState(null);
//     const [selectedImage, setSelectedImage] = useState(null);
//     const [showModal, setShowModal] = useState(false);
//     const [stampCode, setStampCode] = useState("");
//     const [units, setUnits] = useState("");
//     const [shape, setShape] = useState("Rectangular");
//     const [eligibleUsers, setEligibleUsers] = useState([
//         { name: "Aarav", event: "Coffee Purchase", reward: null },
//         { name: "Maya", event: "Pizza Friday", reward: null },
//         { name: "Rohan", event: "Loyalty Week", reward: null },
//     ]);
//     const navigate = useNavigate();
//     const [showShareModal, setShowShareModal] = useState(false);
//     const [delivered, setDelivered] = useState(false);

//     useEffect(() => {
//         const savedStamps = localStorage.getItem("stampTemplates");
//         if (savedStamps) {
//             const parsed = JSON.parse(savedStamps);
//             // ✅ If stored array is empty, fallback to default demo data
//             if (parsed.length === 0) {
//                 setStamps([
//                     { code: "STAMP-A1B2", units: 50, points: 100 },
//                     { code: "CODE-X3Y4", units: 100 },
//                     { code: "TICKET-72BW", units: 25 },
//                 ]);
//             } else {
//                 setStamps(parsed);
//             }
//         } else {
//             // ✅ If no localStorage entry, set and store default demo data
//             const demoData = [
//                 { code: "STAMP-A1B2", units: 50, points: 100 },
//                 { code: "CODE-X3Y4", units: 100 },
//                 { code: "TICKET-72BW", units: 25 },
//             ];
//             setStamps(demoData);
//             localStorage.setItem("stampTemplates", JSON.stringify(demoData));
//         }
//     }, []);

//     // ✅ Add Stamp with template info
//     const addStamp = async () => {
//         if (
//             !stampCode ||
//             !units ||
//             !selectedImage ||
//             !selectedTemplate ||
//             !membership ||
//             !programType ||
//             !eventType ||
//             !points
//         ) {
//             alert("Please complete all fields and select a template image!");
//             return;
//         }

//         const payload = {
//             code: stampCode,
//             units: Number(units),
//             shape,
//             template_id: templates.findIndex(
//                 (t) => t.name === selectedTemplate.name
//             ) + 1,
//             membership_id: membership === "Gold" ? 2 : 1,
//             program_type: programType,
//             event_type: eventType,
//             voucher_code: voucher || null,
//             points: Number(points),
//         };

//         try {
//             // 🔥 API CALL
//             await merchantStampsService.createStamp(payload);

//             // ✅ LOCAL UI UPDATE (KEEP)
//             const newStamp = {
//                 ...payload,
//                 image: selectedImage,
//                 template: selectedTemplate.name,
//                 createdAt: new Date().toISOString(),
//             };

//             await merchantStampsService.createStamp(payload);
//             await fetchStamps();
//             await retryRequest(() =>
//                 merchantStampsService.createStamp(payload)
//             );



//             // RESET
//             setStampCode("");
//             setUnits("");
//             setPoints("");
//             setMembership("");
//             setProgramType("");
//             setEventType("");
//             setVoucher("");
//             setSelectedImage(null);
//             setSelectedTemplate(null);

//             alert("✅ Stamp created successfully!");
//         } catch (error) {
//             alert(error.message);
//         }
//     };


//     useEffect(() => {
//         fetchStamps();
//     }, []);

//     const fetchStamps = async () => {
//         try {
//             const res = await merchantStampsService.getStamps();

//             console.log("STAMPS API RESPONSE:", res);

//             // API can return array OR wrapped object
//             const data = Array.isArray(res) ? res : res?.stamps || [];

//             setStamps(data);
//         } catch (error) {
//             console.error(error);
//             setStamps([]);
//         }
//     };

//     const clearAll = () => {
//         setStamps([]);
//         localStorage.removeItem("stampTemplates");
//     };

//     const [rewards, setRewards] = useState([]);

//     const fetchRewards = async () => {
//         try {
//             const res = await merchantStampsService.getRewards();

//             const data = Array.isArray(res) ? res : res?.rewards || [];
//             setRewards(data);
//         } catch (err) {
//             console.error(err);
//             setRewards([]);
//         }
//     };

//     useEffect(() => {
//         fetchRewards();
//     }, []);

//     const deliverRewards = async () => {
//         try {
//             for (const user of eligibleUsers) {
//                 const payload = {
//                     user_name: user.name,
//                     activity: user.event,
//                     status: "Pending",
//                 };

//                 // 🔁 Retry-enabled API call
//                 await retryRequest(() =>
//                     merchantStampsService.createReward(payload)
//                 );
//             }

//             // ✅ Refresh live rewards from backend
//             await fetchRewards();

//             // ✅ UI feedback
//             setDelivered(true);

//         } catch (error) {
//             alert(error.message || "Failed to deliver rewards");
//         }
//     };


//     const retryRequest = async (fn, retries = 3) => {
//         try {
//             return await fn();
//         } catch (err) {
//             if (retries <= 1) throw err;
//             console.warn("Retrying request...");
//             return retryRequest(fn, retries - 1);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-32 px-12 relative overflow-hidden">

//             <main className="px-6 py-6 space-y-2 relative z-10">
//                 <h2 className="text-4xl font-semibold">Generate Stamps</h2>
//                 <p className="text-white/80 text-xl max-w-xl">
//                     Create unique stamps for your loyalty program and share them
//                     with users based on participation in events.
//                 </p>

//                 <div className="grid md:grid-cols-[45%_55%] gap-6 py-8">
//                     {/* LEFT SIDE */}
//                     <div className="flex flex-col gap-6">
//                         {/* Templates */}
//                         <div>
//                             <h3 className="text-2xl mb-2">Choose a Template</h3>
//                             <input
//                                 type="text"
//                                 placeholder="Search templates ..."
//                                 className="w-full rounded-lg px-4 py-3 text-gray-700 focus:outline-none border"
//                             />

//                             <div className="flex gap-2 mt-4 flex-wrap">
//                                 <button className="bg-white/20 px-6 py-1 rounded-full text-xl">All</button>
//                                 <button className="bg-white/20 px-6 py-1 rounded-full text-xl">Food</button>
//                                 <button className="bg-white/20 px-6 py-1 rounded-full text-xl">Objects</button>
//                                 <button className="bg-white/50 px-6 py-1 rounded-full text-xl">Shapes</button>
//                             </div>

//                             {/* Template Buttons */}
//                             <div className="grid grid-cols-3 gap-2 mt-6">
//                                 {templates.map((temp) => {
//                                     const Icon = temp.icon;
//                                     return (
//                                         <button
//                                             key={temp.name}
//                                             onClick={() => {
//                                                 setSelectedTemplate(temp);
//                                                 setShowModal(true);
//                                             }}
//                                             className="bg-white text-[#EC3186] text-xl flex flex-col items-center gap-2 rounded-xl py-12 hover:bg-gray-100 transition-all"
//                                         >
//                                             <Icon className="w-12 h-12" />
//                                             {temp.name}
//                                         </button>
//                                     );
//                                 })}
//                             </div>

//                             {/* Template Image Modal */}
//                             {showModal && selectedTemplate && (
//                                 <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 pt-20">
//                                     <div className="bg-white rounded-3xl p-6 max-w-3xl w-full relative text-[#EC3186]">
//                                         <button
//                                             onClick={() => setShowModal(false)}
//                                             className="absolute top-4 right-4 text-[#EC3186] hover:text-pink-700"
//                                         >
//                                             <X className="w-8 h-8" />
//                                         </button>

//                                         <h2 className="text-3xl font-bold mb-4 text-center">
//                                             {selectedTemplate.name} Designs
//                                         </h2>

//                                         <div className="grid grid-cols-3 gap-4">
//                                             {selectedTemplate.images.map((img, i) => (
//                                                 <div
//                                                     key={i}
//                                                     onClick={() => setSelectedImage(img)}
//                                                     className={`cursor-pointer rounded-xl overflow-hidden border-4 transition-all ${selectedImage === img
//                                                         ? "border-[#EC3186] scale-105"
//                                                         : "border-transparent hover:border-[#EC3186]/50"
//                                                         }`}
//                                                 >
//                                                     <img
//                                                         src={img}
//                                                         alt={`${selectedTemplate.name} ${i + 1}`}
//                                                         className="w-full h-40 object-cover"
//                                                     />
//                                                 </div>
//                                             ))}
//                                         </div>

//                                         <div className="flex justify-center mt-6">
//                                             <button
//                                                 onClick={() => {
//                                                     if (selectedImage) {
//                                                         setShowModal(false);
//                                                     } else {
//                                                         alert("Please select an image first!");
//                                                     }
//                                                 }}
//                                                 className="bg-[#EC3186] text-white px-6 py-3 rounded-xl text-xl font-bold hover:bg-pink-600"
//                                             >
//                                                 Confirm Selection
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>

//                         {/* Form Inputs */}
//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Stamp Code
//                             </label>
//                             <input
//                                 type="text"
//                                 value={stampCode}
//                                 onChange={(e) => setStampCode(e.target.value)}
//                                 placeholder="Enter stamp code"
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             />
//                         </div>

//                         {/* New Fields Added Below */}
//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Membership
//                             </label>
//                             <select
//                                 value={membership}
//                                 onChange={(e) => setMembership(e.target.value)}
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             >
//                                 <option value="">Select membership</option>
//                                 <option value="Silver">Silver</option>
//                                 <option value="Gold">Gold</option>
//                                 <option value="Platinum">Platinum</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Program Type
//                             </label>
//                             <select
//                                 value={programType}
//                                 onChange={(e) => setProgramType(e.target.value)}
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             >
//                                 <option value="">Select program</option>
//                                 <option value="Loyalty">Loyalty</option>
//                                 <option value="Referral">Referral</option>
//                                 <option value="Seasonal">Seasonal</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Event Type
//                             </label>
//                             <select
//                                 value={eventType}
//                                 onChange={(e) => setEventType(e.target.value)}
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             >
//                                 <option value="">Select event</option>
//                                 <option value="Festival">Festival</option>
//                                 <option value="Anniversary">Anniversary</option>
//                                 <option value="New Launch">New Launch</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Voucher
//                             </label>
//                             <input
//                                 type="text"
//                                 value={voucher}
//                                 onChange={(e) => setVoucher(e.target.value)}
//                                 placeholder="Enter voucher code (optional)"
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             />
//                         </div>

//                         {/* Existing Number of Units Field */}
//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Number of Units
//                             </label>
//                             <input
//                                 type="number"
//                                 value={units}
//                                 onChange={(e) => setUnits(e.target.value)}
//                                 placeholder="Enter number of units"
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             />
//                         </div>

//                         {/* New Points Field */}
//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Points
//                             </label>
//                             <input
//                                 type="number"
//                                 value={points}
//                                 onChange={(e) => setPoints(e.target.value)}
//                                 placeholder="Enter points"
//                                 className="mt-2 w-full border rounded-lg px-3 py-3 text-gray-700 bg-white"
//                             />
//                         </div>


//                         {/* Select Shape */}
//                         <div>
//                             <label className="block text-2xl font-bold">
//                                 Select Shape
//                             </label>
//                             <div className="flex gap-2 mt-2">
//                                 {["Rectangular", "Rectangular Curve", "Circle"].map(
//                                     (s) => (
//                                         <button
//                                             key={s}
//                                             onClick={() => setShape(s)}
//                                             className={`px-4 py-2 rounded-lg border ${shape === s
//                                                 ? "bg-white text-[#EC3186] font-bold"
//                                                 : "bg-transparent border-[#EC3186] text-xl text-[#EC3186]"
//                                                 }`}
//                                         >
//                                             {s}
//                                         </button>
//                                     )
//                                 )}
//                             </div>
//                         </div>


//                         {/* Generate Button */}
//                         <button
//                             onClick={addStamp}
//                             className="bg-white text-xl text-[#EC3186] py-3 rounded-lg font-bold mt-4"
//                         >
//                             Generate Stamps
//                         </button>

//                     </div>

//                     {/* RIGHT SIDE: Stamps List */}
//                     <div>
//                         {/* Header Buttons */}
//                         <div className="flex flex-wrap gap-4 mb-6">
//                             <button
//                                 onClick={clearAll}
//                                 className="flex items-center gap-2 text-[#EC3186] font-bold bg-white/90 px-4 py-2 rounded-lg text-2xl"
//                             >
//                                 <X className="w-8 h-8" /> Clear All
//                             </button>
//                             <button className="flex items-center gap-2 text-[#EC3186] font-bold bg-white/90 px-4 py-2 rounded-lg text-2xl">
//                                 <Download className="w-8 h-8" /> Download
//                             </button>
//                             <button className="flex items-center text-[#EC3186] font-bold gap-2 bg-white/90 px-4 py-2 rounded-lg text-2xl">
//                                 <Save className="w-8 h-8" /> Save Template
//                             </button>
//                             <button
//                                 onClick={() => setShowShareModal(true)}
//                                 className="flex items-center text-[#EC3186] font-bold gap-2 bg-white/90 px-4 py-2 rounded-lg text-2xl"
//                             >
//                                 <Share2 className="w-8 h-8" /> Share
//                             </button>
//                         </div>

//                         {/* Stamps Grid */}
//                         <div className="grid grid-cols-3 gap-6 px-6">
//                             {stamps.map((stamp, i) => (
//                                 <div
//                                     key={i}
//                                     className="bg-white text-[#EC3186] rounded-3xl p-4 flex flex-col items-center justify-center"
//                                 >
//                                     <p className="font-bold text-2xl border-b border-[#EC3186]">
//                                         {stamp.code}
//                                     </p>
//                                     <p className="text-2xl text-center py-4">
//                                         Units -
//                                         {stamp.units}
//                                     </p>
//                                     <p className="text-2xl text-center py-4">
//                                         Points -
//                                         {stamp.points}
//                                     </p>
//                                 </div>
//                             ))}
//                             {/* <button
//                                 onClick={addStamp}
//                                 className="border-2 border-dashed border-white rounded-xl flex flex-col items-center justify-center text-white text-3xl p-24"
//                             >
//                                 <Plus className="w-10 h-10" />
//                             </button> */}
//                         </div>
//                         {/* SHARE MODAL */}
//                         {showShareModal && (
//                             <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
//                                 <div className="bg-white rounded-3xl p-8 max-w-4xl w-full relative text-[#EC3186]">
//                                     <button
//                                         onClick={() => setShowShareModal(false)}
//                                         className="absolute top-4 right-4 text-[#EC3186]"
//                                     >
//                                         <X className="w-8 h-8" />
//                                     </button>

//                                     <h2 className="text-3xl font-bold text-center mb-6">
//                                         Select a Stamp to Publish
//                                     </h2>

//                                     {stamps.length === 0 ? (
//                                         <p className="text-center text-gray-500 text-lg">
//                                             No stamp templates available.
//                                         </p>
//                                     ) : (
//                                         <div className="grid grid-cols-3 gap-6 px-6">
//                                             {stamps.map((stamp, i) => (
//                                                 <div
//                                                     key={i}
//                                                     onClick={() => {
//                                                         setShowShareModal(false);
//                                                         navigate("/stamp-publish", { state: { stamp } });
//                                                     }}
//                                                     className="cursor-pointer bg-white text-[#EC3186] border border-[#EC3186] hover:border-4 border-[#EC3186] rounded-3xl p-4 flex flex-col items-center justify-center transition-all hover:scale-105"
//                                                 >
//                                                     {stamp.image && (
//                                                         <img
//                                                             src={stamp.image}
//                                                             alt="stamp"
//                                                             className="w-full h-40 object-cover rounded-lg mb-4"
//                                                         />
//                                                     )}
//                                                     <p className="font-bold text-2xl border-b border-[#EC3186]">
//                                                         {stamp.code}
//                                                     </p>
//                                                     <p className="text-xl text-center py-2">
//                                                         Units: {stamp.units}
//                                                     </p>
//                                                     <p className="text-xl text-center">
//                                                         Points: {stamp.points}
//                                                     </p>
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     )}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Automated Reward Delivery Simulation */}
//                         <div className="mt-12 bg-white/20 backdrop-blur-sm rounded-3xl p-6">
//                             <h3 className="text-3xl font-semibold mb-4 flex items-center gap-3">
//                                 <Gift className="w-8 h-8" /> Automated Reward Delivery
//                             </h3>
//                             <p className="text-white/80 text-lg mb-6">
//                                 Once created based on program rules, rewards are
//                                 automatically delivered to users based on their
//                                 participation in qualifying events. This ensures
//                                 personalized and timely fulfillment aligned with user
//                                 activity.
//                             </p>

//                             <div className="bg-white rounded-2xl p-4 text-[#EC3186] space-y-3">
//                                 {rewards.map((reward, i) => (
//                                     <div key={i} className="flex justify-between border-b pb-2">
//                                         <span className="font-bold">{reward.user_name}</span>
//                                         <span className="italic">{reward.activity}</span>
//                                         <span
//                                             className={`font-semibold ${reward.status === "Delivered"
//                                                 ? "text-green-600"
//                                                 : "text-yellow-600"
//                                                 }`}
//                                         >
//                                             {reward.status}
//                                         </span>
//                                     </div>
//                                 ))
//                                 }
//                             </div>

//                             <button
//                                 onClick={deliverRewards}
//                                 disabled={delivered}
//                                 className={`mt-6 px-6 py-3 rounded-lg text-xl font-bold ${delivered
//                                     ? "bg-green-500 text-white"
//                                     : "bg-white text-[#EC3186]"
//                                     }`}
//                             >
//                                 {delivered ? (
//                                     <span className="flex items-center gap-2">
//                                         <CheckCircle2 className="w-6 h-6" /> Rewards Delivered
//                                     </span>
//                                 ) : (
//                                     "Deliver Rewards"
//                                 )}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </main>
//         </div>
//     );
// };

// export default StampCards;


// src/components/StampCards.js
import React, { useState, useEffect } from "react";
import {
    Star,
    Coffee,
    Scissors,
    Pizza,
    IceCream,
    Rocket,
    Download,
    Save,
    Plus,
    X,
    Share2,
    Gift,
    CheckCircle2,
    Trash2,
    Share2Icon,
    DownloadIcon,
    Package, Layers, Hash, ToggleRight
} from "lucide-react";

import Coffe from "../../assets/stampe/Coffee.png";
import { useNavigate, useParams } from "react-router-dom";
import merchantStampsService from "../../services/merchantStampsService";

/* =======================
   TEMPLATE DEFINITIONS
======================= */

const templates = [
    {
        name: "Classic Star",
        icon: Star,
        images: [
            Coffe,
            "/templates/star2.png",
            "/templates/star3.png",
            "/templates/star4.png",
            "/templates/star5.png",
        ],
    },
    {
        name: "Coffee Mug",
        icon: Coffee,
        images: [
            "/templates/coffee1.png",
            "/templates/coffee2.png",
            "/templates/coffee3.png",
            "/templates/coffee4.png",
            "/templates/coffee5.png",
        ],
    },
    {
        name: "Scissor Cut",
        icon: Scissors,
        images: [
            "/templates/scissor1.png",
            "/templates/scissor2.png",
            "/templates/scissor3.png",
            "/templates/scissor4.png",
            "/templates/scissor5.png",
        ],
    },
    {
        name: "Pizza Slice",
        icon: Pizza,
        images: [
            "/templates/pizza1.png",
            "/templates/pizza2.png",
            "/templates/pizza3.png",
            "/templates/pizza4.png",
            "/templates/pizza5.png",
        ],
    },
    {
        name: "Ice Cream",
        icon: IceCream,
        images: [
            "/templates/icecream1.png",
            "/templates/icecream2.png",
            "/templates/icecream3.png",
            "/templates/icecream4.png",
            "/templates/icecream5.png",
        ],
    },
    {
        name: "Rocket",
        icon: Rocket,
        images: [
            "/templates/rocket1.png",
            "/templates/rocket2.png",
            "/templates/rocket3.png",
            "/templates/rocket4.png",
            "/templates/rocket5.png",
        ],
    },
];

/* =======================
   COMPONENT
======================= */

const StampCards = () => {

    const { programId } = useParams();
    const navigate = useNavigate();

    const [totalUnits, setTotalUnits] = useState("");

    const [cardTitle, setCardTitle] = useState("");
    const [requiredStamps, setRequiredStamps] = useState("");
    const [minPurchase, setMinPurchase] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [rewardTitle, setRewardTitle] = useState("");
    const [rewardDescription, setRewardDescription] = useState("");
    const [rewardValue, setRewardValue] = useState("");
    const [stamps, setStamps] = useState([]);
    // const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    // const [showModal, setShowModal] = useState(false);
    const [stampCode, setStampCode] = useState("");
    const [showConditionsModal, setShowConditionsModal] = useState(false);
    const [selectedStampId, setSelectedStampId] = useState(null);

    const [conditions, setConditions] = useState([
        {
            product_name: "",
            variant: "",
            min_quantity: 1,
            points: 1,
            active: true,
        },
    ]);

    const [showShareModal, setShowShareModal] = useState(false);
    const [delivered, setDelivered] = useState(false);
    const [rewards, setRewards] = useState([]);
    const today = new Date().toISOString().split("T")[0];
    // const [rewardType, setRewardType] = useState("free_item");
    // const [membership, setMembership] = useState("");
    // const [programType, setProgramType] = useState("");
    // const [eventType, setEventType] = useState("");
    // const [voucher, setVoucher] = useState("");
    // const [points, setPoints] = useState("");
    // const [units, setUnits] = useState("");
    // const [shape, setShape] = useState("Rectangular");
    /* =======================
       CREATE STAMP (LOCAL)
    ======================= */

    const addStamp = async () => {
        try {
            if (
                !stampCode ||
                !cardTitle ||
                !requiredStamps ||
                !minPurchase ||
                !totalUnits ||
                !expiryDate ||
                !rewardTitle ||
                !rewardValue ||
                !selectedImage
            ) {
                alert("Please complete all fields!");
                return;
            }

            const currentUser = JSON.parse(
                localStorage.getItem("currentUser")
            );

            if (!currentUser?.id) {
                alert("User not found");
                return;
            }

            const iconType = "custom_upload";

            const file = selectedImage;

            const formData = new FormData();

            formData.append("user_id", currentUser.id);
            formData.append("loyalty_program_id", programId);

            formData.append("stamp[stamp_code]", stampCode);
            formData.append("stamp[total_units]", totalUnits);
            formData.append("stamp[icon_type]", iconType);
            formData.append("stamp[card_title]", cardTitle);
            formData.append("stamp[required_stamps]", requiredStamps);
            formData.append("stamp[min_purchase]", minPurchase);
            formData.append("stamp[expires_at]", expiryDate);
            formData.append("stamp[reward_title]", rewardTitle);
            formData.append("stamp[reward_description]", rewardDescription);
            formData.append("stamp[reward_value]", rewardValue);

            // 🔥 THIS IS CRITICAL
            formData.append("stamp[image]", file);

            console.log("📤 Stamp FormData →", [...formData.entries()]);

            console.log("📤 Stamp Payload →", formData);

            const response = await merchantStampsService.createStamp(formData);

            console.log("📥 Stamp Created →", response);

            const newStamp = response?.data || response?.stamp;

            setStamps((prev) => [...prev, newStamp]);

            /* ===========================
               UPDATE UI WITH RESPONSE
            =========================== */

            /* ===========================
               RESET FORM
            =========================== */

            setStampCode("");
            setCardTitle("");
            setRequiredStamps("");
            setMinPurchase("");
            setTotalUnits("");
            setExpiryDate("");
            setRewardTitle("");
            setRewardDescription("");
            setRewardValue("");
            // setSelectedTemplate(null);
            setSelectedImage(null);

            alert("✅ Stamp Created Successfully!");

        } catch (error) {
            console.error("❌ Stamp Creation Failed:", error.message);
            alert("Failed to create stamp");
        }
    };



    /* =======================
       REWARD SIMULATION (LOCAL)
    ======================= */

    const deliverRewards = () => {
        const fakeRewards = stamps.map((stamp) => ({
            user_name: "Demo User",
            activity: stamp.code,
            status: "Delivered",
        }));

        setRewards(fakeRewards);
        setDelivered(true);
    };

    const isFormValid = () => {
        return conditions.every(
            (c) =>
                c.product_name?.trim() &&
                c.variant.trim() &&
                Number(c.min_quantity) > 0 &&
                Number(c.points) > 0
        );
    };
    const toggleActive = (index) => {
        const updated = [...conditions];
        updated[index].active = !updated[index].active;
        setConditions(updated);
    };

    const handleConditionChange = (index, field, value) => {
        const updated = [...conditions];
        updated[index][field] =
            field === "min_quantity" || field === "points"
                ? Number(value)
                : value;
        setConditions(updated);
    };
    const addCondition = () => {
        setConditions([
            ...conditions,
            {
                product_name: "",
                variant: "",
                min_quantity: 1,
                points: 1,
                active: true,
            },
        ]);
    };

    const removeCondition = (index) => {
        const updated = conditions.filter((_, i) => i !== index);
        setConditions(updated);
    };
    const handleSubmitConditions = async () => {
        try {
            const res = await merchantStampsService.addStampConditions(
                selectedStampId,
                conditions
            );

            console.log("📥 Conditions Response →", res);

            const updatedConditions =
                res?.stamp_conditions || res?.data?.stamp_conditions || [];

            // 🔥 attach conditions to correct stamp
            setStamps((prev) =>
                prev.map((stamp) =>
                    stamp.id === selectedStampId
                        ? { ...stamp, conditions: updatedConditions }
                        : stamp
                )
            );

            alert("✅ Stamp rules added successfully!");

            setShowConditionsModal(false);
            setConditions([
                {
                    product_name: "",
                    variant: "",
                    min_quantity: 1,
                    points: 1,
                    active: true,
                },
            ]);
            setSelectedStampId(null);

        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };
    /* =======================
       UI
    ======================= */

    return (
        <div className="min-h-screen text-white font-sans pt-32 px-12 relative overflow-hidden">

            <main className="px-6 py-6 space-y-2 relative z-10">

                <div className="flex items-center gap-4 mb-3">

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

                    <h2 className="text-5xl font-bold text-[#1e1b4b]">
                        Generate Stamps
                    </h2>

                </div>
                <p className="text-xl text-gray-600 mt-3">
                    Create unique stamps for your loyalty program.
                </p>

                <div className="grid md:grid-cols-[45%_55%] gap-6 py-8">

                    {/* LEFT SIDE */}
                    <div
                        className="
                                        bg-gradient-to-br
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        p-[1px]
                                        rounded-3xl
                                        shadow-2xl
                                        "
                    >
                        <div
                            className="
                                        bg-white/95
                                        backdrop-blur-xl
                                        rounded-3xl
                                        p-8
                                        "
                        >
                            <div className="flex flex-col gap-2">
                                <label className="text-2xl font-semibold text-gray-700 mt-6">
                                    Select Template
                                </label>
                                {/* Template Buttons */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Stamp Template Image
                                    </label>

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;

                                            setSelectedImage(file);
                                        }}
                                        className="text-black
                                        border-2
                                        border-dashed
                                        border-purple-200
                                        rounded-3xl
                                        p-6
                                        bg-gradient-to-r
                                        from-pink-50
                                        via-purple-50
                                        to-blue-50
                                        "
                                    />

                                    {selectedImage && (
                                        <img
                                            src={URL.createObjectURL(selectedImage)}
                                            alt="preview"
                                            className="text-black
                                        mt-4
                                        h-80
                                        w-full
                                        object-cover
                                        rounded-3xl
                                        shadow-xl
                                        "
                                        />
                                    )}
                                </div>

                                {/* Stamp Code */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Stamp Code
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="COFFEE-2025"
                                        value={stampCode}
                                        onChange={(e) => setStampCode(e.target.value)}
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>

                                {/* Card Title */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Card Title
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Premium Coffee Card"
                                        value={cardTitle}
                                        onChange={(e) => setCardTitle(e.target.value)}
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>

                                {/* Required Stamps */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Required Stamps
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="8"
                                        value={requiredStamps}
                                        onChange={(e) => setRequiredStamps(e.target.value)}
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>

                                {/* Minimum Purchase */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Minimum Purchase Amount (₹)
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="249"
                                        value={minPurchase}
                                        onChange={(e) => setMinPurchase(e.target.value)}
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>

                                {/* Total Units */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Total Units Allowed
                                    </label>
                                    <input
                                        type="number"
                                        placeholder="300"
                                        value={totalUnits}
                                        onChange={(e) => setTotalUnits(e.target.value)}
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>

                                {/* Expiry Date */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Expiry Date
                                    </label>
                                    <input
                                        type="date"
                                        value={expiryDate}
                                        onChange={(e) => setExpiryDate(e.target.value)}
                                        min={today}   // 🔥 blocks backdate
                                        className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                    />
                                </div>
                                <div
                                    className="
                                        bg-gradient-to-r
                                        from-pink-50
                                        via-purple-50
                                        to-blue-50
                                        border
                                        border-purple-100
                                        rounded-3xl
                                        p-6
                                        mt-4
                                        "
                                >
                                    {/* Reward Section */}
                                    <h3 className="text-2xl font-bold text-[#1e1b4b] mb-4">
                                        Reward Details
                                    </h3>

                                    {/* Reward Title */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold text-gray-700">
                                            Reward Title
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Free Premium Latte"
                                            value={rewardTitle}
                                            onChange={(e) => setRewardTitle(e.target.value)}
                                            className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                        />
                                    </div>

                                    {/* Reward Description */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold text-gray-700">
                                            Reward Description
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Describe the reward..."
                                            value={rewardDescription}
                                            onChange={(e) => setRewardDescription(e.target.value)}
                                            className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                        />
                                    </div>

                                    {/* Reward Value */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold text-gray-700">
                                            Reward Value
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Premium Latte"
                                            value={rewardValue}
                                            onChange={(e) => setRewardValue(e.target.value)}
                                            className="border rounded-lg px-3 py-3 text-gray-700 bg-white"
                                        />
                                    </div>
                                </div>
                                {/* Generate Button */}
                                <button
                                    onClick={addStamp}
                                    className="
                                        w-full
                                        py-4
                                        rounded-2xl
                                        font-semibold
                                        text-white
                                        bg-gradient-to-r
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        shadow-xl
                                        hover:scale-[1.02]
                                        transition-all
                                        duration-300
                                        "
                                >
                                    Generate Stamp
                                </button>

                            </div>
                        </div>
                    </div>
                    {/* TEMPLATE IMAGE MODAL */}
                    {/* {showModal && selectedTemplate && (
                                                                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                                                                    <div className="bg-white rounded-3xl p-6 max-w-3xl w-full relative text-[#EC3186]">

                                                                        <button
                                                                            onClick={() => setShowModal(false)}
                                                                            className="absolute top-4 right-4"
                                                                        >
                                                                            <X className="w-6 h-6" />
                                                                        </button>

                                                                        <h2 className="text-2xl font-bold mb-4 text-center">
                                                                            Select Template Design
                                                                        </h2>

                                                                        <div className="grid grid-cols-3 gap-4">
                                                                            {selectedTemplate.images.map((img, i) => (
                                                                                <div
                                                                                    key={i}
                                                                                    onClick={() => setSelectedImage(img)}
                                                                                    className={`cursor-pointer border-4 rounded-xl overflow-hidden ${selectedImage === img
                                                                                        ? "border-[#EC3186]"
                                                                                        : "border-transparent"
                                                                                        }`}
                                                                                >
                                                                                    <img
                                                                                        src={img}
                                                                                        alt="template"
                                                                                        className="w-full h-40 object-cover"
                                                                                    />
                                                                                </div>
                                                                            ))}
                                                                        </div>

                                                                        <div className="text-center mt-6">
                                                                            <button
                                                                                onClick={() => {
                                                                                    if (!selectedImage) {
                                                                                        alert("Please select a design!");
                                                                                        return;
                                                                                    }
                                                                                    setShowModal(false);
                                                                                }}
                                                                                className="bg-[#EC3186] text-white px-6 py-2 rounded-lg"
                                                                            >
                                                                                Confirm
                                                                            </button>
                                                                        </div>

                                                                    </div>
                                                                </div>
                                                            )} */}



                    {/* RIGHT SIDE */}
                    <div>

                        <div className="flex gap-4 mb-6">

                            {/* Clear All */}
                            {/* <button
                                                                        onClick={clearAll}
                                                                        className="bg-white text-[#EC3186] px-4 py-2 rounded-lg text-xl flex items-center gap-2"
                                                                    >
                                                                        <DownloadIcon className="w-5 h-5" />
                                                                        Download
                                                                    </button> */}

                            {/* Share */}
                            {/* <button
                                                                        onClick={() => setShowShareModal(true)}
                                                                        className="bg-white text-[#EC3186] px-4 py-2 rounded-lg text-xl flex items-center gap-2"
                                                                    >
                                                                        <Share2Icon className="w-5 h-5" />
                                                                        Share
                                                                    </button> */}

                        </div>

                        {/* Stamps Grid */}
                        <div className="grid grid-cols-2 gap-6">
                            {stamps.map((card) => (
                                <div
                                    key={card.id}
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
                                    <div
                                        className="
                                        bg-white/95
                                        backdrop-blur-xl
                                        rounded-3xl
                                        overflow-hidden
                                        "
                                    >
                                        {/* IMAGE */}
                                        {card.image_url && (
                                            <div className="relative">
                                                <img
                                                    src={card.image_url}
                                                    alt="template"
                                                    className="w-full h-40 object-cover"
                                                />

                                                {/* Badge */}
                                                <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-700 text-white text-xs px-3 py-1 rounded-full shadow">
                                                    Stamp Card
                                                </span>
                                            </div>
                                        )}

                                        <div className="p-5 text-[#001e5a]">

                                            {/* TITLE */}
                                            <h3 className="text-lg font-bold mb-2">
                                                {card.card_title}
                                            </h3>

                                            {/* DETAILS GRID */}
                                            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                                                <p><strong>Code:</strong> {card.stamp_code}</p>
                                                <p><strong>Stamps:</strong> {card.required_stamps}</p>
                                                <p><strong>Min ₹:</strong> {card.min_purchase}</p>
                                                <p><strong>Units:</strong> {card.total_units}</p>
                                            </div>

                                            {/* EXPIRY */}
                                            <p className="text-xs text-gray-400 mb-3">
                                                Expires: {card.expires_at}
                                            </p>

                                            {/* REWARD */}
                                            <div className="
                                        bg-gradient-to-r
                                        from-pink-50
                                        via-purple-50
                                        to-blue-50
                                        border
                                        border-purple-100
                                        rounded-2xl
                                        p-4
                                        ">
                                                <p className="font-semibold text-[#EC3186] text-sm">
                                                    🎁 {card.reward_title}
                                                </p>
                                                <p className="text-xs text-gray-600">
                                                    {card.reward_description}
                                                </p>
                                            </div>

                                            {/* CONDITIONS */}
                                            {card.conditions && card.conditions.length > 0 && (
                                                <div className="mt-3">
                                                    <h4 className="text-xs font-semibold text-gray-500 mb-2">
                                                        CONDITIONS
                                                    </h4>

                                                    <div className="space-y-2 max-h-32 overflow-y-auto scrollbar-hide">
                                                        {card.conditions.map((cond, i) => (
                                                            <div
                                                                key={i}
                                                                className="flex justify-between items-center bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 border border-purple-100 px-3 py-2 rounded-lg border text-xs"
                                                            >
                                                                <div>
                                                                    <p className="font-medium text-gray-800">
                                                                        {cond.product_name} ({cond.variant})
                                                                    </p>
                                                                    <p className="text-gray-500">
                                                                        Qty {cond.min_quantity} → {cond.points} pts
                                                                    </p>
                                                                </div>

                                                                <span
                                                                    className={`px-2 py-1 rounded-full text-[10px] font-semibold ${cond.active
                                                                        ? "bg-green-100 text-green-600"
                                                                        : "bg-gray-200 text-gray-400"
                                                                        }`}
                                                                >
                                                                    {cond.active ? "Active" : "Inactive"}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* BUTTON */}
                                            <button
                                                onClick={() => {
    setSelectedStampId(card.id);

    if (card.conditions && card.conditions.length > 0) {
        setConditions(
            card.conditions.map((cond) => ({
                id: cond.id,
                product_name: cond.product_name || "",
                variant: cond.variant || "",
                min_quantity: Number(cond.min_quantity) || 1,
                points: Number(cond.points) || 1,
                active: cond.active ?? true,
            }))
        );
    } else {
        setConditions([
            {
                product_name: "",
                variant: "",
                min_quantity: 1,
                points: 1,
                active: true,
            },
        ]);
    }

    setShowConditionsModal(true);
}}
                                                className="
                                        mt-4
                                        w-full
                                        bg-gradient-to-r
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        text-white
                                        py-3
                                        rounded-2xl
                                        font-semibold
                                        shadow-lg
                                        hover:scale-[1.02]
                                        transition-all
                                        "
                                            >
                                                {card.conditions?.length > 0
                                                    ? "Edit Conditions"
                                                    : "Add Conditions"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>


                        {/* Rewards Simulation */}
                        <div
                            className="
                                        mt-12
                                        bg-gradient-to-br
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        p-[1px]
                                        rounded-3xl
                                        shadow-2xl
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
                                {/* <h3 className="text-2xl mb-4 flex items-center gap-2">
                                                                            <Gift /> Reward Simulation
                                                                        </h3> */}
                                <div className="text-2xl mb-4 flex items-center gap-2">
                                    <div
                                        className="
                                        w-12
                                        h-12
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
                                        <Gift className="text-white w-6 h-6" />
                                    </div>

                                    <h2 className="text-2xl font-bold text-[#1e1b4b]">
                                        Reward Simulation
                                    </h2>
                                </div>
                                <button
                                    onClick={deliverRewards}
                                    disabled={delivered}
                                    className="bg-white text-[#EC3186] px-6 py-3 rounded-lg"
                                >
                                    {delivered ? "Rewards Delivered" : "Deliver Rewards"}
                                </button>

                                <div className="mt-4">
                                    {rewards.map((reward, i) => (
                                        <div key={i} className="flex justify-between text-white">
                                            <span>{reward.user_name}</span>
                                            <span>{reward.activity}</span>
                                            <span className="text-green-400">
                                                {reward.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {showConditionsModal && (
                    <div className="fixed inset-0 top-24 bg-black/70 flex items-center justify-center  z-100">
                        <div
                            className="
                                        bg-gradient-to-br
                                        from-pink-500
                                        via-purple-700
                                        to-blue-600
                                        p-[1px]
                                        rounded-3xl
                                        shadow-2xl
                                        w-[750px]
                                        h-[80vh]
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
                                        "
                            >


                                {/* HEADER (FIXED) */}
                                <div className="p-6 border-b flex justify-between items-center">
                                    <h2 className="text-2xl text-black font-bold">
    {conditions.length > 0 && conditions[0].product_name
        ? "Edit Stamp Rules"
        : "Add Stamp Rules"}
</h2>

                                    <button
                                        onClick={() => {
                                            setShowConditionsModal(false);
                                            setConditions([{
                                                product_name: "",
                                                variant: "",
                                                min_quantity: 1,
                                                points: 1,
                                                active: true,
                                            }]);
                                            setSelectedStampId(null);
                                        }}
                                        className="text-xl text-black"
                                    >
                                        ✕
                                    </button>
                                </div>
                                {/* 🔥 SCROLLABLE CONTENT ONLY */}
                                <div className="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide">
                                    {conditions.map((cond, index) => {
                                        const isInvalid =
                                            !cond.product_name ||
                                            !cond.variant ||
                                            cond.min_quantity <= 0 ||
                                            cond.points <= 0;

                                        return (
                                            <div
                                                key={index}
                                                className={`border p-4 rounded-xl mb-4 ${isInvalid ? "border-red-300 bg-red-50" : "bg-gray-50"
                                                    }`}
                                            >
                                                <div className="grid grid-cols-2 gap-4">

                                                    {/* Product */}
                                                    <div>
                                                        <label className="flex items-center gap-2 text-sm text-black font-semibold mb-1">
                                                            <Package className="w-4 h-4 text-[#EC3186]" />
                                                            Product Name *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={cond.product_name}
                                                            onChange={(e) =>
                                                                handleConditionChange(index, "product_name", e.target.value)
                                                            }
                                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                                        />
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Enter the product for which points will be awarded.
                                                        </p>
                                                    </div>

                                                    {/* Variant */}
                                                    <div>
                                                        <label className="flex items-center gap-2 text-sm text-black font-semibold mb-1">
                                                            <Layers className="w-4 h-4 text-[#EC3186]" />
                                                            Variant *
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={cond.variant}
                                                            onChange={(e) =>
                                                                handleConditionChange(index, "variant", e.target.value)
                                                            }
                                                             className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                                        />
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Specify product variation like size or type.
                                                        </p>
                                                    </div>

                                                    {/* Quantity */}
                                                    <div>
                                                        <label className="flex items-center gap-2 text-sm text-black font-semibold mb-1">
                                                            <Hash className="w-4 h-4 text-[#EC3186]" />
                                                            Minimum Quantity *
                                                        </label>
                                                        <input
                                                            type="number"
                                                            value={cond.min_quantity}
                                                            onChange={(e) =>
                                                                handleConditionChange(index, "min_quantity", e.target.value)
                                                            }
                                                             className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                                        />
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Minimum quantity customer must purchase to earn points.
                                                        </p>
                                                    </div>

                                                    {/* Points */}
                                                    <div>
                                                        <label className="flex items-center gap-2 text-sm text-black font-semibold mb-1">
                                                            <Star className="w-4 h-4 text-[#EC3186]" />
                                                            Points Reward *
                                                        </label>
                                                        <input
                                                            type="number"
                                                            value={cond.points}
                                                            onChange={(e) =>
                                                                handleConditionChange(index, "points", e.target.value)
                                                            }
                                                              className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                                        />
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Number of points user earns for this condition.
                                                        </p>
                                                    </div>

                                                </div>

                                                {/* ACTIVE TOGGLE */}
                                                <div className="flex justify-between items-center mt-4">
                                                    <span className="text-sm text-black font-medium flex items-center gap-2">
                                                        <ToggleRight className="w-4 h-4 text-[#EC3186]" />
                                                        Active Rule
                                                    </span>

                                                    <button
                                                        onClick={() => toggleActive(index)}
                                                        className={`w-12 h-6 flex items-center rounded-full p-1 transition ${cond.active ? "bg-green-500" : "bg-gray-300"
                                                            }`}
                                                    >
                                                        <div
                                                            className={`bg-white w-4 h-4 rounded-full shadow transform transition ${cond.active ? "translate-x-6" : ""
                                                                }`}
                                                        />
                                                    </button>
                                                </div>

                                                {/* Remove */}
                                                {conditions.length > 1 && (
                                                    <button
                                                        onClick={() => removeCondition(index)}
                                                        className="text-red-500 mt-3 text-sm"
                                                    >
                                                        Remove Condition
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    })}

                                    {/* ADD MORE */}
                                    <button
                                        onClick={addCondition}
                                        className="w-full border-2 border-dashed border-[#EC3186] text-[#EC3186] py-2 rounded-lg mb-4 font-medium"
                                    >
                                        + Add Another Condition
                                    </button>

                                    {/* FOOTER (FIXED) */}
                                    <div className="p-6 border-t">
                                        <button
                                            onClick={handleSubmitConditions}
                                            disabled={!isFormValid()}
                                            className={`w-full py-3 rounded-lg font-bold ${isFormValid()
                                                ? "bg-[#EC3186] text-white"
                                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                                                }`}
                                        >
                                            Save Rules
                                        </button>
                                    </div>
                                </div>


                            </div>

                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default StampCards;