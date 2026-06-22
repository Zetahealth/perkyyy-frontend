// import React, { useEffect, useState } from "react";
// import {
//   Gift,
//   Star,
//   Settings,
//   Layers,
//   Calendar,
//   Info,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import merchantStampsService from "../services/merchantStampsService";
// import { motion } from "framer-motion";
// import CountUp from "react-countup";
// import { LuTicketPercent } from "react-icons/lu";

// const GeneratedStampRules = () => {
//   const [rules, setRules] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const fetchRules = async () => {
//     try {
//       setLoading(true);
//       const response = await merchantStampsService.getLoyaltyPrograms();
//       const rulesData = Array.isArray(response) ? response : response?.data || [];
//       setRules(rulesData);
//     } catch (error) {
//       console.error("❌ Error fetching stamp rules:", error.message);
//       alert("Failed to load stamp rules");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRules();
//   }, []);

//   // 🧮 Compute summary stats
//   const totalRules = rules.length;
//   const uniqueProgramTypes = [...new Set(rules.map((r) => r.loyalty_program_type))].length;
//   const totalVoucherCount = rules.reduce(
//     (sum, r) => sum + (r.voucher_rules?.length || 0),
//     0
//   );
//   const latestCreatedDate =
//     rules.length > 0
//       ? new Date(
//           Math.max(...rules.map((r) => new Date(r.created_at)))
//         ).toLocaleDateString()
//       : "N/A";

//   // 🎨 Dynamic color selection based on thresholds
//   const getCardColor = (value, thresholds) => {
//     if (value === 0 || value === "N/A") return "bg-red-100 text-red-700 border-red-300";
//     if (value < thresholds.low) return "bg-yellow-100 text-yellow-800 border-yellow-300";
//     return "bg-green-100 text-green-800 border-green-300";
//   };

//   return (
//     <div className="min-h-screen bg-[#fcd600ff] pt-24 px-12 my-16 font-sans">
//       {/* Header */}
//       <div className="border-b pb-6 mb-6 flex items-center justify-between">
//         <div>
//           <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-2">
//             <Settings className="w-10 h-10 text-blue-600" />
//             Generated Stamp Rules
//           </h1>
//           <p className="text-gray-700 mt-2 px-12">
//             View all created stamp rules, their vouchers, conditions, and redemption settings.
//           </p>
//         </div>
//       </div>

//       {/* 🔹 Animated Summary Cards */}
//       {!loading && rules.length > 0 && (
//         <motion.div
//           className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           {/* Total Rules */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.98 }}
//             className={`p-6 rounded-2xl border shadow-md flex items-center gap-4 transition ${getCardColor(
//               totalRules,
//               { low: 5 }
//             )}`}
//           >
//             <Layers className="w-10 h-10" />
//             <div>
//               <p className="text-sm font-medium">Total Rules</p>
//               <h3 className="text-3xl font-bold">
//                 <CountUp end={totalRules} duration={1.5} />
//               </h3>
//             </div>
//           </motion.div>

//           {/* Unique Program Types */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.98 }}
//             className={`p-6 rounded-2xl border shadow-md flex items-center gap-4 transition ${getCardColor(
//               uniqueProgramTypes,
//               { low: 2 }
//             )}`}
//           >
//             <Info className="w-10 h-10" />
//             <div>
//               <p className="text-sm font-medium">Loyalty Program Types</p>
//               <h3 className="text-3xl font-bold">
//                 <CountUp end={uniqueProgramTypes} duration={1.5} />
//               </h3>
//             </div>
//           </motion.div>

//           {/* Total Vouchers */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.98 }}
//             className={`p-6 rounded-2xl border shadow-md flex items-center gap-4 transition ${getCardColor(
//               totalVoucherCount,
//               { low: 10 }
//             )}`}
//           >
//             <LuTicketPercent className="w-10 h-10" />
//             <div>
//               <p className="text-sm font-medium">Total Voucher Rules</p>
//               <h3 className="text-3xl font-bold">
//                 <CountUp end={totalVoucherCount} duration={1.5} />
//               </h3>
//             </div>
//           </motion.div>

//           {/* Last Created */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.98 }}
//             className={`p-6 rounded-2xl border shadow-md flex items-center gap-4 transition ${
//               latestCreatedDate === "N/A"
//                 ? "bg-red-100 text-red-700 border-red-300"
//                 : "bg-blue-100 text-blue-800 border-blue-300"
//             }`}
//           >
//             <Calendar className="w-10 h-10" />
//             <div>
//               <p className="text-sm font-medium">Last Created On</p>
//               <h3 className="text-2xl font-semibold">{latestCreatedDate}</h3>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}

//       {/* 🧩 Rule Cards Section */}
//       {loading ? (
//         <div className="text-center text-gray-700 text-lg">Loading stamp rules...</div>
//       ) : rules.length === 0 ? (
//         <div className="text-center text-gray-700 text-lg">No stamp rules found.</div>
//       ) : (
//         <motion.div
//           className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5, delay: 0.3 }}
//         >
//           {rules.map((rule) => (
//             <motion.div
//               key={rule.id}
//               onClick={() => navigate(`/stamp-rules/${rule.id}`)}
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               className="bg-white text-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition p-6 relative cursor-pointer"
//             >
//               {/* Top section: Title + View Details */}
//               <div className="flex items-center justify-between mb-3">
//                 <div className="flex items-center gap-2">
//                   <Gift className="w-8 h-8 text-pink-600" />
//                   <h2 className="text-2xl font-semibold">{rule.rule_name}</h2>
//                 </div>
//                 <motion.span
//                   className="text-blue-600 text-sm font-semibold hover:underline"
//                   whileHover={{ x: 3 }}
//                 >
//                   View Details
//                 </motion.span>
//               </div>

//               {/* Main Info */}
//               <div className="space-y-1">
//                 <p className="text-gray-700">
//                   <strong>Program Type:</strong> {rule.loyalty_program_type}
//                 </p>
//                 <p className="text-gray-700">
//                   <strong>Trigger:</strong> {rule.trigger_event}
//                 </p>
//                 <p className="text-gray-700 flex items-center gap-2">
//                   <Star className="w-5 h-5 text-yellow-500" />
//                   <strong>Stamps:</strong> {rule.stamps_to_issue}
//                 </p>
//               </div>

//               {/* Footer Info */}
//               <div className="mt-4 text-sm text-gray-600">
//                 <p>
//                   <strong>Created:</strong>{" "}
//                   {new Date(rule.created_at).toLocaleDateString()}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default GeneratedStampRules;

import React, { useEffect, useState } from "react";
import {
  Gift,
  Settings,
  Layers,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import merchantStampsService from "../services/merchantStampsService";

const GeneratedMerchantPrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ MOVE HERE (GLOBAL INSIDE COMPONENT)
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const businessId = currentUser?.business_id;

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setLoading(true);

        const response = await merchantStampsService.getLoyaltyPrograms();
        const data = response;

        console.log("🏢 Logged-in businessId:", businessId);

        // 🚨 If no businessId → block API filtering
        if (!businessId) {
          setPrograms([]);
          return;
        }

        const today = new Date().toISOString().split("T")[0];

        const filteredPrograms = (Array.isArray(data) ? data : []).filter(
          (program) =>
            program.business_id === businessId &&
            (program.expiry_date || program.ends_at) &&
            (program.expiry_date || program.ends_at) >= today
        );

        setPrograms(filteredPrograms);

      } catch (err) {
        console.error("Error loading programs:", err);
        setPrograms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, [businessId]); // ✅ add dependency


  const totalPrograms = programs.length;

  const latestCreatedDate =
    programs.length > 0
      ? new Date(
        Math.max(
          ...programs.map((p) =>
            p?.created_at ? new Date(p.created_at) : 0
          )
        )
      ).toLocaleDateString()
      : "N/A";

  if (!businessId) {
    return (
      <div
        className="
max-w-xl
mx-auto
mt-32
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
p-10
text-center
"
        >
          <h2 className="text-xl font-semibold pt-24 ">
            No Business Found
          </h2>
          <p className="text-gray-600 mt-2">
            Please login again or create a business to continue.
          </p>

          <button
            onClick={() => navigate("/create-business")}
            className="
            mt-6
            px-6
            py-3
            rounded-2xl
            text-white
            font-semibold
            bg-gradient-to-r
            from-pink-500
            via-purple-700
            to-blue-600
            shadow-xl
            "
          >
            Create Business
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen  pt-24 px-12 my-16 font-sans ">
      {/* Header */}
      <div className="border-b pb-6 mb-6">
        <h1 className="text-5xl font-bold text-[#1e1b4b] flex items-center gap-4">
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
            <Settings className="text-white w-8 h-8" />
          </div>
          Generated Merchant Programs
        </h1>
        <p className="text-xl text-gray-600 mt-3">
          View and manage all active merchant loyalty programs.
        </p>
      </div>

      {/* Summary */}
      {!loading && programs.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 mb-10 text-black">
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
              p-6
              flex
              items-center
              gap-4
              "
            >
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
                <Layers className="w-10 h-10 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold ">Total Programs</p>
                <h3 className="text-4xl font-bold text-[#1e1b4b]">
                  <CountUp end={totalPrograms} />
                </h3>
              </div>
            </div>
          </div>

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
              p-6
              flex
              items-center
              gap-4
              "
            >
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
                <Calendar className="w-10 h-10 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold ">Last Created</p>
                <h3 className="text-4xl font-bold text-[#1e1b4b]">
                  {latestCreatedDate}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Program Cards */}
      {loading ? (
        <div className="text-center text-lg">
          Loading programs...
        </div>
      ) : programs.length === 0 ? (
        <div className="text-center text-lg">
          No programs found.
        </div>
      ) : (
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {programs.map((program) => (
            <motion.div
              key={program?.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                navigate(`/stamp-rules/${program.id}`)
              }
              className="
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              p-[1px]
              rounded-3xl
              shadow-2xl
              cursor-pointer
              "
            >
              <div
                className="
              bg-white/95
              backdrop-blur-xl
              rounded-3xl
              p-6
              h-full
              "
              >
                <div className="flex items-center justify-between mb-3 text-black">
                  <div className="flex items-center gap-2">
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
                      <Gift className="text-white w-7 h-7" />
                    </div>
                    <h2 className="text-xl font-semibold">
                      {program?.program_title}
                    </h2>
                  </div>
                  <span className="text-xs 
              px-3
              py-1
              rounded-full
              text-xs
              font-semibold
              bg-gradient-to-r
              from-green-500
              to-emerald-600
              text-white px-2 py-1 rounded-full">
                    {program?.status}
                  </span>
                </div>

                <div className="space-y-1 text-sm text-gray-700">
                  <p>
                    <strong>Type:</strong> {program?.program_type}
                  </p>
                  <p>
                    <strong>Rules:</strong>{" "}
                    {program?.automation_rules?.length || 0}
                  </p>
                  <p>
                    <strong>Stamp Cards:</strong>{" "}
                    {program?.stamp_cards?.length || 0}
                  </p>
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  Created:{" "}
                  {program?.created_at
                    ? new Date(program.created_at).toLocaleDateString()
                    : "N/A"}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default GeneratedMerchantPrograms;