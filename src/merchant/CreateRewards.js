import React, { useState, useEffect } from "react";
import { Calendar, Percent, Tag, Gift, CheckCircle, Save } from "lucide-react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
// import MerchantRewards from "./MerchantRewards";
import MerchantRewards from "./loyalty/MerchantRewards";
import programRewardsService from "../services/programRewardsService";
const CreateRewards = () => {
    const [offerType, setOfferType] = useState("");
    const [targetType, setTargetType] = useState("");

    const [eligibleGroup, setEligibleGroup] = useState("All Customers");
    const [bonusWeekend, setBonusWeekend] = useState(false);
    const [bonusVIP, setBonusVIP] = useState(false);
    const [bonusPartial, setBonusPartial] = useState(false);
    const [qrDiscounts, setQrDiscounts] = useState([]);


    const [activeTab, setActiveTab] = useState("qr");
    const [formData, setFormData] = useState({
        name: "",
        value: "",
        type: "Percentage",
        minPurchase: "",
        expiry: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("HANDLE SUBMIT CALLED"); // 👈 should print now

        if (
            !formData.name ||
            !formData.value ||
            !formData.minPurchase ||
            !formData.expiry
        ) {
            setMessage("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            // ➕ CREATE QR DISCOUNT ONLY
            await programRewardsService.createQrDiscount(formData);

            setMessage("QR discount created successfully");

            // 🔄 Reset form after success
            setFormData({
                name: "",
                value: "",
                type: "Percentage",
                minPurchase: "",
                expiry: "",
            });

            // 🔄 Refresh QR discounts table
            fetchQrDiscounts();

        } catch (error) {
            setMessage(error.message || "Failed to save QR discount");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === "qr") {
            fetchQrDiscounts();
        }
    }, [activeTab]);

    const fetchQrDiscounts = async () => {
        try {
            const res = await programRewardsService.getQrDiscounts();

            console.log("QR DISCOUNTS RESPONSE:", res);

            // API returns ARRAY directly
            setQrDiscounts(Array.isArray(res) ? res : []);
        } catch (error) {
            console.error("Failed to load QR discounts", error);
            setQrDiscounts([]);
        }
    };

    /* ======================================
                specialPricings
    ========================================= */
    const [specialPricings, setSpecialPricings] = useState([]);
    const [specialLoading, setSpecialLoading] = useState(false);

    const [specialForm, setSpecialForm] = useState({
        offerType: "",
        applyTo: "",
        value: "",
        startsAt: "",
        endsAt: "",
        categoryId: "",
        productIds: [],
    });

    useEffect(() => {
        if (activeTab === "special") {
            fetchSpecialPricings();
        }
    }, [activeTab]);

    const fetchSpecialPricings = async () => {
        try {
            const res = await programRewardsService.getSpecialPricings();

            console.log("SPECIAL PRICING RESPONSE:", res);

            // API returns ARRAY directly
            setSpecialPricings(Array.isArray(res) ? res : []);
        } catch (error) {
            console.error("Failed to load special pricings", error);
            setSpecialPricings([]);
        }
    };

    const handleSaveSpecialPricing = async () => {
        if (!offerType || !targetType || !specialForm.value) {
            alert("Please complete required fields");
            return;
        }

        try {
            setSpecialLoading(true);

            await programRewardsService.createSpecialPricing({
                offerType,
                applyTo: targetType,
                value: specialForm.value,
                startsAt: specialForm.startsAt,
                endsAt: specialForm.endsAt,
                categoryId: specialForm.categoryId,
                productIds: specialForm.productIds,
            });

            fetchSpecialPricings();

            // reset
            setOfferType("");
            setTargetType("");
            setSpecialForm({
                offerType: "",
                applyTo: "",
                value: "",
                startsAt: "",
                endsAt: "",
                categoryId: "",
                productIds: [],
            });
        } catch (err) {
            alert(err.message);
        } finally {
            setSpecialLoading(false);
        }
    };
    /* redemption rules */
    const [redemptionForm, setRedemptionForm] = useState({
        minPoints: "",
        maxPerTransaction: "",
        maxPerUser: "",
        timeLimit: "",
        startDate: "",
        endDate: "",
        customerIds: "",
    });

    const [redemptionRules, setRedemptionRules] = useState([]);

    const [savingRules, setSavingRules] = useState(false);
    const [ruleMessage, setRuleMessage] = useState("");

    const handleSaveRedemptionRules = async () => {
        try {
            setSavingRules(true);
            setRuleMessage("");

            const payload = {
                user_group: eligibleGroup,
                min_points: Number(redemptionForm.minPoints),
                max_per_transaction: Number(redemptionForm.maxPerTransaction),
                max_per_user: Number(redemptionForm.maxPerUser),
                time_limit: Number(redemptionForm.timeLimit),
                start_date: redemptionForm.startDate,
                end_date: redemptionForm.endDate,
                weekend_only: bonusWeekend,
                double_vip: bonusVIP,
                partial_allowed: bonusPartial,
                customer_ids:
                    eligibleGroup === "Custom Group"
                        ? redemptionForm.customerIds
                            .split(",")
                            .map((c) => c.trim())
                        : [],
            };

            await programRewardsService.createRedemptionRule(payload);

            setRuleMessage("Redemption rules saved successfully");
        } catch (err) {
            setRuleMessage(err.message);
        } finally {
            setSavingRules(false);
        }
    };
    const fetchRedemptionRules = async () => {
        try {
            const res = await programRewardsService.getRedemptionRules();

            console.log("REDEMPTION RULES RESPONSE:", res);

            const rules = Array.isArray(res)
                ? res
                : res?.redemption_rules || [];

            setRedemptionRules(rules);
        } catch (error) {
            console.error("Failed to load redemption rules", error);
            setRedemptionRules([]);
        }
    };
    useEffect(() => {
        if (activeTab === "redemption") {
            fetchRedemptionRules();
        }
    }, [activeTab]);



    return (
        <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-24 relative overflow-hidden">
            {/* Dashboard Content */}
            <main className="px-16 py-6 space-y-8 relative z-10">
                {/* Header */}
                <div className="mb-6 py-4">
                    <h1 className="text-5xl font-semibold text-white">Rewards</h1>
                    <p className="text-2xl text-white mt-1">
                        Manage your rewards program and special offers.
                    </p>
                </div>
                < MerchantRewards />

                {/* Tabs */}
                <div className="flex border-b-2 border-gray-200 mb-6">
                    {[
                        { key: "qr", label: "QR-triggered discounts" },
                        { key: "special", label: "Special pricing" },
                        { key: "redemption", label: "Redemption rules" },
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-4 py-2 text-xl font-medium border-b-4 transition-all ${activeTab === tab.key
                                ? "text-white border-[#fcd600ff]"
                                : "text-gray-700 border-transparent hover:text-gray-700"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-xl shadow-sm p-12 w-full max-w-8xl mx-auto">
                    {activeTab === "qr" && (
                        <>
                            <h2 className="text-4xl font-semibold text-[#EC3186] mb-4">
                                Configure QR-triggered discount
                            </h2>

                            <form className="space-y-4" onSubmit={handleSubmit}>
                                {/* Discount Name */}
                                <div>
                                    <label className="block text-2xl text-[#EC3186] font-bold mb-1">
                                        Discount Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="e.g., Summer Sale"
                                        className="w-full border border-gray-300 rounded-md px-4 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                    />
                                </div>

                                {/* Discount Value + Type */}
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="flex-1">
                                        <label className="block text-2xl text-[#EC3186] font-bold mb-1">
                                            Discount Value
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                name="value"
                                                value={formData.value}
                                                onChange={handleChange}
                                                placeholder="e.g., 10"
                                                className="w-full border border-gray-300 rounded-md px-4 pr-8 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                            />
                                            <Percent className="absolute right-3 top-6 h-4 w-4 text-gray-400" />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <label className="block text-2xl text-[#EC3186] font-bold mb-1">
                                            Discount Type
                                        </label>
                                        <select
                                            name="type"
                                            value={formData.type}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-md px-4 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                        >
                                            <option>Percentage</option>
                                            <option>Fixed Amount</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Minimum Purchase */}
                                <div>
                                    <label className="block text-2xl text-[#EC3186] font-bold mb-1">
                                        Minimum Purchase Amount
                                    </label>
                                    <input
                                        type="text"
                                        name="minPurchase"
                                        value={formData.minPurchase}
                                        onChange={handleChange}
                                        placeholder="$ e.g., 50.00"
                                        className="w-full border border-gray-300 rounded-md px-4 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                    />
                                </div>

                                {/* Expiration Date */}
                                <div>
                                    <label className="block text-2xl text-[#EC3186] font-bold mb-1">
                                        Expiration Date
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="expiry"
                                            value={formData.expiry}
                                            onChange={handleChange}
                                            placeholder="yyyy/mm/dd"
                                            className="w-full border border-gray-300 rounded-md px-4 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                        />
                                        <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div className="pt-4">
                                    <NeonGradientButton
                                        type="submit"   // ✅ THIS IS THE FIX
                                        label={loading ? "Saving..." : "Save Data"}
                                        icon={<Save size={20} />}
                                        disabled={loading}
                                        customColors={{
                                            from: "#ff7cb7ff",
                                            via: "#EC3186",
                                            to: "#ff7cb7ff",
                                            shadow: "#EC3186",
                                        }}
                                        rounded="full"
                                        className="px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl"
                                    />
                                    {message && (
                                        <p
                                            className={`mt-2 text-sm flex items-center gap-1 ${message.includes("success")
                                                ? "text-green-600"
                                                : "text-red-600"
                                                }`}
                                        >
                                            {message.includes("success") && (
                                                <CheckCircle className="h-4 w-4" />
                                            )}
                                            {message}
                                        </p>
                                    )}
                                </div>
                            </form>
                            {/* =======================
                                QR DISCOUNTS TABLE
                            ======================= */}
                            <div className="mt-10 bg-white rounded-xl shadow-sm p-6">
                                <h3 className="text-3xl font-semibold text-[#EC3186] mb-6">
                                    Existing QR Discounts
                                </h3>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-gray-700">
                                        <thead>
                                            <tr className="border-b text-[#EC3186] text-xl">
                                                <th className="text-left px-4 py-3">NAME</th>
                                                <th className="text-left px-4 py-3">VALUE</th>
                                                <th className="text-left px-4 py-3">TYPE</th>
                                                <th className="text-left px-4 py-3">MIN PURCHASE</th>
                                                <th className="text-left px-4 py-3">EXPIRY DATE</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {qrDiscounts.length === 0 ? (
                                                <tr>
                                                    <td
                                                        colSpan="5"
                                                        className="text-center py-6 text-gray-500 text-lg"
                                                    >
                                                        No QR discounts found
                                                    </td>
                                                </tr>
                                            ) : (
                                                qrDiscounts.map((discount) => (
                                                    <tr key={discount.id} className="border-b last:border-none">
                                                        <td className="px-4 py-3 text-lg">
                                                            {discount.name}
                                                        </td>

                                                        <td className="px-4 py-3 text-lg">
                                                            {discount.value}
                                                            {discount.discount_type === "Percentage" ? "%" : ""}
                                                        </td>

                                                        <td className="px-4 py-3 text-lg">
                                                            {discount.discount_type}
                                                        </td>

                                                        <td className="px-4 py-3 text-lg">
                                                            ₹{discount.minimum_purchase}
                                                        </td>

                                                        <td className="px-4 py-3 text-lg">
                                                            {discount.expiration_date}
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </>
                    )}

                    {activeTab === "special" && (
                        <div className="bg-white p-8 rounded-3xl text-[#001e5aff]">
                            <div className="bg-white p-8 rounded-3xl text-[#001e5aff]">
                                {/* Header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <Tag className="h-8 w-8 text-[#EC3186]" />
                                    <h2 className="text-3xl font-bold">Special Pricing</h2>
                                </div>

                                <p className="text-lg text-gray-600 mb-8">
                                    Create and manage limited-time pricing offers.
                                </p>

                                {/* Offer Type */}
                                <div className="mb-8">
                                    <h3 className="text-2xl font-semibold mb-4">Offer Type</h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["Percentage Discount", "Flat Discount"].map((type) => (
                                            <button
                                                key={type}
                                                onClick={() => setOfferType(type)}
                                                className={`px-6 py-3 text-lg rounded-lg border ${offerType === type
                                                    ? "bg-[#EC3186] text-white border-[#EC3186]"
                                                    : "bg-white border-gray-300"
                                                    }`}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Discount Value */}
                                {offerType && (
                                    <div className="mb-6">
                                        <label className="block text-xl font-medium mb-2">
                                            Discount Value
                                        </label>
                                        <input
                                            type="number"
                                            value={specialForm.value}
                                            onChange={(e) =>
                                                setSpecialForm({ ...specialForm, value: e.target.value })
                                            }
                                            className="w-full border rounded-lg px-4 py-3"
                                        />
                                    </div>
                                )}

                                {/* Apply To */}
                                <div className="mb-8">
                                    <h3 className="text-2xl font-semibold mb-4">Apply To</h3>
                                    <div className="flex gap-4">
                                        {["All Products", "Specific Category"].map((target) => (
                                            <button
                                                key={target}
                                                onClick={() => setTargetType(target)}
                                                className={`px-6 py-3 rounded-lg border ${targetType === target
                                                    ? "bg-[#001e5aff] text-white"
                                                    : "bg-white"
                                                    }`}
                                            >
                                                {target}
                                            </button>
                                        ))}
                                    </div>

                                    {targetType === "Specific Category" && (
                                        <div className="mt-4">
                                            <label className="block mb-2">Category</label>
                                            <select
                                                onChange={(e) =>
                                                    setSpecialForm({
                                                        ...specialForm,
                                                        categoryId: Number(e.target.value),
                                                    })
                                                }
                                                className="w-full border px-4 py-3 rounded-lg"
                                            >
                                                <option value="">Select</option>
                                                <option value="2">Drinks</option>
                                            </select>
                                        </div>
                                    )}
                                </div>



                                {/* Date Range */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                    <input
                                        type="datetime-local"
                                        onChange={(e) =>
                                            setSpecialForm({ ...specialForm, startsAt: e.target.value })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />
                                    <input
                                        type="datetime-local"
                                        onChange={(e) =>
                                            setSpecialForm({ ...specialForm, endsAt: e.target.value })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />
                                </div>
                                {/* ✅ PREVIEW SECTION (RESTORED) */}
                                <div className="bg-[#f9fafb] p-6 rounded-2xl border border-gray-200 mb-8">
                                    <h3 className="text-2xl font-semibold mb-4 text-[#001e5aff]">
                                        Offer Preview
                                    </h3>
                                    <p className="text-gray-700 text-lg">
                                        {offerType ? (
                                            <>
                                                You’re creating a{" "}
                                                <span className="font-semibold">
                                                    {offerType.toLowerCase()}
                                                </span>{" "}
                                                for{" "}
                                                <span className="font-semibold">
                                                    {targetType || "All Products"}
                                                </span>
                                                {specialForm.value && (
                                                    <> with a value of <strong>{specialForm.value}</strong></>
                                                )}
                                                .
                                            </>
                                        ) : (
                                            "Select offer type and target to preview details here."
                                        )}
                                    </p>
                                </div>

                                {/* Save */}
                                <div className="flex justify-end">
                                    <button
                                        onClick={handleSaveSpecialPricing}
                                        disabled={specialLoading}
                                        className="px-8 py-3 bg-[#EC3186] text-white rounded-full text-xl"
                                    >
                                        {specialLoading ? "Saving..." : "Save Offer"}
                                    </button>
                                </div>
                            </div>

                            {/* =======================
        SPECIAL PRICING TABLE
    ======================= */}
                            <div className="mt-10 bg-white rounded-xl shadow-sm p-6">
                                <h3 className="text-2xl font-semibold mb-4 text-[#EC3186]">
                                    Existing Special Pricings
                                </h3>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-gray-700">
                                        <thead>
                                            <tr className="border-b text-[#EC3186] text-xl">
                                                <th className="text-left px-4 py-3">OFFER</th>
                                                <th className="text-left px-4 py-3">APP;Y To</th>
                                                <th className="text-left px-4 py-3">VALUE</th>
                                                <th className="text-left px-4 py-3">STARTS</th>
                                                <th className="text-left px-4 py-3">ENDS</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {specialPricings.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center py-6 text-gray-500">
                                                        No special pricing found
                                                    </td>
                                                </tr>
                                            ) : (
                                                specialPricings.map((sp) => (
                                                    <tr key={sp.id} className="border-b last:border-none">
                                                        <td className="px-4 py-3 text-lg">
                                                            {sp.offer_type}
                                                        </td>
                                                        <td className="px-4 py-3 text-lg">{sp.apply_to}</td>
                                                        <td className="px-4 py-3 text-lg">
                                                            {sp.value}
                                                            {sp.offer_type === "Percentage Discount" ? "%" : ""}
                                                        </td>
                                                        <td className="px-4 py-3 text-lg">{new Date(sp.starts_at).toLocaleString()}</td>
                                                        <td className="px-4 py-3 text-lg">{new Date(sp.ends_at).toLocaleString()}</td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}



                    {activeTab === "redemption" && (
                        <div className="bg-white p-8 rounded-3xl text-[#001e5aff]">
                            {/* ================= HEADER ================= */}
                            <div className="flex items-center gap-3 mb-6">
                                <Gift className="h-8 w-8 text-[#EC3186]" />
                                <h2 className="text-3xl font-bold">Redemption Rules</h2>
                            </div>

                            <p className="text-lg text-gray-600 mb-8">
                                Define how and when customers can redeem their earned rewards.
                            </p>

                            {/* ================= FORM ================= */}
                            <div className="space-y-8">
                                {/* ELIGIBILITY */}
                                <div>
                                    <h3 className="text-2xl font-semibold mb-4">Reward Eligibility</h3>
                                    <div className="flex flex-wrap gap-4">
                                        {["All Customers", "Loyal Members", "New Users", "Custom Group"].map(
                                            (group) => (
                                                <button
                                                    key={group}
                                                    onClick={() =>
                                                        setRedemptionForm({
                                                            ...redemptionForm,
                                                            user_group: group,
                                                        })
                                                    }
                                                    className={`px-6 py-3 rounded-lg border ${redemptionForm.user_group === group
                                                        ? "bg-[#EC3186] text-white border-[#EC3186]"
                                                        : "bg-white border-gray-300"
                                                        }`}
                                                >
                                                    {group}
                                                </button>
                                            )
                                        )}
                                    </div>

                                    {redemptionForm.user_group === "Custom Group" && (
                                        <input
                                            type="text"
                                            placeholder="Enter emails separated by commas"
                                            onChange={(e) =>
                                                setRedemptionForm({
                                                    ...redemptionForm,
                                                    customer_ids: e.target.value.split(",").map((v) => v.trim()),
                                                })
                                            }
                                            className="mt-4 w-full border px-4 py-3 rounded-lg"
                                        />
                                    )}
                                </div>

                                {/* POINT LIMITS */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <input
                                        type="number"
                                        placeholder="Minimum points"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                min_points: Number(e.target.value),
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        placeholder="Max per transaction"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                max_per_transaction: Number(e.target.value),
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        placeholder="Max per user"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                max_per_user: Number(e.target.value),
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />

                                    <input
                                        type="number"
                                        placeholder="Time limit (days)"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                time_limit: Number(e.target.value),
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />
                                </div>

                                {/* DATE RANGE */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <input
                                        type="date"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                start_date: e.target.value,
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />

                                    <input
                                        type="date"
                                        onChange={(e) =>
                                            setRedemptionForm({
                                                ...redemptionForm,
                                                end_date: e.target.value,
                                            })
                                        }
                                        className="border px-4 py-3 rounded-lg"
                                    />
                                </div>

                                {/* TOGGLES */}
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            onChange={(e) =>
                                                setRedemptionForm({
                                                    ...redemptionForm,
                                                    weekend_only: e.target.checked,
                                                })
                                            }
                                        />
                                        Weekend only redemption
                                    </label>

                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            onChange={(e) =>
                                                setRedemptionForm({
                                                    ...redemptionForm,
                                                    double_vip: e.target.checked,
                                                })
                                            }
                                        />
                                        Double redemption for VIP
                                    </label>

                                    <label className="flex items-center gap-3">
                                        <input
                                            type="checkbox"
                                            onChange={(e) =>
                                                setRedemptionForm({
                                                    ...redemptionForm,
                                                    partial_allowed: e.target.checked,
                                                })
                                            }
                                        />
                                        Allow partial redemption
                                    </label>
                                </div>

                                {/* SAVE */}
                                <div className="flex justify-end">
                                    <button
                                        onClick={async () => {
                                            await programRewardsService.createRedemptionRule(redemptionForm);
                                            fetchRedemptionRules();
                                        }}
                                        className="px-8 py-3 bg-[#EC3186] text-white rounded-full"
                                    >
                                        Save Rules
                                    </button>
                                </div>
                            </div>

                            {/* ================= TABLE ================= */}
                            <div className="mt-10 bg-white rounded-xl shadow-sm p-6">
                                <h3 className="text-3xl font-semibold text-[#EC3186] mb-6">Existing Rules</h3>

                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-gray-700">
                                        <thead>
                                            <tr className="border-b text-[#EC3186] text-xl">
                                                <th className="text-left px-4 py-3">User Group</th>
                                                <th className="text-left px-4 py-3">Min Points</th>
                                                <th className="text-left px-4 py-3">Max/User</th>
                                                <th className="text-left px-4 py-3">Weekend</th>
                                                <th className="text-left px-4 py-3">Partial</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {redemptionRules.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center py-6">
                                                        No rules found
                                                    </td>
                                                </tr>
                                            ) : (
                                                redemptionRules.map((r) => (
                                                    <tr key={r.id} className="border-b last:border-none">
                                                        <td className="px-4 py-3 text-lg">{r.user_group}</td>
                                                        <td className="px-4 py-3 text-lg">{r.min_points}</td>
                                                        <td className="px-4 py-3 text-lg">{r.max_per_user}</td>
                                                        <td className="px-4 py-3 text-lg">{r.weekend_only ? "Yes" : "No"}</td>
                                                        <td className="px-4 py-3 text-lg">{r.partial_allowed ? "Yes" : "No"}</td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}


                </div>
            </main>
        </div>
    );
};

export default CreateRewards;
