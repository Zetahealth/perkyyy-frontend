import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Settings,
    Gift,
    AlertCircle,
    CheckCircle2,
    Info,
    Trash2,
} from "lucide-react";
import { LuTicketPercent } from "react-icons/lu";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import merchantStampsService from "../../services/merchantStampsService";

const StampRuleDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [programData, setProgramData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedVoucher, setSelectedVoucher] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchRule = async () => {
        try {
            setLoading(true);

            const response =
                await merchantStampsService.getLoyaltyProgramFullConfig(id);

            const data = response?.data || response;

            console.log("📦 FULL CONFIG:", data);

            setProgramData(data);

        } catch (error) {
            console.error("❌ Failed to fetch rule:", error.message);
            alert("Error loading rule details");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchRule();
    }, [id]);

    const confirmDeleteVoucher = async () => {
        try {
            setDeleting(true);

            await merchantStampsService.deleteVoucherRule(
                programData.loyalty_program.id,
                selectedVoucher.id
            );

            // Remove from UI
            setProgramData((prev) => ({
                ...prev,
                voucher_rules: prev.voucher_rules.filter(
                    (v) => v.id !== selectedVoucher.id
                ),
            }));

            setDeleteModalOpen(false);
            setSelectedVoucher(null);

        } catch (error) {
            console.error("❌ Delete failed:", error.message);
            alert("Failed to delete voucher");
        } finally {
            setDeleting(false);
        }
    };

    const handleDeleteVoucher = async (voucherId) => {
        try {
            const confirmDelete = window.confirm(
                "Are you sure you want to delete this voucher?"
            );

            if (!confirmDelete) return;

            await merchantStampsService.deleteVoucherRule(
                programData.loyalty_program.id,
                voucherId
            );

            // ✅ Remove from UI immediately
            setProgramData((prev) => ({
                ...prev,
                voucher_rules: prev.voucher_rules.filter(
                    (v) => v.id !== voucherId
                ),
            }));

            console.log("✅ Voucher deleted successfully");

        } catch (error) {
            console.error("❌ Delete failed:", error.message);
            alert("Failed to delete voucher");
        }
    };

    if (loading)
        return (
            <div className="text-center mt-20 text-lg text-gray-800">
                Loading rule details...
            </div>
        );

    if (!programData)
        return (
            <div className="text-center mt-20 text-lg text-red-600">
                No rule found.
            </div>
        );

    return (
        <div className="min-h-screen  text-white font-sans pt-24 relative overflow-hidden">
            <main className="px-12 py-6 space-y-10 relative z-10">
                {/* Header */}
                <div className="border-b py-6 flex items-center justify-between mb-10">

                    <div>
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
                            Stamp Rule Details
                        </h1>
                        <p className="text-xl text-gray-600 mt-3">
                            Review loyalty program configuration, stamp rules and voucher settings.
                        </p>
                    </div>

                    <NeonGradientButton
                        label="Generate stamp"
                        to={`/stamp-card/${programData.loyalty_program.id}`}
                        className="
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
                                    "
                        rounded="full"
                    />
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
                                    p-8
                                    "
                    >
                        <section>
                            <h2 className="text-3xl font-bold text-[#1e1b4b] mb-6">
                                Loyalty Program Details
                            </h2>

                            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 text-lg text-gray-800">
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                >
                                    <p><strong>Program Title:</strong> {programData.loyalty_program.program_title}</p></div>
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                ><p><strong>Description:</strong> {programData.loyalty_program.program_description}</p></div>
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                > <p><strong>Program Type:</strong> {programData.loyalty_program.program_type}</p></div>
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                ><p><strong>Status:</strong> {programData.loyalty_program.status}</p></div>
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                > <p><strong>Starts At:</strong> {programData.loyalty_program.starts_at}</p></div>
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-2xl
                                    p-4
                                    "
                                >  <p><strong>Ends At:</strong> {programData.loyalty_program.ends_at}</p></div>
                            </div>
                        </section>
                    </div>
                </div>
                {/* Rule Builder Section */}
                <div
                    className="
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    p-[1px]
                                    rounded-3xl
                                    shadow-2xl
                                    mb-8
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
                        <section>
                            <h2 className="text-4xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <div
                                    className="
                                    w-14
                                    h-14
                                    rounded-2xl
                                    bg-gradient-to-br
                                    from-orange-400
                                    to-pink-500
                                    flex
                                    items-center
                                    justify-center
                                    "
                                >
                                    <Gift className="text-white w-7 h-7" />
                                </div>
                                Rule Builder
                            </h2>

                            {programData.stamp_rules?.map((rule, index) => (
                                <section key={rule.id} className="mt-10">
                                    <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                                        Stamp Rule #{index + 1}
                                    </h2>

                                    <div className="grid md:grid-cols-2 gap-6 text-lg text-gray-800">
                                        <p><strong>Rule Name:</strong> {rule.rule_name}</p>
                                        <p><strong>Trigger Event:</strong> {rule.trigger_event}</p>
                                        <p><strong>Stamp Type:</strong> {rule.stamp_type}</p>
                                        <p><strong>Stamps to Issue:</strong> {rule.stamps_to_issue}</p>
                                    </div>
                                    {/* ================= RULE DETAILS ================= */}
                                    <section className="mt-8 space-y-8">

                                        {/* 🟡 Program Usage Rules */}
                                        <div className="bg-white rounded-2xl shadow-md p-6">

                                            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-3">
                                                <Info className="w-6 h-6 text-blue-600" />
                                                Program Usage Rules
                                            </h2>

                                            {rule.program_usage_rules?.length > 0 ? (
                                                <div className="space-y-2">
                                                    {rule.program_usage_rules.map((u, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-start gap-2 text-black text-base"
                                                        >
                                                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                                                            <span>{u}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-gray-500">No usage rules defined.</p>
                                            )}
                                        </div>

                                        {/* 🟢 Redemption Rules */}
                                        <div className="bg-white rounded-2xl shadow-md p-6">

                                            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-3">
                                                <Gift className="w-6 h-6 text-orange-500" />
                                                Redemption Rules
                                            </h2>

                                            {rule.redemption_rules?.length > 0 ? (
                                                <div className="space-y-2">
                                                    {rule.redemption_rules.map((r, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-start gap-2 text-black text-base"
                                                        >
                                                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-1" />
                                                            <span>{r}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-gray-500">No redemption rules defined.</p>
                                            )}
                                        </div>

                                        {/* 🔵 Conditions */}
                                        <div className="bg-white rounded-2xl shadow-md p-6">

                                            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-3">
                                                <AlertCircle className="w-6 h-6 text-red-500" />
                                                Conditions
                                            </h2>

                                            {rule.conditions?.length > 0 ? (
                                                <div className="space-y-2">
                                                    {rule.conditions.map((c, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-start gap-2 text-black text-base"
                                                        >
                                                            <CheckCircle2 className="w-5 h-5 text-blue-500 mt-1" />
                                                            <span>
                                                                {c.condition_type.replaceAll("_", " ")} — {c.condition_value}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-gray-500">No conditions applied.</p>
                                            )}
                                        </div>

                                    </section>

                                </section>
                            ))}
                        </section>
                    </div>
                </div>

                {/* 🎯 Target Audience */}
                {/* <section>
                                                        <h2 className="text-3xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                                            <Info className="w-10 h-10 text-red-500" />
                                                            Target Audience & Trigger Context
                                                        </h2>

                                                        <div className="grid md:grid-cols-2 gap-6 text-lg text-gray-800">
                                                            <p>
                                                                <strong>Loyalty Tiers:</strong>{" "}
                                                                {rule.target_audience?.loyalty_tiers?.join(", ") || "N/A"}
                                                            </p>
                                                            <p>
                                                                <strong>Event Types:</strong>{" "}
                                                                {rule.target_audience?.event_types?.join(", ") || "N/A"}
                                                            </p>
                                                        </div>
                                                    </section> */}


                {/* 🎟️ Voucher Rules */}
                {programData.voucher_rules?.length > 0 && (
                    <section className="mt-10">
                        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
                            Voucher Rules
                        </h2>

                        {programData.voucher_rules.map((v, index) => (
                            <div
                                key={v.id}
                                className="
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    p-[1px]
                                    rounded-3xl
                                    shadow-xl
                                    mb-6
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
                                    {/* Delete Button */}
                                    <button
                                        onClick={() => {
                                            setSelectedVoucher(v);
                                            setDeleteModalOpen(true);
                                        }}
                                        className="flex absolute top-4 right-4 text-red-600 hover:text-red-800"
                                    >
                                        <Trash2 /> Delete
                                    </button>

                                    <h3 className="text-xl font-semibold text-purple-700 mb-3">
                                        Voucher #{index + 1}: {v.voucher_name}
                                    </h3>

                                    <div className="grid md:grid-cols-2 gap-4 text-base">
                                        <p><strong>Description:</strong> {v.description}</p>
                                        <p><strong>Discount Type:</strong> {v.discount_type}</p>
                                        <p><strong>Value:</strong> {v.value}</p>
                                        <p><strong>Min Points:</strong> {v.min_points_required}</p>
                                        <p><strong>Applicable On:</strong> {v.applicable_on}</p>
                                        <p><strong>Expires:</strong> {v.expiration_date || "N/A"}</p>
                                        <p><strong>Max/User:</strong> {v.max_usage_per_user}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {/* ✏️ Edit Button */}
                <div className="flex justify-end mt-8">
                    <NeonGradientButton
                        label=" Edit This Rule"
                        onClick={() => navigate(`/program-rules/${programData.loyalty_program.id}`)}
                        customColors={{
                            from: "#ff7cb7ff",
                            via: "#EC3186",
                            to: "#ff7cb7ff",
                            shadow: "#EC3186",
                        }}
                        className="px-10 py-4 text-xl"
                        rounded="full"
                    />
                </div>

            </main>
            {deleteModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 w-[400px] shadow-xl">

                        <h2 className="text-xl font-semibold text-gray-800 mb-4">
                            Confirm Delete
                        </h2>

                        <p className=" text-xl text-gray-600 mb-6">
                            Are you sure you want to delete voucher{" "}
                            <span className="font-semibold text-red-600">
                                : {selectedVoucher?.voucher_name}
                            </span>?
                        </p>

                        <div className="flex justify-end gap-4">

                            <button
                                onClick={() => {
                                    setDeleteModalOpen(false);
                                    setSelectedVoucher(null);
                                }}
                                className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={confirmDeleteVoucher}
                                disabled={deleting}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Delete"}
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StampRuleDetails;


// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//     Settings,
//     Gift,
//     AlertCircle,
//     CheckCircle2,
//     Info,
// } from "lucide-react";
// import { LuTicketPercent } from "react-icons/lu";
// import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";

// const StampRuleDetails = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [program, setProgram] = useState(null);
//     const [loading, setLoading] = useState(true);

//     const safe = (val) =>
//         val === null || val === undefined || val === ""
//             ? "null"
//             : val;

//     useEffect(() => {
//         try {
//             const stored =
//                 JSON.parse(localStorage.getItem("merchant_programs")) || [];

//             const found = stored.find(
//                 (p) => String(p.id) === String(id)
//             );

//             setProgram(found || null);
//         } catch (err) {
//             console.error("Error reading localStorage:", err);
//             setProgram(null);
//         } finally {
//             setLoading(false);
//         }
//     }, [id]);

//     if (loading)
//         return (
//             <div className="text-center mt-20 text-lg text-gray-800">
//                 Loading program details...
//             </div>
//         );

//     if (!program)
//         return (
//             <div className="text-center mt-20 text-lg text-red-600">
//                 No program found.
//             </div>
//         );

//     return (
//         <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-24 relative overflow-hidden">
//             <main className="px-12 py-6 space-y-10 relative z-10">

//                 {/* ================= PROGRAM HEADER ================= */}
//                 <div className="flex  items-center justify-between border-b py-6">
//                     <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-2">
//                         <Settings className="w-12 h-12 text-blue-600" />
//                         Program Details
//                     </h1>
//                     <div className="flex gap-4">
//                         <NeonGradientButton
//                             label="Edit Rules"
//                             to={`/program-rules/${id}`}
//                             customColors={{
//                                 from: "#ff7cb7ff",
//                                 via: "#EC3186",
//                                 to: "#ff7cb7ff",
//                                 shadow: "#EC3186",
//                             }}
//                             className="px-8 py-3 text-lg whitespace-nowrap"
//                             rounded="full"
//                         />
//                         <NeonGradientButton
//                             label="Generate stamp"
//                             to={`/stamp-card/${id}`}
//                             customColors={{
//                                 from: "#ff7cb7ff",
//                                 via: "#EC3186",
//                                 to: "#ff7cb7ff",
//                                 shadow: "#EC3186",
//                             }}
//                             className="px-8 py-3 text-lg whitespace-nowrap"
//                             rounded="full"
//                         />
//                     </div>
//                 </div>

//                 {/* ================= PROGRAM BASIC DETAILS ================= */}
//                 <section className="text-gray-800 grid md:grid-cols-2 gap-6 text-lg">
//                     <p><strong>ID:</strong> {safe(program.id)}</p>
//                     <p><strong>Program Title:</strong> {safe(program.program_title)}</p>
//                     <p><strong>Program Type:</strong> {safe(program.program_type)}</p>
//                     <p><strong>Status:</strong> {safe(program.status)}</p>
//                     <p><strong>Description:</strong> {safe(program.description)}</p>
//                     <p><strong>Created At:</strong> {safe(program.created_at)}</p>
//                     <p><strong>Starts At:</strong> {safe(program.starts_at)}</p>
//                     <p><strong>Ends At:</strong> {safe(program.ends_at)}</p>
//                 </section>

//                 {/* ================= USAGE RULES ================= */}
//                 <section>
//                     <h2 className="text-3xl font-semibold text-gray-800 mb-4">
//                         Usage Rules
//                     </h2>
//                     {(program.usage_rules || []).length > 0
//                         ? program.usage_rules.map((u, i) => (
//                             <p key={i} className="text-gray-800">
//                                 {safe(u)}
//                             </p>
//                         ))
//                         : <p className="text-gray-800">null</p>}
//                 </section>

//                 {/* ================= REDEMPTION RULES ================= */}
//                 <section>
//                     <h2 className="text-3xl font-semibold text-gray-800 mb-4">
//                         Redemption Rules
//                     </h2>
//                     {(program.redemption_rules || []).length > 0
//                         ? program.redemption_rules.map((r, i) => (
//                             <p key={i} className="text-gray-800">
//                                 {safe(r)}
//                             </p>
//                         ))
//                         : <p className="text-gray-800">null</p>}
//                 </section>

//                 {/* ================= AUTOMATION RULES ================= */}
//                 {(program.automation_rules || []).map((rule) => (
//                     <section key={rule.id}>
//                         <h2 className="text-3xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
//                             <Gift className="w-10 h-10 text-orange-400" />
//                             Automation Rule
//                         </h2>

//                         <div className="grid md:grid-cols-2 gap-6 text-lg text-gray-800">
//                             <p><strong>Rule ID:</strong> {safe(rule.id)}</p>
//                             <p><strong>Rule Name:</strong> {safe(rule.rule_name)}</p>
//                             <p><strong>Loyalty Program Type:</strong> {safe(rule.loyalty_program_type)}</p>
//                             <p><strong>Trigger Event:</strong> {safe(rule.trigger_event)}</p>
//                             <p><strong>Stamp Type:</strong> {safe(rule.stamp_type)}</p>
//                             <p><strong>Stamps to Issue:</strong> {safe(rule.stamps_to_issue)}</p>
//                             <p><strong>Stamp Expiration Type:</strong> {safe(rule.stamp_expiration_type)}</p>
//                             <p><strong>Stamp Expiration Value:</strong> {safe(rule.stamp_expiration_value)}</p>
//                             <p><strong>Created At:</strong> {safe(rule.created_at)}</p>
//                         </div>

//                         {/* CONDITIONS */}
//                         <h3 className="text-xl font-semibold mt-6 text-gray-800">Conditions</h3>
//                         {(rule.conditions || []).length > 0
//                             ? rule.conditions.map((c, i) => (
//                                 <p key={i} className="text-gray-800">
//                                     Type: {safe(c.type)} | Value: {safe(c.value)}
//                                 </p>
//                             ))
//                             : <p className="text-gray-800">null</p>}

//                         {/* POINT REDEMPTION */}
//                         <h3 className="text-xl font-semibold mt-6 text-gray-800">Point Redemption</h3>
//                         <div className="text-gray-800">
//                             <p><strong>Auto Redeem:</strong> {safe(rule.point_redemption?.auto_redeem)}</p>
//                             <p><strong>Stamps for Redemption:</strong> {safe(rule.point_redemption?.stamps_for_redemption)}</p>
//                             <p><strong>Points Granted:</strong> {safe(rule.point_redemption?.points_granted)}</p>
//                             <p><strong>Point Type:</strong> {safe(rule.point_redemption?.point_type)}</p>
//                         </div>

//                         {/* VOUCHERS */}
//                         <h3 className="text-xl font-semibold mt-6 text-gray-800 flex items-center gap-2">
//                             <LuTicketPercent className="w-6 h-6 text-purple-600" />
//                             Voucher Rules
//                         </h3>

//                         {(rule.voucher_rules || []).length > 0
//                             ? rule.voucher_rules.map((v, i) => (
//                                 <div key={i} className="border border-purple-300 bg-purple-50 rounded-lg p-5 mb-5 text-gray-800">
//                                     <p><strong>Voucher Name:</strong> {safe(v.voucher_name)}</p>
//                                     <p><strong>Description:</strong> {safe(v.description)}</p>
//                                     <p><strong>Discount Type:</strong> {safe(v.discount_type)}</p>
//                                     <p><strong>Value:</strong> {safe(v.value)}</p>
//                                     <p><strong>Min Points Required:</strong> {safe(v.min_points_required)}</p>
//                                     <p><strong>Applicable On:</strong> {safe(v.applicable_on)}</p>
//                                     <p><strong>Expiration Date:</strong> {safe(v.expiration_date)}</p>
//                                     <p><strong>Max Usage Per User:</strong> {safe(v.max_usage_per_user)}</p>
//                                 </div>
//                             ))
//                             : <p className="text-gray-800">null</p>}
//                     </section>
//                 ))}

//                 {/* ================= STAMP CARDS ================= */}
//                 <section>
//                     <h2 className="text-3xl font-semibold text-gray-800 mb-4">
//                         Stamp Cards
//                     </h2>

//                     {(program.stamp_cards || []).length > 0
//                         ? program.stamp_cards.map((card) => (
//                             <div key={card.id} className="border bg-white text-gray-800 rounded-lg p-5 mb-4">
//                                 <p><strong>ID:</strong> {safe(card.id)}</p>
//                                 <p><strong>Title:</strong> {safe(card.title)}</p>
//                                 <p><strong>Stamp Code:</strong> {safe(card.stamp_code)}</p>
//                                 <p><strong>Template:</strong> {safe(card.template)}</p>
//                                 <p><strong>Total Units:</strong> {safe(card.total_units)}</p>
//                                 <p><strong>Required Stamps:</strong> {safe(card.required_stamps)}</p>
//                                 <p><strong>Min Purchase Amount:</strong> {safe(card.min_purchase_amount)}</p>
//                                 <p><strong>Starts At:</strong> {safe(card.starts_at)}</p>
//                                 <p><strong>Expiry Date:</strong> {safe(card.expiry_date)}</p>
//                                 <p><strong>Status:</strong> {safe(card.status)}</p>
//                                 <p><strong>Reward Title:</strong> {safe(card.reward_title)}</p>
//                                 <p><strong>Reward Description:</strong> {safe(card.reward_description)}</p>
//                                 <p><strong>Reward Type:</strong> {safe(card.reward_type)}</p>
//                                 <p><strong>Reward Value:</strong> {safe(card.reward_value)}</p>

//                                 <p><strong>Image:</strong></p>
//                                 {card.image
//                                     ? <img src={card.image} alt="stamp" className="w-40 mt-2" />
//                                     : <p>null</p>}

//                                 <p><strong>Usage Rules:</strong></p>
//                                 {(card.usage_rules || []).length > 0
//                                     ? card.usage_rules.map((u, i) => (
//                                         <p key={i}>{safe(u)}</p>
//                                     ))
//                                     : <p>null</p>}
//                             </div>
//                         ))
//                         : <p className="text-gray-800">null</p>}
//                 </section>

//             </main>
//         </div>
//     );
// };

// export default StampRuleDetails;