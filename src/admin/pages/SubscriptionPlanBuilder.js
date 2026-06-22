import React from "react";
import { Pencil, Plus, GripVertical,Percent,Hourglass } from "lucide-react";
import { MdAddBox } from "react-icons/md";
import { FaArrowTrendUp } from "react-icons/fa6";


const TierCard = ({
    tier,
    name,
    price,
    coupon,
    voucher,
    multiplier,
    features = [],
    popular,
    premium,
}) => {
    return (
        <div
            className={`relative w-[360px] rounded-xl border p-6 transition-all
        ${premium
                    ? "bg-[#0f172a] text-white border-[#0f172a]"
                    : "bg-white border-gray-200"
                }
        ${popular ? "border-pink-500 ring-2 ring-pink-200" : ""}
      `}
        >
            {/* Popular Badge */}
            {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-[20px] font-semibold px-3 py-1 rounded-full">
                    MOST POPULAR
                </div>
            )}

            {/* Header */}
            <div className="flex justify-between items-start mb-3">
                <div>
                    <p className="text-[20px] uppercase tracking-wide text-gray-400">
                        Tier {tier}
                    </p>
                    <h3 className="font-semibold text-2xl py-1">{name}</h3>
                </div>
                <Pencil size={18} className="opacity-60 cursor-pointer mt-1" />
            </div>

            {/* Monthly Price */}
            <div className="mb-3">
                <p className="text-[16px] text-gray-400 uppercase pb-2">
                    Monthly Price ($)
                </p>
                <div
                    className={`mt-1 rounded-md px-3 py-2 text-lg font-medium
            ${premium ? "bg-slate-800" : "bg-gray-100"}
          `}
                >
                    {price}
                </div>
            </div>

            {/* Coupon Limit */}
            <div className="mb-3">
                <p className="text-[16px] text-gray-400 uppercase">
                    Coupon Limit
                </p>
                <div
                    className={`mt-1 rounded-md px-3 py-2 text-lg
            ${premium ? "bg-slate-800" : "bg-gray-100"}
          `}
                >
                    {coupon}
                </div>
            </div>

            {/* Voucher Limit */}
            <div className="mb-3">
                <p className="text-[16px] text-gray-400 uppercase">
                    Voucher Limit
                </p>
                <div
                    className={`mt-1 rounded-md px-3 py-2 text-lg
            ${premium ? "bg-slate-800" : "bg-gray-100"}
          `}
                >
                    {voucher}
                </div>
            </div>

            {/* Reward Multiplier */}
            <div className="mb-4">
                <p className="text-[16px] text-gray-400 uppercase">
                    Reward Multiplier
                </p>
                <div
                    className={`mt-1 rounded-md px-3 py-2 text-lg
            ${premium ? "bg-slate-800" : "bg-gray-100"}
          `}
                >
                    {multiplier}
                </div>
            </div>

            {/* Feature Drop Zone */}
            <div
                className={`rounded-lg border-2 border-dashed p-3 text-xs space-y-2
          ${premium
                        ? "border-slate-600 bg-slate-800"
                        : "border-gray-300 bg-gray-50"
                    }
        `}
            >
                <p className="text-[14px] text-gray-400 text-center pb-2">
                    Drop Features Here
                </p>

                {features.map((f, i) => (
                    <div
                        key={i}
                        className={`flex justify-between items-center px-2 py-1 rounded text-lg
              ${premium
                                ? "bg-slate-700 text-white"
                                : "bg-white border"
                            }
            `}
                    >
                        <span>{f}</span>
                        <span className="opacity-50 cursor-pointer">×</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


function SubscriptionPlanBuilder() {
    return (
        <div className="py-8 w-full max-w-8xl mx-auto">


            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">
                        Custom Subscription Plan Builder
                    </h1>
                    <p className="text-sm text-gray-500">
                        Define business logic, pricing tiers, and feature sets for the marketplace.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button className="px-4 py-2 border rounded-lg bg-white text-sm">
                        Discard Changes
                    </button>
                    <button className="px-4 py-2 bg-pink-600 text-white rounded-lg text-sm">
                        Publish Live Plans
                    </button>
                </div>
            </div>

            {/* TIER CONFIGURATION */}
            <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-lg">Tier Configuration</h2>
                    <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                        Editing Draft
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                    <TierCard
                        tier={1}
                        name="Bronze"
                        price="0"
                        coupon="10"
                        voucher="5"
                        multiplier="1.0x"
                        features={["Basic Analytics"]}
                    />
                    <TierCard
                        tier={2}
                        name="Silver"
                        price="29"
                        coupon="50"
                        voucher="25"
                        multiplier="1.2x"
                        features={["Email Support", "Custom Branding"]}
                    />
                    <TierCard
                        tier={3}
                        name="Gold"
                        price="79"
                        coupon="Unlimited"
                        voucher="Unlimited"
                        multiplier="1.5x"
                        features={["API Access", "Advanced Reports"]}
                        popular
                    />
                    <TierCard
                        tier={4}
                        name="Platinum"
                        price="149"
                        coupon="Unlimited"
                        voucher="Unlimited"
                        multiplier="2.0x"
                        features={["Multi Store", "Integrations"]}
                    />
                    <TierCard
                        tier={5}
                        name="Premium"
                        price="Custom"
                        coupon="Unlimited"
                        voucher="Unlimited"
                        multiplier="3.0x"
                        features={["Dedicated Manager", "White Label"]}
                        premium
                    />
                </div>
            </div>

            {/* AVAILABLE CAPABILITIES */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-10">

                <div className="flex justify-between gap-8">

                    {/* LEFT SIDE */}
                    <div className="w-[50%]">

                        <h3 className="font-semibold text-4xl mb-4">
                            Available Capabilities
                        </h3>

                        <p className="text-xl text-gray-500 mb-5 leading-relaxed">
                            Drag and drop these functional components into the tiers above to define plan value propositions.
                        </p>

                        <div className="grid grid-cols-2 gap-3">

                            {[
                                "Auto-Billing",
                                "SLA Support",
                                "AI Insights",
                                "Bulk Import",
                                "Custom CSS",
                                "2FA Security",
                                "Voucher Templates",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex bg-white border border-gray-200 items-center rounded-lg px-3 py-3 text-lg text-gray-700 shadow-sm cursor-grab hover:bg-gray-50 transition"
                                >
                                    <GripVertical />
                                    {item}
                                </div>
                            ))}

                            {/* Create New */}
                            <div className=" border border-dashed border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-400 italic cursor-pointer hover:bg-gray-50 transition">
                                + Create New
                            </div>

                        </div>
                    </div>


                    {/* RIGHT SIDE — FEATURE BUILDER */}
                    <div className="w-[65%] border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center text-center bg-[#f4f4f4]">

                        {/* Circle Icon */}
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-4 shadow-inner">
                            <MdAddBox size={50} className="text-pink-600" />
                        </div>

                        <h4 className="font-semibold text-2xl mb-2">
                            New Feature Definition
                        </h4>

                        <p className="text-xl text-gray-500 mb-6 max-w-lg">
                            Create custom functional flags that can be toggled via API or Dashboard for specific tiers.
                        </p>

                        {/* Input + Button Inline */}
                        <div className="flex items-center gap-3 w-full max-w-lg">
                            <input
                                type="text"
                                placeholder="e.g. Real-time Notifications"
                                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
                            />
                            <button className="px-5 py-2 bg-gray-900 text-white rounded-lg text-lg font-medium hover:bg-black transition">
                                Define
                            </button>
                        </div>

                    </div>

                </div>
            </div>

            {/* RESOURCE HARD LIMITS */}
            <div className="mb-10">

                <h3 className="font-semibold text-lg mb-6">
                    Resource Hard Limits
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* ================= COUPONS CARD ================= */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="text-xl text-gray-400 uppercase tracking-wide">
                                    Coupons (Global Max)
                                </p>
                                <p className="text-3xl font-bold mt-1">
                                    5,000,000
                                    <span className="text-xl font-normal text-gray-400 ml-1">
                                        total/mo
                                    </span>
                                </p>
                            </div>
                            <button className="text-sm text-pink-600 hover:underline">
                                Edit
                            </button>
                        </div>

                        <div className="space-y-4 mt-6 text-sm">

                            {/* Bronze */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>BRONZE</span>
                                    <span>10/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-gray-500 h-2 rounded-full w-[20%]" />
                                </div>
                            </div>

                            {/* Silver */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>SILVER</span>
                                    <span>50/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-gray-700 h-2 rounded-full w-[50%]" />
                                </div>
                            </div>

                            {/* Gold+ */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>GOLD+</span>
                                    <span>∞/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-pink-600 h-2 rounded-full w-[80%]" />
                                </div>
                            </div>

                        </div>
                    </div>


                    {/* ================= VOUCHERS CARD ================= */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="text-xl text-gray-400 uppercase tracking-wide">
                                    Vouchers (Global Max)
                                </p>
                                <p className="text-3xl font-bold mt-1">
                                    2,500,000
                                    <span className="text-xl font-normal text-gray-400 ml-1">
                                        total/mo
                                    </span>
                                </p>
                            </div>
                            <button className="text-sm text-pink-600 hover:underline">
                                Edit
                            </button>
                        </div>

                        <div className="space-y-4 mt-6 text-sm">

                            {/* Bronze */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>BRONZE</span>
                                    <span>5/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-gray-500 h-2 rounded-full w-[15%]" />
                                </div>
                            </div>

                            {/* Silver */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>SILVER</span>
                                    <span>25/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-gray-700 h-2 rounded-full w-[40%]" />
                                </div>
                            </div>

                            {/* Gold+ */}
                            <div>
                                <div className="flex justify-between text-gray-500 mb-1">
                                    <span>GOLD+</span>
                                    <span>∞/mo</span>
                                </div>
                                <div className="w-full bg-gray-200 h-2 rounded-full">
                                    <div className="bg-pink-600 h-2 rounded-full w-[75%]" />
                                </div>
                            </div>

                        </div>
                    </div>


                    {/* ================= TIER CONVERSION LOGIC ================= */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <p className="text-xl text-gray-400 uppercase tracking-wide mb-6">
                            Tier Conversion Logic
                        </p>

                        <div className="space-y-4 text-sm">

                            {/* Automatic Upgrades */}
                            <div className="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-3">
                                
                                <span className="flex gap-2 text-lg items-center"><FaArrowTrendUp size={28} className="text-pink-600"/>Automatic Upgrades</span>
                                <div className="w-10 h-5 bg-gray-300 rounded-full relative cursor-pointer">
                                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full shadow" />
                                </div>
                            </div>

                            {/* Yearly Discount */}
                            <div className="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-3">
                                <span className="flex gap-2 text-lg items-center"><Percent size={28}/>Yearly Discount %</span>
                                <span className="font-semibold">20</span>
                            </div>

                            {/* Free Trial */}
                            <div className="flex justify-between items-center bg-gray-50 rounded-lg px-4 py-3">
                                <span className="flex gap-2 text-lg items-center"><Hourglass size={28}/>Free Trial Duration (Days)</span>
                                <span className="font-semibold">14</span>
                            </div>

                        </div>

                    </div>

                </div>
            </div>


            {/* FOOTER */}
            <div className="text-xs text-gray-400 flex justify-between mt-10">
                <span>© 2023 Admin Console • System Version 4.2.1-stable</span>
                <div className="flex gap-6">
                    <span>Documentation</span>
                    <span>API Explorer</span>
                    <span>System Status</span>
                </div>
            </div>

        </div>
    );
}

export default SubscriptionPlanBuilder;
