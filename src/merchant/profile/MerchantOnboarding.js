import React, { useState, useEffect } from "react";
import { CheckCircle, ChevronRight } from "lucide-react";
import BankAccountSetup from "./BankAccountSetup";
import DocumentVerification from "./DocumentVerification";
import FinalReviewSubmit from "./FinalReviewSubmit";
import BusinessProfileSetup from "./BusinessProfileSetup";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService"

const MerchantOnboarding = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [businessSize, setBusinessSize] = useState("Solo");
    const [activeTab, setActiveTab] = useState("onboarding");
    const [countries, setCountries] = useState([]);
    const [timezones, setTimezones] = useState([]);

    const [verificationStep, setVerificationStep] = useState(3);


    const [formData, setFormData] = useState({
        name: "",
        industry_option: "",
        business_size: "Solo",
        country: "",
        currency: "",
        time_zone: "",
        gstin: "",
    });

    const [loading, setLoading] = useState(false);


    const getCurrentUserId = () => {
        try {
            const user = JSON.parse(
                localStorage.getItem("currentUser") || "{}"
            );

            console.log("👤 [Onboarding] currentUser from localStorage:", user);

            return user?.id || null;
        } catch (err) {
            console.error("❌ [Onboarding] Failed to parse currentUser", err);
            return null;
        }
    };

    useEffect(() => {
        const loadExistingBusiness = async () => {
            try {
                const user = JSON.parse(localStorage.getItem("currentUser") || "{}");

                const businessId =
                    user?.business_id || localStorage.getItem("businessId");

                if (!businessId) return;

                const res =
                    await merchantBusinessSetupService.getBusinessDetails(businessId);

                const business = res?.business;
                if (!business) return;

                console.log("✅ Prefilling:", business);

                setFormData({
                    name: business.name || "",
                    industry_option: business.industry_option || "",
                    business_size: business.business_size || "Solo",
                    country: business.country || "",
                    currency: business.currency || "",
                    time_zone: business.time_zone || "",
                    gstin: business.gstin || "",
                });

                setBusinessSize(business.business_size || "Solo");

                // 🔥 LOAD TIMEZONES
                if (business.country && countries.length > 0) {
                    const selectedCountry = countries.find(
                        (c) => c.name === business.country
                    );

                    if (selectedCountry) {
                        const tzRes =
                            await merchantBusinessSetupService.getTimezonesByCountry(
                                selectedCountry.code
                            );

                        setTimezones(tzRes?.timezones || []);
                    }
                }

            } catch (err) {
                console.error("❌ Prefill failed:", err);
            }
        };

        if (countries.length > 0) {
            loadExistingBusiness();
        }
    }, [countries]);

    const handleOnboardingSubmit = async () => {
        try {
            setLoading(true);

            const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
            const userId = getCurrentUserId();

            if (!userId) {
                alert("User session expired. Please login again.");
                return;
            }

            const payload = {
                business: {
                    user_id: userId,
                    ...formData,
                },
            };

            const response =
                await merchantBusinessSetupService.onboardBusiness(payload);

            if (response?.status === "error") {
                alert(response.errors?.join(", "));
                return;
            }

            console.log("✅ Onboarding Success:", response);

            if (response?.business?.id) {
                localStorage.setItem("businessId", response.business.id);
            }

            setActiveTab("bank-account");

        } catch (error) {
            console.error("Onboarding Failed:", error);
            alert("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        const loadCountries = async () => {
            try {
                const res = await merchantBusinessSetupService.getCountries();

                setCountries(res || []);
            } catch (err) {
                console.error("Failed loading countries", err);
            }
        };

        loadCountries();
    }, []);

    const handleCountryChange = async (countryCode, currency, countryName) => {

        handleChange("country", countryName);
        handleChange("currency", currency);

        try {
            const res =
                await merchantBusinessSetupService.getTimezonesByCountry(countryCode);

            setTimezones(res?.timezones || []);
        } catch (err) {
            console.error("Failed loading timezones", err);
        }
    };


    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };


    const handleEditSection = (section) => {
        console.log("✏️ Edit clicked for:", section);

        if (section === "business") {
            setActiveTab("onboarding");
        }

        if (section === "bank") {
            setActiveTab("bank-account");
        }

        if (section === "documents") {
            setActiveTab("verification");
            setVerificationStep(3);
        }
    };


    /* =========================
       STEP 1: BUSINESS IDENTITY
    ========================== */

    return (
        <>
            <div className="min-h-screen  flex  justify-center px-4 py-10">
                <div className="w-full max-w-8xl p-8 text-black mt-20">


                    {/* Header */}
                    <h1 className="text-5xl font-bold text-[#1e1b4b] mb-2">
                        Business Identity
                    </h1>

                    <p className="text-xl text-gray-600">
                        Configure your business profile for compliance and regional settings.
                    </p>

                    {/* Tabs */}
                    <div className="flex gap-10 border-b-2 border-white mb-10 pt-4">
                        {[
                            { key: "onboarding", label: "Onboarding" },
                            { key: "bank-account", label: "Bank Account" },
                            { key: "verification", label: "Verification" },
                            { key: "security", label: "Security" },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`pb-4 text-2xl font-semibold transition relative
        ${activeTab === tab.key
                                        ? "text-[#001e5aff]  bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white rounded-t-xl p-2"
                                        : "text-[#1e1b4b] hover:bg-white  rounded-t-xl px-2"
                                    }
      `}
                            >
                                {/* ? "text-[#001e5aff] border-b-4 border-[#001e5aff] bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white rounded-t-xl"
                                : "text-[#1e1b4b] hover:bg-purple-50  rounded-t-xl" */}
                                {tab.label}

                                {activeTab === tab.key && (
                                    <span className="absolute left-0 -bottom-[2px] w-full h-[3px] bg-[#EC3186] rounded-full" />
                                )}
                            </button>
                        ))}
                    </div>


                    {/* Progress */}
                    {/* <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-[#093A66]">
                            Onboarding Progress
                        </span>
                        <span className="text-sm font-semibold text-pink-600">
                            40% Complete
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-pink-600 h-2 rounded-full w-[40%]" />
                    </div>
                </div>
                 */}
                    {activeTab === "onboarding" && (
                        <>
                            {/* Basic Information */}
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
                                    <section className="mb-8">
                                        <h2 className="text-2xl font-semibold text-[#093A66] mb-4">
                                            Basic Information
                                        </h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-lg font-medium text-gray-700 mb-1">
                                                    Legal Business Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => handleChange("name", e.target.value)}
                                                    className="w-full rounded-md border border-gray-300 px-4 py-2"
                                                />

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Must match your official registration documents.
                                                </p>
                                            </div>

                                            <div>
                                                <label className="block text-lg font-medium text-black mb-1">
                                                    Industry / Business Type
                                                </label>
                                                <select
                                                    value={formData.industry_option}
                                                    onChange={(e) => handleChange("industry_option", e.target.value)}
                                                    className="w-full rounded-md border border-gray-300 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500">
                                                    <option>Select industry</option>
                                                    <option>Retail</option>
                                                    <option>Food & Beverage</option>
                                                    <option>Services</option>
                                                    <option>Restaurant</option>
                                                    <option>Cafe</option>
                                                    <option>Salon</option>
                                                    <option>Gym</option>
                                                    <option>Hospital</option>
                                                    <option>Pharmacy</option>
                                                    <option>Supermarket</option>
                                                    <option>Electronics</option>
                                                    <option>Clothing</option>
                                                </select>
                                            </div>
                                        </div>
                                    </section>

                                    {/* Business Size */}
                                    <section className="mb-8">
                                        <h2 className="text-lg font-semibold text-[#093A66] mb-4">
                                            Business Size
                                        </h2>

                                        <div className="grid grid-cols-1 sm:grid-cols-3 text-white text-lg gap-4">
                                            {["Solo", "SME", "Enterprise"].map((size) => (
                                                <button
                                                    key={size}
                                                    onClick={() => {
                                                        setBusinessSize(size);
                                                        handleChange("business_size", size);
                                                    }}

                                                    className={`rounded-xl border-2 p-5 flex flex-col items-center justify-center transition-all
                                        ${businessSize === size
                                                            ? "border-pink-600 bg-pink-50 text-pink-700"
                                                            : "border-purple-700 hover:border-pink-500 text-[#093A66]"
                                                        }`}
                                                >
                                                    {businessSize === size && (
                                                        <CheckCircle className="w-5 h-5 mb-2 text-pink-600" />
                                                    )}
                                                    <span className="font-semibold">{size}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </section>

                                    {/* Regional Settings */}
                                    <section className="mb-8">
                                        <h2 className="text-xl font-semibold text-[#093A66] mb-4">
                                            Regional Settings
                                        </h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-lg font-medium text-gray-700 mb-1">
                                                    Country & Currency
                                                </label>
                                                <select
                                                    value={formData.country}
                                                    onChange={(e) => {
                                                        const selectedCountry = countries.find(
                                                            (c) => c.name === e.target.value
                                                        );

                                                        if (!selectedCountry) return;

                                                        handleCountryChange(
                                                            selectedCountry.code,
                                                            selectedCountry.currency,
                                                            selectedCountry.name
                                                        );
                                                    }}
                                                    className="w-full rounded-md border border-gray-300 px-4 py-2 bg-white"
                                                >
                                                    <option value="">Select Country</option>

                                                    {countries.map((country) => (
                                                        <option key={country.code} value={country.name}>
                                                            {country.name} ({country.currency})
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-lg font-medium text-gray-700 mb-1">
                                                    Time Zone
                                                </label>

                                                <select
                                                    value={formData.time_zone}
                                                    onChange={(e) => handleChange("time_zone", e.target.value)}
                                                    className="w-full rounded-md border border-gray-300 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                                                >
                                                    <option value="">Select Timezone</option>

                                                    {timezones.map((tz) => (
                                                        <option key={tz.identifier} value={tz.identifier}>
                                                            {tz.display}
                                                        </option>
                                                    ))}
                                                </select>


                                            </div>
                                        </div>
                                    </section>

                                    {/* Financial Info */}
                                    <section className="mb-10">
                                        <h2 className="text-lg font-semibold text-[#093A66] mb-4">
                                            Financial Information
                                        </h2>

                                        <div className="max-w-md">
                                            <label className="block text-lg font-medium text-gray-700 mb-1">
                                                Tax ID / GST Number
                                            </label>
                                            <input
                                                value={formData.gstin}
                                                onChange={(e) => handleChange("gstin", e.target.value)}

                                                type="text"
                                                placeholder="XX-XXXXXXX"
                                                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                            />
                                            <p className="text-sm text-gray-500 mt-1">
                                                Securely stored and used for compliance only.
                                            </p>
                                        </div>
                                    </section>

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
                                    {/* Progress */}
                                    <div className="mb-10">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-lg font-semibold text-[#093A66]">
                                                Onboarding Progress
                                            </span>
                                            <span className="text-sm font-semibold text-pink-600">
                                                25% Complete
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div className="bg-pink-600 h-2 rounded-full w-[25%]" />
                                        </div>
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
                                    <h1 className="text-4xl font-bold text-[#093A66] mb-2">
                                        Business Verification
                                    </h1>
                                    <p className="text-gray-600 mb-8">
                                        Let’s confirm your business details to get your account ready for payments.
                                    </p>

                                    {/* Summary */}
                                    <div className="bg-white border border-gray-200 rounded-2xl mb-8">
                                        <div className="flex justify-between items-center p-6 ">
                                            <h2 className="text-2xl font-semibold text-[#093A66]">
                                                Business Identity Summary
                                            </h2>

                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
                                            <div>
                                                <p className="text-lg pl-4 text-gray-500">BUSINESS NAME</p>
                                                <p className="text-xl  font-semibold">{formData.name || "-"}</p>
                                            </div>
                                            <div>
                                                <p className="text-lg text-center text-gray-500">INDUSTRY</p>
                                                <p className="text-xl text-center font-semibold"> {formData.industry_option || "-"}</p>
                                            </div>
                                            <div>
                                                <p className="text-lg text-center text-gray-500">BUSINESS SIZE</p>
                                                <p className="text-xl text-center font-semibold">{formData.business_size}</p>
                                            </div>
                                        </div>
                                        <div className="flex justify-between rounded-2xl items-center bg-gray-100  p-4">
                                            <h2 className="text-xl font-semibold text-gray-500">
                                                is this Information correct? you can update it in settings later
                                            </h2>

                                            <button
                                                onClick={() => setCurrentStep(1)}
                                                className="text-pink-600 font-medium hover:underline"
                                            >
                                                Edit Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Checklist */}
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
                                    <h2 className="text-3xl font-semibold text-[#093A66] mb-4">
                                        Next Steps: Document Checklist
                                    </h2>

                                    <p className="text-gray-600 mb-8">
                                        To complete your verification, please ensure you have the following documents ready for the next step:
                                    </p>

                                    {[
                                        {
                                            title: "Proof of Business Registration",
                                            description: "Articles of Incorporation or Business License",
                                        },
                                        {
                                            title: "Bank Statement",
                                            description: "Official statement from the last 3 months",
                                        },
                                        {
                                            title: "Identity Verification",
                                            description: "Government-issued ID of the primary business owner",
                                        },
                                    ].map((item) => (
                                        <div key={item.title} className="flex gap-4 mb-5">
                                            <CheckCircle className="text-pink-600 w-6 h-6 mt-1 flex-shrink-0" />

                                            <div>
                                                <p className="font-semibold text-[#093A66]">
                                                    {item.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            {/* CTA */}
                            <div className="flex justify-end gap-4">
                                {/* Actions */}

                                {/* <button className="text-gray-600 font-medium hover:underline">
                                    Save Draft
                                </button> */}

                                {/* <button
                            onClick={() => setCurrentStep(2)}
                            className="bg-pink-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-pink-700"
                        >
                            Save & Continue →
                        </button> */}


                                <button
                                    onClick={handleOnboardingSubmit}
                                    disabled={loading}
                                    className="flex items-center gap-2 bg-pink-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-pink-700 disabled:opacity-50"
                                >
                                    {loading ? "Submitting..." : "Save & Continue"}
                                    <ChevronRight />
                                </button>

                            </div>
                        </>
                    )}

                    {activeTab === "bank-account" && (
                        <div className="text-gray-500 text-xl ">
                            <BankAccountSetup
                                onNext={() => setActiveTab("verification")}
                            />
                        </div>
                    )}


                    {activeTab === "verification" && (
                        <>
                            {verificationStep === 3 && (
                                <DocumentVerification
                                    onContinue={() => setVerificationStep(4)}
                                    onBack={() => setActiveTab("bank-account")}
                                />
                            )}

                            {verificationStep === 4 && (
                                <FinalReviewSubmit onEdit={handleEditSection}
                                    onComplete={() => setActiveTab("security")}
                                />
                            )}
                        </>
                    )}
                    {activeTab === "security" && (
                        <div className="text-gray-500 text-xl ">
                            <BusinessProfileSetup />
                        </div>
                    )}

                </div>
            </div>
        </>
    );
};

export default MerchantOnboarding;
