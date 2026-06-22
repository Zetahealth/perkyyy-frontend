import React, { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { Check, ArrowRight, CreditCard, Zap, BarChart3 } from "lucide-react";
import {
    FaGift,
    FaCreditCard,
    FaRocket,
    FaCheckCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import pricingImage from "../assets/pricing_hero.png"; // change path

const plans = [

    {
        name: "Starter Plan",
        monthlyPrice: 499,
        yearlyPrice: 4999,
        yearlySave: 989,
        features: [
            "Merchant Account",
            "1 Business Location",
            "QR Code Loyalty Program",
            "Unlimited Customer Registrations",
            "Basic Rewards Program",
            "Customer Visit Tracking",
            "Digital Stamp Card",
            "Merchant Dashboard",
            "Email Support",
        ],
    },
    {
        name: "Growth Plan",
        monthlyPrice: 1499,
        yearlyPrice: 14999,
        yearlySave: 2989,
        features: [
            "Everything in Starter",
            "Up to 5 Branches",
            "Points-Based Rewards",
            "Custom Reward Rules",
            "Customer Segmentation",
            "Customer Analytics",
            "Birthday Rewards",
            "SMS Notifications (500/month)",
            "Staff Management",
            "Campaign Management",
            "Priority Support",
        ],
    },
    {
        name: "Professional Plan",
        monthlyPrice: 3999,
        yearlyPrice: 39999,
        yearlySave: 7989,
        features: [
            "Everything in Growth",
            "Unlimited Branches",
            "White Label Branding",
            "Custom Domain",
            "Mobile Wallet Passes",
            "Advanced Analytics",
            "Customer Retention Reports",
            "Referral Program",
            "Membership Tiers",
            "API Integration",
            "POS Integration",
            "Automated Marketing Campaigns",
        ],
    },
    {
        name: "Enterprise Plan",
        monthlyPrice: 9999,
        yearlyPrice: 99999,
        yearlySave: 19989,
        features: [
            "Everything in Professional",
            "Dedicated Account Manager",
            "Custom Development",
            "Multi-Brand Management",
            "Custom Integrations",
            "Advanced Security Controls",
            "Dedicated Cloud Infrastructure",
            "Unlimited SMS Credits",
            "SLA Support",
            "Business Intelligence Dashboard",
        ],
    },
];

const benefits = [
    {
        title: "Flexible Pricing",
        icon: <Zap size={28} />,
        desc: "Choose plans that scale with your business needs.",
    },
    {
        title: "Powerful Features",
        icon: <BarChart3 size={28} />,
        desc: "Access analytics, loyalty tools, and automation.",
    },
    {
        title: "Easy Payments",
        icon: <CreditCard size={28} />,
        desc: "Simple billing with transparent pricing.",
    },
];

const steps = [
    "Choose your plan",
    "Register your business",
    "Start using Perkyy",
];


const testimonials = [
    {
        name: "Ravi Kumar",
        role: "Retail Store Owner",
        text: "Perkyy helped us increase repeat customers by over 40%. The loyalty system is super easy to use.",
        logo: "/logos/store1.png",
    },
    {
        name: "Anjali Stores",
        role: "Fashion Brand",
        text: "Amazing platform! We launched campaigns quickly and saw results within weeks.",
        logo: "/logos/store2.png",
    },
    {
        name: "Kiran Mart",
        role: "Supermarket",
        text: "Customers love the rewards system. Engagement has improved massively.",
        logo: "/logos/store3.png",
    },
];


const Pricing = () => {


    const scrollRef = useRef(null);

    useEffect(() => {
        const container = scrollRef.current;
        let scrollAmount = 0;

        const scroll = () => {
            if (!container) return;
            scrollAmount += 0.5;
            container.scrollLeft = scrollAmount;

            if (scrollAmount >= container.scrollWidth / 2) {
                scrollAmount = 0;
            }
        };

        const interval = setInterval(scroll, 20);
        return () => clearInterval(interval);
    }, []);


    return (
        <div className="bg-[#fcd600] pt-12">

            {/* ================= HERO ================= */}
            <section className="relative bg-[#fcd600] overflow-hidden min-h-[80vh] flex items-center">

                <div className="max-w-8xl mx-auto px-6 md:px-16 relative z-10 w-full">
                    <div className="flex flex-col md:flex-row items-center  gap-10 md:px-12">

                        {/* LEFT CONTENT */}
                        <div className="w-full md:w-[60%] text-center md:text-left">

                            <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl leading-tight">
                                <span className="block text-[#EC3186] pb-1">
                                    Simple & Transparent
                                </span>
                                <span className="block text-[#0B61FF]">
                                    Pricing
                                </span>
                            </h1>

                            <p className="mt-6 text-lg md:text-2xl text-[#153571] max-w-xl">
                                Choose the perfect plan to grow your business and build
                                long-term customer loyalty with ease.
                            </p>

                            {/* CTA */}
                            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">

                                <Link
                                    to="/register"
                                    className="px-8 py-4 bg-[#EC3186] text-white rounded-full text-lg font-semibold flex items-center gap-2 hover:scale-105 transition"
                                >
                                    Get Started <ArrowRight size={18} />
                                </Link>

                            </div>
                        </div>

                        {/* RIGHT VISUAL */}
                        <div className="w-full md:w-[45%] flex justify-center pt-8">

                            <div className="w-[300px] h-[300px] md:w-[680px] md:h-[400px] bg-white/30 rounded-3xl shadow-xl overflow-hidden">

                                <img
                                    src={pricingImage}
                                    alt="Pricing illustration"
                                    className="w-full h-full object-fill"
                                />

                            </div>

                        </div>

                    </div>
                </div>
            </section>


            <section className="py-10 px-6 bg-[#fbe672]">
                <div className="max-w-8xl mx-auto">

                    <div className="bg-white rounded-[30px] shadow-lg border border-[#EC3186]/20 p-6 md:p-8">

                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                            {/* Left */}
                            <div>
                                <div className="inline-flex items-center gap-2 bg-[#EC3186]/10 text-[#EC3186] px-4 py-2 rounded-full font-semibold mb-4">
                                    <FaGift />
                                    14-Day Free Trial
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold text-[#103373]">
                                    Try Perkyyy Before You Subscribe
                                </h3>

                                <p className="text-gray-600 mt-2 max-w-2xl">
                                    Explore all Growth Plan features for 14 days and see how Perkyyy
                                    can increase customer loyalty, repeat visits, and revenue.
                                </p>

                                <div className="flex flex-wrap gap-3 mt-4">

                                    <div className="flex items-center gap-2 text-[#EC3186] font-medium">
                                        <FaCheckCircle />
                                        Full Growth Plan Access
                                    </div>

                                    <div className="flex items-center gap-2 text-[#EC3186] font-medium">
                                        <FaCreditCard />
                                        No Credit Card Required
                                    </div>

                                    <div className="flex items-center gap-2 text-[#EC3186] font-medium">
                                        <FaRocket />
                                        Setup in Minutes
                                    </div>

                                </div>
                            </div>

                            {/* Right */}
                            <Link
                                to="/register"
                                className="bg-[#EC3186] text-white px-8 py-4 rounded-full font-semibold whitespace-nowrap hover:scale-105 transition"
                            >
                                Start Free Trial
                            </Link>

                        </div>
                    </div>

                </div>
            </section>

            {/* ================= BENEFITS ================= */}
            <section className="py-10 px-6 bg-[#fbe672]">

                {/* HEADING */}
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#0B61FF]">Why Choose</span>{" "}
                        <span className="text-[#EC3186]">Perkyy?</span>
                    </h2>

                    <p className="text-gray-600 mt-4 text-lg">
                        Everything you need to manage loyalty programs and grow your business efficiently.
                    </p>
                </div>

                {/* GRID */}
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
                    {benefits.map((b, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-3xl p-8 text-center shadow-md"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#EC3186]/10 text-[#EC3186]">
                                {b.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-[#103373]">{b.title}</h3>
                            <p className="text-gray-600 mt-3">{b.desc}</p>
                        </div>
                    ))}
                </div>
            </section>


            {/* ================= PRICING CARDS ================= */}
            <section className="py-20 px-6">

                {/* HEADING */}
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#EC3186]">Pricing Plans</span>
                    </h2>

                    <p className="text-gray-600 mt-4 text-lg">
                        Choose the plan that fits your business needs and scale as you grow.
                    </p>
                </div>

                {/* GRID */}
                <div className="max-w-8xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-8">

                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`rounded-[30px] shadow-lg overflow-hidden hover:scale-105 transition ${plan.name === "Enterprise"
                                ? "bg-gradient-to-r from-[#ff7cb7] to-[#EC3186] text-white"
                                : "bg-white"
                                }`}
                        >
                            {/* HEADER */}
                            <div
                                className={`m-4 rounded-2xl px-6 py-3 ${plan.name === "Enterprise"
                                    ? "bg-white text-[#EC3186]"
                                    : "bg-gradient-to-r from-[#ff7cb7] to-[#EC3186] text-white"
                                    }`}
                            >
                                <h3 className="text-xl font-bold text-center">{plan.name}</h3>
                            </div>

                            {/* PRICE */}
                            <div className="text-center mt-2">
                                <p className="text-3xl font-bold">
                                    ₱{plan.monthlyPrice.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-500">per month</p>

                                <div className="flex justify-center mt-3 text-sm">
                                    <p className="text-green-600 font-semibold">
                                        ₱{plan.yearlyPrice.toLocaleString()}/year -
                                    </p>
                                    <p className="text-green-500">
                                        Save ₱{plan.yearlySave.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            {/* FEATURES */}
                            <div className="px-6 py-4">
                                <ul className="space-y-2">
                                    {plan.features.map((f, i) => (
                                        <li key={i} className="flex gap-2 items-start">
                                            <Check
                                                className={`w-5 h-5 mt-1 ${plan.name === "Enterprise"
                                                    ? "text-white"
                                                    : "text-[#EC3186]"
                                                    }`}
                                            />
                                            <span className="text-sm">{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Button */}
                            <div className="px-6 py-6 flex justify-center">
                                <NeonGradientButton
                                    label={plan.name === "Enterprise Plan" ? "Contact Us" : "Select Plan"}
                                    onClick={() => {
                                        if (plan.name === "Enterprise Plan") {
                                            navigate("/contact");
                                        } else {
                                            navigate("/pricing");
                                        }
                                    }}
                                    rounded="full"
                                    customColors={{
                                        from: "#ff7cb7ff",
                                        via: "#EC3186",
                                        to: "#ff7cb7ff",
                                        shadow: "#EC3186",
                                    }}
                                    className="px-6 sm:px-8 py-4 sm:py-3 w-full sm:w-auto text-lg sm:text-xl"
                                />
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* ================= HOW TO PURCHASE ================= */}
            <section className="py-24 px-6 bg-[#fbe672]">

                {/* HEADING */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#0B61FF]">How to</span>{" "}
                        <span className="text-[#EC3186]">Get Started</span>
                    </h2>

                    <p className="text-gray-600 mt-4 text-lg">
                        Start using Perkyy in just a few simple steps and grow your business faster.
                    </p>
                </div>

                {/* STEPS */}
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

                    {[
                        {
                            title: "Choose Your Plan",
                            desc: "Select the pricing plan that best fits your business size and goals.",
                        },
                        {
                            title: "Register & Setup",
                            desc: "Create your account, verify your business, and set up your loyalty program.",
                        },
                        {
                            title: "Start Growing",
                            desc: "Launch campaigns, engage customers, and increase repeat sales instantly.",
                        },
                    ].map((step, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-3xl p-8 text-center shadow-md hover:scale-[1.03] transition"
                        >
                            {/* STEP NUMBER */}
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#ff7cb7] to-[#EC3186] text-white flex items-center justify-center text-xl font-bold shadow-lg">
                                {i + 1}
                            </div>

                            {/* TITLE */}
                            <h3 className="text-xl font-semibold text-[#103373]">
                                {step.title}
                            </h3>

                            {/* DESCRIPTION */}
                            <p className="text-gray-600 mt-3 text-sm md:text-base">
                                {step.desc}
                            </p>
                        </div>
                    ))}

                </div>

            </section>

            {/* ================= TESTIMONIALS ================= */}
            {/* ================= TESTIMONIALS ================= */}
            <section className="py-24 px-6 bg-[#fcd600] overflow-hidden">

                {/* HEADING */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#0B61FF]">What Businesses</span>{" "}
                        <span className="text-[#EC3186]">Love</span>
                    </h2>

                    <p className="text-gray-700 mt-4 text-lg">
                        Real results from businesses using Perkyy.
                    </p>
                </div>

                {/* SLIDER */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-hidden "
                >
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <div
                            key={i}
                            className="min-w-[320px] md:min-w-[420px] bg-white/40 backdrop-blur-lg rounded-3xl p-6 shadow-lg inline-block whitespace-normal break-words"
                        >

                            {/* STARS */}
                            <div className="flex gap-1 mb-3 text-[#EC3186]">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="#EC3186" />
                                ))}
                            </div>

                            {/* TEXT */}
                            <p className="text-gray-800 text-base leading-relaxed break-words">
                                “{t.text}”
                            </p>

                            {/* USER */}
                            <div className="mt-6 flex items-center justify-between">

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#EC3186]/20 flex items-center justify-center text-[#EC3186] font-bold">
                                        {t.name.charAt(0)}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-[#103373]">{t.name}</p>
                                        <p className="text-sm text-gray-500">{t.role}</p>
                                    </div>
                                </div>

                                <img
                                    src={t.logo}
                                    alt="company"
                                    className="w-10 h-10 object-contain"
                                />
                            </div>

                        </div>
                    ))}
                </div>

            </section>

            {/* ================= CTA ================= */}
            <section className="relative py-24 px-6 bg-[#fcd600] overflow-hidden text-center">

                {/* BACKGROUND GLOW */}
                <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                    <div className="w-[400px] h-[400px] bg-[#EC3186]/20 blur-3xl rounded-full"></div>
                </div>

                <div className="relative z-10 max-w-3xl mx-auto">

                    {/* HEADING */}
                    <h2 className="text-3xl md:text-5xl font-bold text-[#EC3186] leading-tight">
                        Ready to Grow Your Business?
                    </h2>

                    {/* SUBTEXT */}
                    <p className="mt-4 text-lg md:text-xl text-[#153571]">
                        Join hundreds of businesses using Perkyy to boost customer loyalty and increase revenue.
                    </p>

                    {/* CTA BUTTONS */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

                        <a
                            href="mailto:sales@perkyyy.com?subject=Perkyyy Enterprise Inquiry"
                            className="px-10 py-5 bg-[#EC3186] text-white rounded-full text-lg font-semibold flex items-center gap-2 hover:scale-105 transition shadow-lg"
                        >
                            Contact Us <ArrowRight size={20} />
                        </a>

                        <Link
                            to="/contact"
                            className="px-8 py-5 border-2 border-[#EC3186] text-[#EC3186] rounded-full text-lg font-semibold hover:bg-[#EC3186] hover:text-white transition"
                        >
                            Talk to Sales
                        </Link>

                    </div>

                </div>
            </section>
        </div>
    );
};

export default Pricing;