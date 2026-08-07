import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Settings,
    Gift,
    AlertCircle,
    CheckCircle2,
    Info,
    PlusCircle,
} from "lucide-react";
import { LuTicketPercent } from "react-icons/lu";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import merchantStampsService from "../../services/merchantStampsService";
import { useToast } from "../../components/Toast/toastContext";


const TRIGGER_EVENTS = [
    { value: "purchase_completed", label: "Purchase Completed" },
    { value: "service_completed", label: "Service Completed" },
    { value: "visit_checkin", label: "Visit Check-in" },
    { value: "subscription_renewed", label: "Subscription Renewed" },
    { value: "referral_completed", label: "Referral Completed" },
    { value: "birthday_month", label: "Birthday Month" },
    { value: "survey_completed", label: "Survey Completed" }
];

const CONDITION_TYPES = [
    { value: "purchase_amount_at_least", label: "Purchase amount is at least" },
    { value: "service_price_at_least", label: "Service price is at least" },
    { value: "visit_count_exceeds", label: "Visit count exceeds" },
    { value: "user_tier_is", label: "User tier is" },
    { value: "session_duration_at_least", label: "Session duration is at least" }
];

const StampProgramRules = () => {

    const { programId } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [program, setProgram] = useState(null);
    const [loading, setLoading] = useState(false);
    const [originalVoucherIds, setOriginalVoucherIds] = useState([]);
    const today = new Date().toISOString().split("T")[0];

    const [autoRedeem, setAutoRedeem] = useState(false);
    const [conditions, setConditions] = useState([
        { type: "purchase_amount_at_least", value: "" }
    ]);

    const [programRules, setProgramRules] = useState([""]);
    const [redemptionRules, setRedemptionRules] = useState([""]);
    const [existingRuleId, setExistingRuleId] = useState(null);
    const [voucherRules, setVoucherRules] = useState([
        {
            voucher_name: "",
            description: "",
            discount_type: "",
            value: "",
            min_points_required: "",
            applicable_on: "All Products",
            expiration_date: "",
            max_usage_per_user: "",
        },
    ]);

    const [formData, setFormData] = useState({
        rule_name: "",
        loyalty_program_type: "stamps",
        trigger_event: "User makes a purchase",
        stamp_type: "Standard",
        stamps_to_issue: "",
        stamp_expiration_type: "Days after issuance",
        stamp_expiration_value: "",
        target_audience: {
            loyalty_tiers: [],
            event_types: [],
        },
        notification_failure_actions_attributes: [],
        point_redemption_attributes: {
            stamps_for_redemption: "",
            points_granted: "",
            point_type: "Standard Points",
            auto_redeem: false,
        },
    });

    /* ---------------- LOAD PROGRAM ---------------- */

    useEffect(() => {
        const fetchProgramFullConfig = async () => {
            try {
                setLoading(true);

                const response =
                    await merchantStampsService.getLoyaltyProgramFullConfig(programId);

                const data = response;

                console.log("📦 FULL CONFIG:", data);

                if (!data?.loyalty_program) {
                    throw new Error("Program not found");
                }

                // ✅ Set Program
                setProgram(data.loyalty_program);

                // ✅ Track existing rule ID
                if (data?.stamp_rules?.length > 0) {
                    const firstRule = data.stamp_rules[0];
                    setExistingRuleId(firstRule.id);
                }

                // ✅ Set voucher rules
                if (data?.voucher_rules?.length > 0) {
                    setVoucherRules(data.voucher_rules);
                }

                // ✅ Set form values
                if (data?.stamp_rules?.length > 0) {
                    const firstRule = data.stamp_rules[0];

                    setFormData(prev => ({
                        ...prev,
                        rule_name: firstRule.rule_name || "",
                        loyalty_program_type: firstRule.loyalty_program_type || "stamps",
                        trigger_event: firstRule.trigger_event || "user_makes_purchase",
                        stamp_type: firstRule.stamp_type || "Standard",
                        stamps_to_issue: firstRule.stamps_to_issue || "",
                    }));
                }

            } catch (error) {
                console.error("❌ Failed to load full config:", error.message);
                setProgram(null);
            } finally {
                setLoading(false);
            }
        };

        if (programId) {
            fetchProgramFullConfig();
        }
    }, [programId]);

    if (loading) {
        return <div className="p-10 text-black">Loading program...</div>;
    }

    if (!program) {
        return <div className="p-10 text-red-600">Program not found</div>;
    }

    /* ---------------- RULE HANDLERS ---------------- */

    const addProgramRule = () => setProgramRules([...programRules, ""]);
    const updateProgramRule = (index, value) => {
        const updated = [...programRules];
        updated[index] = value;
        setProgramRules(updated);
    };
    const removeProgramRule = (index) =>
        setProgramRules(programRules.filter((_, i) => i !== index));

    const addRedemptionRule = () =>
        setRedemptionRules([...redemptionRules, ""]);
    const updateRedemptionRule = (index, value) => {
        const updated = [...redemptionRules];
        updated[index] = value;
        setRedemptionRules(updated);
    };
    const removeRedemptionRule = (index) =>
        setRedemptionRules(redemptionRules.filter((_, i) => i !== index));

    const addCondition = () =>
        setConditions([...conditions, { type: "", value: "" }]);

    const addVoucherRule = () =>
        setVoucherRules([
            ...voucherRules,
            {
                voucher_name: "",
                description: "",
                discount_type: "",
                value: "",
                min_points_required: "",
                applicable_on: "All Products",
                expiration_date: "",
                max_usage_per_user: "",
            },
        ]);

    const updateVoucherRule = (index, key, value) => {
        const updated = [...voucherRules];
        updated[index] = { ...updated[index], [key]: value };
        setVoucherRules(updated);
    };

    const removeVoucherRule = (index) =>
        setVoucherRules(voucherRules.filter((_, i) => i !== index));

    const handleInputChange = (e, field) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    const handleSaveRules = async () => {
        try {
            setLoading(true);

            const currentUser = JSON.parse(localStorage.getItem("currentUser"));

            const cleanedUsageRules = programRules.filter(r => r.trim() !== "");
            const cleanedRedemptionRules = redemptionRules.filter(r => r.trim() !== "");

            const stampPayload = {
                loyalty_program_id: Number(programId),
                user_id: Number(currentUser.id),

                rule_name: formData.rule_name,
                loyalty_program_type: formData.loyalty_program_type,
                trigger_event: formData.trigger_event,
                stamp_type: formData.stamp_type?.toLowerCase(),
                stamps_to_issue: Number(formData.stamps_to_issue || 1),

                program_usage_rules: cleanedUsageRules,
                redemption_rules: cleanedRedemptionRules,

                condition_type: conditions[0]?.type,
                condition_value: conditions[0]?.value
                    ? Number(conditions[0].value)
                    : null,
            };

            if (existingRuleId) {
                await merchantStampsService.updateStampRule(existingRuleId, stampPayload);
            } else {
                await merchantStampsService.createStampRule(stampPayload);
            }

            showToast("Stamp Rules Saved Successfully!", "success");

            navigate("/stamp-rules");

        } catch (err) {
            console.warn("⚠️ API Error:", err.message);

            // 🔥 Fallback for 504
            if (err.message?.includes("504") || err.message?.includes("timeout")) {

                showToast(
                    "Rule saved but server response timed out. Refreshing rules...",
                    "warning"
                );

                navigate("/stamp-rules");
                return;
            }

            alert("❌ Failed to save stamp rules");

        } finally {
            setLoading(false);
        }
    };


    const handleSaveVoucherRules = async () => {
        try {
            const validVouchers = voucherRules.filter(
                (v) => v.voucher_name && v.discount_type && v.value
            );

            const currentIds = validVouchers
                .filter(v => v.id)
                .map(v => v.id);

            /* ---------------- CREATE / UPDATE ---------------- */

            const savePromises = validVouchers.map((voucher) => {

                const voucherPayload = {
                    voucher_name: voucher.voucher_name,
                    description: voucher.description,
                    discount_type: voucher.discount_type,
                    value: Number(voucher.value),
                    min_points_required: Number(voucher.min_points_required || 0),
                    applicable_on: voucher.applicable_on,
                    expiration_date: voucher.expiration_date,
                    max_usage_per_user: Number(voucher.max_usage_per_user || 1),
                };

                if (voucher.id) {
                    console.log("🔄 Updating voucher:", voucher.id);

                    return merchantStampsService.updateVoucherRule(
                        programId,
                        voucher.id,
                        voucherPayload
                    );
                }

                console.log("🆕 Creating voucher");

                return merchantStampsService.createVoucherRule(
                    programId,
                    voucherPayload
                );
            });

            /* ---------------- DELETE REMOVED ---------------- */

            const deletedIds = originalVoucherIds.filter(
                id => !currentIds.includes(id)
            );

            const deletePromises = deletedIds.map(id => {
                console.log("🗑 Deleting voucher:", id);
                return merchantStampsService.deleteVoucherRule(programId, id);
            });

            const responses = await Promise.all([...savePromises, ...deletePromises]);

            // 🔥 Extract message from first successful response
            const apiMessage =
                responses?.[0]?.data?.message ||
                responses?.[0]?.message ||
                "Voucher saved successfully";

            showToast(apiMessage, "success");

            console.log("✅ Voucher Sync Completed");

            console.log("✅ Voucher Sync Completed");

        } catch (error) {
            console.error("❌ Voucher Save Failed:", error.message);
            throw error;
        }
    };

    /* ---------------- SAVE RULES ---------------- */

    return (
        <div className="min-h-screen text-white font-sans pt-24 relative overflow-hidden">
            <main className="px-12 py-6 space-y-10 relative z-10">
                {/* Header */}
                <div className="border-b py-6 flex items-center justify-between">
                    {/* Left side: Heading + Description */}
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-2">
                            <Settings className="w-12 h-12 text-blue-600" />
                            Stamp Generation Rules Config (with Expiration & Failure Actions)
                        </h1>
                        <p className="text-gray-700 px-14 mt-2">
                            Define automated rules for generating stamps and redeeming them for loyalty points.
                        </p>
                    </div>

                    {/* Right side: Navigation Button */}
                    <div className="pr-8">
                        <NeonGradientButton
                            label="View Rules"
                            to="/stamp-rules"              // 👈 navigates to /stamp-rules
                            variant="pink"                 // or 'blue', 'purple', etc.
                            className="px-8 py-3 text-lg whitespace-nowrap"
                            rounded="full"
                        />
                    </div>
                </div>
                <section className=" mb-8 bg-gradient-to-br
                      from-pink-500
                      via-purple-700
                      to-blue-600
                      p-[1px]
                      rounded-[32px]
                      shadow-2xl
                      hover:shadow-purple-300/40
                      transition-all
                      duration-300
                    ">
                                    <div
                className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                   p-8
                        overflow-hidden
                    
                      "
              >
                    <h2 className="text-2xl font-bold text-gray-800">
                        Program Title: {program.program_title}
                    </h2>

                    <p className="text-gray-600 mt-2">
                        Program Description: {program.program_description}
                    </p>

                    <div className="mt-4 text-sm text-gray-500 space-y-1">
                        <p>Type: {program.program_type}</p>
                        <p>
                            Duration: {program.starts_at} → {program.ends_at}
                        </p>
                        <p>Status: {program.status}</p>
                    </div>
                    </div>
                </section>


                {/* Rule Builder */}
                <section>
                    <h2 className="text-4xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Gift className="w-10 h-10 text-orange-400" />
                        Rule Builder
                    </h2>


                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-800 text-xl font-medium mb-2">Rule Name</label>
                            <input
                                type="text"
                                value={formData.rule_name}
                                onChange={(e) => handleInputChange(e, "rule_name")}
                                placeholder="e.g., First Purchase Bonus"
                                className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-800 text-xl font-medium mb-2">
                                Loyalty Program Type
                            </label>

                            <select
                                value={formData.loyalty_program_type}
                                onChange={(e) => handleInputChange(e, "loyalty_program_type")}
                                className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            >
                                <option value="stamps">Stamp Based</option>
                                <option value="points">Points Based</option>
                                <option value="cashback">Cashback Based</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-800 text-xl font-medium mb-2">Trigger Event</label>
                            <select
                                value={formData.trigger_event}
                                onChange={(e) => handleInputChange(e, "trigger_event")}
                                className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            >
                                {TRIGGER_EVENTS.map(event => (
                                    <option key={event.value} value={event.value}>
                                        {event.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-800 text-xl font-medium mb-2">Stamp Type</label>
                            <select
                                value={formData.stamp_type}
                                onChange={(e) => handleInputChange(e, "stamp_type")}
                                className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            >
                                <option>Standard</option>
                                <option>Bonus</option>
                                <option>Limited Edition</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-800 text-xl font-medium mb-2">
                                Stamps to Issue
                            </label>
                            <input
                                type="number"
                                value={formData.stamps_to_issue}
                                onChange={(e) => handleInputChange(e, "stamps_to_issue")}
                                placeholder="e.g., 1"
                                className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                            />
                        </div>

                    </div>

                    {/* Conditions */}
                    <section>
                        <h2 className=" font-semibold text-3xl text-gray-800 mb- flex items-center gap-2 pt-8">
                            <Info className="w-10 h-10 text-blue-500" />
                            Conditions (Optional)
                        </h2>

                        {conditions.map((condition, index) => (
                            <div
                                key={index}
                                className="grid md:grid-cols-2 gap-6 items-center rounded-lg mb-3"
                            >
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">Condition Type</label>
                                    <select
                                        value={condition.type}
                                        onChange={(e) => {
                                            const updated = [...conditions];
                                            updated[index].type = e.target.value;
                                            setConditions(updated);
                                        }}
                                        className="w-full border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                                    >
                                        {CONDITION_TYPES.map(c => (
                                            <option key={c.value} value={c.value}>
                                                {c.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">Condition Value</label>
                                    <input
                                        type="text"
                                        value={condition.value}
                                        placeholder="e.g., 50"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        onChange={(e) => {
                                            const updated = [...conditions];
                                            updated[index].value = e.target.value;
                                            setConditions(updated);
                                        }}
                                    />
                                </div>
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={addCondition}
                            className="flex items-center gap-2 px-4 text-lg text-blue-600 hover:text-blue-800 font-medium"
                        >
                            <PlusCircle className="w-5 h-5" /> Add Condition
                        </button>
                    </section>

                    {/* Program Usage Rules */}
                    <section>
                        <h2 className="text-3xl font-semibold text-gray-800 mb-4 flex items-center gap-2 pt-8">
                            <Info className="w-8 h-8 text-blue-500" />
                            Program Usage Rules
                        </h2>

                        {programRules.map((rule, index) => (
                            <div key={index} className="flex gap-4 mb-3">
                                <input
                                    type="text"
                                    value={rule}
                                    placeholder="e.g., Valid only on Saturday & Sunday"
                                    onChange={(e) => updateProgramRule(index, e.target.value)}
                                    className="flex-1 border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeProgramRule(index)}
                                    className="text-red-600"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={addProgramRule}
                            className="flex items-center gap-2 text-blue-600 font-medium"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Add Rule
                        </button>
                    </section>

                    {/* Redemption Rules */}
                    <section>
                        <h2 className="text-3xl font-semibold text-gray-800 mb-4 flex items-center gap-2 pt-8">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                            Redemption Rules
                        </h2>

                        {redemptionRules.map((rule, index) => (
                            <div key={index} className="flex gap-4 mb-3">
                                <input
                                    type="text"
                                    value={rule}
                                    placeholder="e.g., Reward must be redeemed within 7 days"
                                    onChange={(e) => updateRedemptionRule(index, e.target.value)}
                                    className="flex-1 border rounded-lg px-4 py-2 text-black text-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeRedemptionRule(index)}
                                    className="text-red-600"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={addRedemptionRule}
                            className="flex items-center gap-2 text-green-600 font-medium"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Add Redemption Rule
                        </button>
                    </section>
                </section>

                {/* Voucher Rules */}
                <section>
                    <h2 className="text-3xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <LuTicketPercent className="w-10 h-10 text-purple-600" />
                        Voucher Rules
                    </h2>

                    {voucherRules.map((rule, index) => (
                        <details key={index} open className="rounded-2xl p-5 mb-5 shadow-sm">
                            <summary className="cursor-pointer text-xl font-semibold text-purple-700 flex justify-between items-center">
                                Voucher #{index + 1} —
                                <span className="text-gray-600 text-base">
                                    {rule.voucher_name || "Unnamed Voucher"}
                                </span>
                            </summary>

                            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mt-6">

                                {/* Voucher Name */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Voucher Name
                                    </label>
                                    <input
                                        type="text"
                                        value={rule.voucher_name}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "voucher_name", e.target.value)
                                        }
                                        placeholder="e.g., welcome10"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Description
                                    </label>
                                    <input
                                        type="text"
                                        value={rule.description}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "description", e.target.value)
                                        }
                                        placeholder="e.g., 10% off for new users"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                                {/* Discount Type */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Discount Type
                                    </label>
                                    <select
                                        value={rule.discount_type}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "discount_type", e.target.value)
                                        }
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    >
                                        <option value="">Select Type</option>
                                        <option value="percentage">Percentage</option>
                                        <option value="flat_amount">Flat Amount</option>
                                        <option value="free_shipping">Free Shipping</option>
                                    </select>
                                </div>

                                {/* Value */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Value
                                    </label>
                                    <input
                                        type="number"
                                        value={rule.value}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "value", e.target.value)
                                        }
                                        placeholder="e.g., 10"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                                {/* Min Points Required */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Min Points Required
                                    </label>
                                    <input
                                        type="number"
                                        value={rule.min_points_required}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "min_points_required", e.target.value)
                                        }
                                        placeholder="e.g., 899"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                                {/* Applicable On */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Applicable On
                                    </label>
                                    <select
                                        value={rule.applicable_on}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "applicable_on", e.target.value)
                                        }
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    >
                                        <option>All Products</option>
                                        <option>Drinks Only</option>
                                        <option>Bakery Items</option>
                                        <option>Snacks</option>
                                    </select>
                                </div>

                                {/* Expiration Date */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Expiration Date
                                    </label>
                                    <input
                                        type="date"
                                        value={rule.expiration_date}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "expiration_date", e.target.value)
                                        }
                                        min={today}   // 🔥 blocks backdate
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                                {/* Max Usage */}
                                <div>
                                    <label className="block text-gray-700 text-lg font-medium mb-2">
                                        Max Usage / Per User
                                    </label>
                                    <input
                                        type="number"
                                        value={rule.max_usage_per_user}
                                        onChange={(e) =>
                                            updateVoucherRule(index, "max_usage_per_user", e.target.value)
                                        }
                                        placeholder="e.g., 2"
                                        className="w-full border rounded-lg text-lg text-black px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                                    />
                                </div>

                            </div>

                            {/* Preview */}
                            <div className="bg-purple-100 border border-purple-300 rounded-lg p-4 mt-6 text-gray-700">
                                <strong>{rule.voucher_name || "Voucher Name"}</strong> —
                                {rule.discount_type || "Type"}: {rule.value || "0"}
                                <br />
                                Min Points: {rule.min_points_required || "N/A"} |
                                Expires: {rule.expiration_date || "No limit"} |
                                Max/user: {rule.max_usage_per_user || "N/A"}
                            </div>

                            <div >
                                <button
                                    type="button"
                                    onClick={() => removeVoucherRule(index)}
                                    className="text-red-600 hover:text-red-800 font-medium mt-4"
                                >
                                    Remove Rule
                                </button>
                                {/* Save Voucher Rules Button */}
                                <div className="flex justify-end mt-8">
                                    <NeonGradientButton
                                        onClick={handleSaveVoucherRules}
                                        label="Save Voucher"
                                        customColors={{
                                            from: "#7c3aed",
                                            via: "#9333ea",
                                            to: "#7c3aed",
                                            shadow: "#9333ea",
                                        }}
                                        className="px-6 py-3 text-lg"
                                    />
                                </div>
                            </div>
                        </details>
                    ))}

                    {/* Add Voucher */}
                    <button
                        type="button"
                        onClick={addVoucherRule}
                        className="flex items-center gap-2 px-4 text-lg text-purple-600 hover:text-purple-800 font-medium"
                    >
                        <PlusCircle className="w-5 h-5" /> Add Voucher Rule
                    </button>



                </section>




                {/* Save Button */}
                <div className="flex justify-end mt-8">
                    <NeonGradientButton
                        onClick={handleSaveRules}
                        label={loading ? "Saving..." : "Save Rules"}
                        disabled={loading}
                        customColors={{
                            from: "#ff7cb7ff",
                            via: "#EC3186",
                            to: "#ff7cb7ff",
                            shadow: "#EC3186",
                        }}
                        className="px-8 py-3 text-xl whitespace-nowrap"
                    />
                </div>
            </main>
        </div>
    );
};

export default StampProgramRules;