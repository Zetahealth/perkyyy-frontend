// src/pages/Tiers.js
import { ArrowRight, Save } from "lucide-react";
import React from "react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";

const MerchantTiers = () => {
    return (
        <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-32 px-12 relative overflow-hidden">
            {/* Pink Circle Backgrounds */}

            {/* Dashboard Content */}
            <main className="px-12 relative z-10">

                <div className=" py-4">
                    <div className=" flex flex-1 flex-row justify-between">
                        <h1 className="text-4xl font-bold text-white py-2">Tiers</h1>
                        <NeonGradientButton
                            label="Loyalty Transaction"
                            to="/transactionhistory"
                            icon={<ArrowRight size={20} />}
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            rounded="lg"
                            className="px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl"
                        />
                    </div>
                    <p className="text-white text-xl max-w-lg mt-1">
                        Manage your loyalty program's tier structure, including point thresholds, benefits, and gamification features.
                    </p>
                </div>

                {/* Tier Configuration */}
                <div className="bg-white p-6 space-y-4 mb-12 rounded-xl shadow-sm border border-gray-100 ">
                    <h2 className="text-2xl font-bold text-[#EC3186]">Tier Configuration</h2>

                    {/* Silver */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-6 gap-2">
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Tier Name
                            </label>
                            <input
                                type="text"
                                defaultValue="Silver"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-4 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Points Threshold
                            </label>
                            <input
                                type="number"
                                defaultValue="0"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-4 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                    </div>

                    {/* Gold */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-6 gap-2">
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Tier Name
                            </label>
                            <input
                                type="text"
                                defaultValue="Gold"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-4 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Points Threshold
                            </label>
                            <input
                                type="number"
                                defaultValue="1000"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                    </div>

                    {/* Platinum */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-6 gap-2">
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Tier Name
                            </label>
                            <input
                                type="text"
                                defaultValue="Platinum"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-4 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xl font-medium text-[#EC3186] mb-1">
                                Points Threshold
                            </label>
                            <input
                                type="number"
                                defaultValue="5000"
                                className="w-full border border-[#EC3186] text-black text-lg  rounded-lg px-3 py-4 focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                            />
                        </div>
                    </div>
                </div>

                {/* Tier Benefits */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 space-y-6">
                    <h2 className="text-2xl font-bold text-[#EC3186]">Tier Benefits</h2>

                    {/* Silver Benefits */}
                    <div>
                        <label className="block text-xl font-medium text-[#EC3186] mb-1">
                            Silver Benefits
                        </label>
                        <textarea
                            placeholder="e.g., Free shipping, Birthday rewards..."
                            className="w-full border border-[#EC3186] text-black text-lg rounded-lg px-3 py-2 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                        ></textarea>
                    </div>

                    {/* Gold Benefits */}
                    <div>
                        <label className="block text-xl font-medium text-[#EC3186] mb-1">
                            Gold Benefits
                        </label>
                        <textarea
                            placeholder="e.g., 10% discount, Priority support..."
                            className="w-full border border-[#EC3186] text-black text-lg rounded-lg px-3 py-2 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                        ></textarea>
                    </div>

                    {/* Platinum Benefits */}
                    <div>
                        <label className="block text-xl font-medium text-[#EC3186] mb-1">
                            Platinum Benefits
                        </label>
                        <textarea
                            placeholder="e.g., Exclusive deals, Personal account manager..."
                            className="w-full border border-[#EC3186] text-black text-lg rounded-lg px-3 py-2 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                        ></textarea>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button className=" text-white px-5 py-2 rounded-lg font-medium shadow-sm my-6">
                        <NeonGradientButton
                            type="submit"
                            label="Save Changes "
                            customColors={{
                                from: "#ff7cb7ff",
                                via: "#EC3186",
                                to: "#ff7cb7ff",
                                shadow: "#EC3186",
                            }}
                            icon={<Save size={20} />}
                            className="py-4 sm:py-4 px-6 text-2xl w-full"
                        />
                    </button>
                </div>
            </main>
        </div>
    );
};

export default MerchantTiers;
