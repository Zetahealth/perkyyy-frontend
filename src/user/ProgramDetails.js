import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Gift,
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  MapPin,
  CalendarDays,
  Clock3,
} from "lucide-react";


import { MdCelebration } from "react-icons/md";
import { toast } from "react-toastify";
import MerchantProgramsService from "../services/userService/MerchantProgramsService";
import merchantStampsService from "../services/merchantStampsService";

const ProgramDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const program = state?.program;

  const [isProgramJoined, setIsProgramJoined] = useState(false);
  const [joinedCardId, setJoinedCardId] = useState(null);

  if (!program) {
    return <div className="p-10">No Program Found</div>;
  }

  /* ================= JOIN PROGRAM ================= */
  const handleJoinProgram = async () => {
    try {

      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

      if (!currentUser?.id) {
        alert("User not logged in");
        return;
      }

      console.log("📡 Joining program:", program.id);

      await MerchantProgramsService.joinLoyaltyProgram({
        user_id: currentUser.id,
        loyalty_program_id: program.id,
      });

      console.log("✅ Program joined");
      toast.success(" Program joined successfully");

      setIsProgramJoined(true);

    } catch (error) {

      console.error("❌ Join failed:", error);

      toast.error("Failed to join stamp card");

    }
  };

  const [programConfig, setProgramConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(false);

  useEffect(() => {
    const fetchProgramConfig = async () => {
      try {
        if (!program?.id) return;

        setLoadingConfig(true);

        const response =
          await merchantStampsService.getLoyaltyProgramFullConfig(program.id);

        const data = response?.data || response;

        console.log("📦 FULL CONFIG:", data);

        setProgramConfig(data);
      } catch (error) {
        console.error("❌ Failed to load config:", error);
      } finally {
        setLoadingConfig(false);
      }
    };

    fetchProgramConfig();
  }, [program?.id]);

  /* ================= JOIN STAMP CARD ================= */
  const handleJoinCard = async (card) => {
    try {

      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

      if (!currentUser?.id) {
        alert("User not logged in");
        return;
      }

      console.log("📡 Joining stamp card:", card.id);

      await MerchantProgramsService.joinStampCard({
        user_id: currentUser.id,
        stamp_id: card.id,
      });

      console.log("✅ Stamp card joined");
      toast.success("Stamp card joined successfully");

      setJoinedCardId(card.id);

      setTimeout(() => {
        navigate("/user/stamps", {
          state: {
            joinedProgram: program,
            joinedCard: card,
          },
        });
      }, 1000);

    } catch (error) {

      console.error("❌ Join stamp card failed:", error);

      toast.error("Failed to join stamp card");

    }
  };

  return (
    <div className="min-h-screen bg-pink-50/30 px-6 md:px-16 py-20 space-y-12">

      {/* ================= HEADER ================= */}
      <section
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
"
>
  
        <img
          src={program.merchantLogo}
          alt={program.name}
          className="w-full h-[420px] object-cover"
        />

        <div className="p-8 space-y-4">
         <div className="flex items-center gap-4 mb-4">



<div>

<h1 className="text-5xl font-bold text-[#1e1b4b]">
{program.name}
</h1>


          <p className="text-gray-600">
            {program.description}
          </p>

</div>

</div>


          <div className="flex items-center text-sm text-gray-500 gap-1">
            <MapPin className="w-4 h-4 text-[#EC3186]" />
            <span>
              {program.location} • {program.distanceKm} km
            </span>
          </div>

          <p className="text-gray-600">
            {programConfig?.loyalty_program?.program_description}
          </p>

          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <MdCelebration className="text-[#EC3186] text-lg" />
              <span>
                {programConfig?.loyalty_program?.program_type}
              </span>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <CalendarDays className="w-4 h-4 text-blue-500" />
              <span>
                Starts: {programConfig?.loyalty_program?.starts_at}
              </span>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <Clock3 className="w-4 h-4 text-orange-500" />
              <span>
                Ends: {programConfig?.loyalty_program?.ends_at}
              </span>
            </div>

            <div
              className={`flex items-center gap-2 font-medium ${programConfig?.loyalty_program?.status === "active"
                ? "text-green-600"
                : "text-red-600"
                }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>
                {programConfig?.loyalty_program?.status}
              </span>
            </div>
          </div>

          {/* PROGRAM JOIN BUTTON */}
          {!isProgramJoined ? (
            <button
              onClick={handleJoinProgram}
             className="
mt-8
px-8
py-4
rounded-2xl
font-semibold
text-white
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
shadow-xl
hover:scale-105
transition-all
"
            >
              Join Program
            </button>
          ) : (
            <div className=" max-w-xs bg-green-100
text-green-700
rounded-full
px-6
py-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Program Joined
            </div>
          )}
        </div>
        </div>
      </section>

      {/* ================= PROGRAM RULES ================= */}
      <section className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-xl">
  <div
className="
bg-white/95
backdrop-blur-xl
rounded-3xl
overflow-hidden
p-6
"
>
  
        <h2 className="text-2xl font-bold text-[#1e1b4b] flex items-center gap-2">
          <AlertCircle /> Program Rules
        </h2>

        {programConfig?.stamp_rules?.[0]?.program_usage_rules?.length > 0 ? (
          <ul className="space-y-3 text-gray-700 text-sm">
            {programConfig.stamp_rules[0].program_usage_rules.map(
              (rule, index) => (
                <li key={index}>• {rule}</li>
              )
            )}
          </ul>
        ) : (
          <p className="text-gray-500">
            No program usage rules available.
          </p>
        )}
        </div>
      </section>

      <section className="bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-3xl p-6
">
  {/* <div className="bg-white
rounded-2xl
border
border-purple-100

"> */}
        <h2 className="text-2xl font-bold text-[#1e1b4b] flex items-center gap-2 mb-4">
          <Gift className="w-6 h-6" />
          Stamp Rule Details
        </h2>

        {programConfig?.stamp_rules?.map((rule) => (
          <div
            key={rule.id}
            className="bg-white
rounded-2xl
border
border-purple-100 rounded-2xl p-6 "
          >
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold text-gray-700">
                  Rule Name:
                </span>
                <p className="text-gray-600">{rule.rule_name}</p>
              </div>

              <div>
                <span className="font-semibold text-gray-700">
                  Trigger Event:
                </span>
                <p className="text-gray-600">{rule.trigger_event}</p>
              </div>

              <div>
                <span className="font-semibold text-gray-700">
                  Stamp Type:
                </span>
                <p className="text-gray-600">{rule.stamp_type}</p>
              </div>

              <div>
                <span className="font-semibold text-gray-700">
                  Stamps To Issue:
                </span>
                <p className="text-gray-600">{rule.stamps_to_issue}</p>
              </div>
            </div>

            {/* Conditions */}
            {rule.conditions?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-[#1e1b4b] mb-3">
                  Conditions
                </h3>

                <div className="space-y-2">
                  {rule.conditions.map((condition, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <AlertCircle className="w-4 h-4 text-orange-500" />

                      <span>
                        {condition.condition_type
                          .replaceAll("_", " ")
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                        :{" "}
                        <strong>{condition.condition_value}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        {/* </div> */}
      </section>

      {/* ================= STAMP CARDS ================= */}
      <section>
        <h2 className="text-2xl font-bold text-[#1e1b4b] mb-6">
          Available Stamp Cards
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {program.stampcards?.map((card) => (
            <div
              key={card.id}
              className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-2xl
hover:scale-[1.02]
transition-all overflow-hidden"
            >
              <div className="bg-white/95
backdrop-blur-xl
rounded-3xl
overflow-hidden
h-full
flex
flex-col">
              <img
                src={card.reward_image}
                alt={card.reward_title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6 space-y-3">
                <h3 className="font-bold text-lg text-gray-800">
                  {card.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {card.reward_description}
                </p>

                {/* Members Count */}
                <div className="flex items-center text-sm text-gray-500">
                  <Users className="w-4 h-4 mr-1 text-[#EC3186]" />
                  {card.total_members} Members Joined
                </div>

                {/* Rules */}
                <div className="text-sm text-gray-500 space-y-1 bg-gradient-to-r
from-pink-50
via-purple-50
to-blue-50
border
border-purple-100
rounded-2xl
p-4
space-y-2">
                  <p>🎯 Required Stamps: {card.required_stamps}</p>
                  <p>💰 Min Purchase: ₹{card.min_purchase_amount}</p>
                  <p>📅 Valid Till: {card.expiry_date}</p>
                </div>

                {/* Voucher Preview */}
                <div className="bg-gradient-to-r from-pink-500
via-purple-700
to-blue-600 text-white p-3 rounded-2xl">
                  <div className="text-xs uppercase opacity-80">
                    Voucher Preview
                  </div>
                  <div className="font-bold text-lg">
                    {card.reward_title}
                  </div>
                  <div className="text-xs">
                    Unlock after {card.required_stamps} stamps
                  </div>
                </div>

                {/* JOIN STAMP CARD BUTTON */}
{joinedCardId === card.id ? (
  <div
    className="
      mt-6
      flex
      items-center
      justify-center
      gap-3
      py-3
      rounded-2xl
      bg-gradient-to-r
      from-green-100
      to-emerald-100
      border
      border-green-200
      text-green-700
      font-semibold
      shadow-md
    "
  >
    <CheckCircle className="w-5 h-5" />
    Stamp Card Joined Successfully
  </div>
) : (
  <button
    disabled={!isProgramJoined}
    onClick={() => handleJoinCard(card)}
    className={`
      w-full
      mt-6
      py-3.5
      rounded-2xl
      font-semibold
      transition-all
      duration-300
      shadow-lg
      ${
        isProgramJoined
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
    <div className="flex items-center justify-center gap-2">
      <Gift className="w-5 h-5" />

      {isProgramJoined
        ? "Join This Stamp Card"
        : "Join Program First"}
    </div>
  </button>
)}
              </div>
            </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REDEMPTION RULES ================= */}
      <section className="bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-3xl
shadow-xl">
  <div
className="
bg-white/95
backdrop-blur-xl
rounded-3xl
overflow-hidden
p-6
"
>
        <h2 className="text-2xl font-bold text-[#1e1b4b] flex items-center gap-2">
          <Award /> Redemption Rules
        </h2>

        {programConfig?.stamp_rules?.[0]?.redemption_rules?.length > 0 ? (
          <ul className="space-y-3 text-gray-700 text-sm">
            {programConfig.stamp_rules[0].redemption_rules.map(
              (rule, index) => (
                <li key={index}>• {rule}</li>
              )
            )}
          </ul>
        ) : (
          <p className="text-gray-500">
            No redemption rules available.
          </p>
        )}
        </div>
      </section>
    </div>
  );
};

export default ProgramDetails;
