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
        <div
            className="
  min-h-screen
  relative
  overflow-hidden
  bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50
  py-8
  lg:pt-24
  "
        >
            {/* Glow Effects */}

            <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

            <section className="relative px-6 lg:px-10 overflow-hidden pt-12">

                <div className="max-w-8xl mx-auto px-6 mb-8 relative z-10">

                    <div className="grid lg:grid-cols-2 gap-14 items-center">

                        {/* ================= LEFT ================= */}

                        <div>

                            <div
                                className="
            inline-flex
            items-center
            gap-2
            px-5
            py-2
            rounded-full
            bg-pink-100
            text-[#EC3186]
            font-semibold
            mb-6
            "
                            >
                                <CreditCard size={18} />

                                Flexible Pricing Plans
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">

                                <span className="text-[#1e1b4b]">
                                    Pricing That
                                </span>

                                <br />

                                <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                                    Grows With You
                                </span>

                            </h1>

                            <p className="mt-8 text-xl leading-9 text-gray-600 max-w-xl">

                                Whether you're a small business or a growing enterprise,
                                Perkyyy offers powerful loyalty solutions with transparent
                                pricing and no hidden fees.

                            </p>

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-4 mt-10">

                                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                    <h3 className="text-3xl font-bold text-[#EC3186]">
                                        14 Days
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        Free Trial
                                    </p>

                                </div>

                                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                    <h3 className="text-3xl font-bold text-blue-600">
                                        4
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        Pricing Plans
                                    </p>

                                </div>

                                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                    <h3 className="text-3xl font-bold text-purple-600">
                                        24/7
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        Support
                                    </p>

                                </div>

                            </div>

                            {/* Buttons */}

                            <div className="mt-10 flex flex-wrap gap-5">

                                <Link
                                    to="/register"
                                    className="
              px-8
              py-4
              rounded-2xl
              text-white
              font-semibold
              bg-gradient-to-r
              from-pink-500
              via-purple-700
              to-blue-600
              shadow-xl
              hover:scale-105
              transition-all
              flex
              items-center
              gap-3
              "
                                >
                                    Start Free Trial

                                    <ArrowRight size={20} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="
              px-8
              py-4
              rounded-2xl
              border-2
              border-pink-300
              bg-white
              text-[#1e1b4b]
              font-semibold
              hover:bg-pink-50
              transition-all
              "
                                >
                                    Contact Sales
                                </Link>

                            </div>

                        </div>

                        {/* ================= RIGHT ================= */}

                        <div className="relative">

                            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-600/20 to-blue-600/20 blur-[70px] rounded-full" />

                            <div
                                className="
            relative
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[2px]
            rounded-[32px]
            shadow-2xl
            "
                            >

                                <div className="bg-white rounded-[30px] overflow-hidden">

                                    <img
                                        src={pricingImage}
                                        alt="Pricing"
                                        className="
                w-full
                h-[500px]
                object-cover
                hover:scale-105
                transition-transform
                duration-700
                "
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FREE TRIAL ================= */}

            <section className="py-20 px-16 relative overflow-hidden">

                {/* Background Glow */}

                <div className="absolute top-10 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

                <div className="relative max-w-8xl mx-auto">

                    <div
                        className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[36px]
      shadow-2xl
      "
                    >

                        <div
                            className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[36px]
        overflow-hidden
        px-8
        py-10
        lg:px-14
        lg:py-14
        "
                        >

                            {/* Decorative Glow */}

                            <div className="absolute -top-16 right-0 w-80 h-80 bg-pink-400/10 rounded-full blur-[120px]" />
                            <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-400/10 rounded-full blur-[120px]" />

                            <div className="relative grid lg:grid-cols-[1.5fr_auto] gap-10 items-center">

                                {/* LEFT */}

                                <div>

                                    <div
                                        className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-pink-100
              text-[#EC3186]
              font-semibold
              mb-6
              "
                                    >
                                        <FaGift />

                                        14-Day Free Trial
                                    </div>

                                    <h2 className="text-5xl font-bold text-[#1e1b4b] leading-tight">

                                        Try Perkyyy Before
                                        <br />

                                        You Subscribe

                                    </h2>

                                    <p className="mt-6 text-xl text-gray-600 leading-9 max-w-3xl">

                                        Experience every feature included in the Growth Plan for
                                        14 days. Build customer loyalty, increase repeat visits,
                                        and grow your business before making a commitment.

                                    </p>

                                    {/* Feature Cards */}

                                    <div className="grid md:grid-cols-3 gap-5 mt-10">

                                        <div
                                            className="
                bg-gradient-to-r
                from-pink-50
                via-purple-50
                to-blue-50
                border
                border-purple-100
                rounded-2xl
                p-5
                "
                                        >

                                            <FaCheckCircle className="text-[#EC3186] text-2xl mb-3" />

                                            <h4 className="font-bold text-[#1e1b4b]">
                                                Full Access
                                            </h4>

                                            <p className="text-gray-500 text-sm mt-2">
                                                All Growth Plan features included.
                                            </p>

                                        </div>

                                        <div
                                            className="
                bg-gradient-to-r
                from-pink-50
                via-purple-50
                to-blue-50
                border
                border-purple-100
                rounded-2xl
                p-5
                "
                                        >

                                            <FaCreditCard className="text-blue-600 text-2xl mb-3" />

                                            <h4 className="font-bold text-[#1e1b4b]">
                                                No Credit Card
                                            </h4>

                                            <p className="text-gray-500 text-sm mt-2">
                                                Start instantly with zero commitment.
                                            </p>

                                        </div>

                                        <div
                                            className="
                bg-gradient-to-r
                from-pink-50
                via-purple-50
                to-blue-50
                border
                border-purple-100
                rounded-2xl
                p-5
                "
                                        >

                                            <FaRocket className="text-purple-600 text-2xl mb-3" />

                                            <h4 className="font-bold text-[#1e1b4b]">
                                                Quick Setup
                                            </h4>

                                            <p className="text-gray-500 text-sm mt-2">
                                                Launch your loyalty program within minutes.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                {/* RIGHT */}

                                <div className="flex flex-col items-center gap-6">

                                    {/* Trial Counter */}

                                    <div
                                        className="
              w-48
              h-48
              rounded-full
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              flex
              flex-col
              items-center
              justify-center
              text-white
              shadow-2xl
              "
                                    >

                                        <span className="text-6xl font-black">
                                            14
                                        </span>

                                        <span className="text-lg font-semibold">
                                            Days Free
                                        </span>

                                    </div>

                                    <Link
                                        to="/register"
                                        className="
              w-full
              text-center
              px-10
              py-4
              rounded-2xl
              font-semibold
              text-lg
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
                                        Start Free Trial
                                    </Link>

                                    <p className="text-sm text-gray-500 text-center max-w-xs">
                                        Cancel anytime. No hidden fees. Upgrade whenever you're ready.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= BENEFITS ================= */}
            {/* ================= WHY CHOOSE PERKYYY ================= */}

            <section className="py-12 px-16 relative overflow-hidden">

                {/* Background Glow */}

                <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

                <div className="relative max-w-8xl mx-auto">

                    {/* Heading */}

                    <div className="text-center mb-16">


                        <h2 className="mt-6 text-5xl font-bold text-[#1e1b4b]">

                            Everything You Need To
                            <br />

                            Grow Customer Loyalty

                        </h2>

                        <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                            Powerful loyalty tools, customer insights, automation, and rewards
                            management—all in one modern platform.
                        </p>

                    </div>

                    {/* Cards */}

                    <div className="grid lg:grid-cols-3 gap-8">

                        {benefits.map((b, i) => (

                            <div
                                key={i}
                                className="
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-[32px]
          shadow-2xl
          hover:scale-[1.03]
          hover:shadow-purple-300/40
          transition-all
          duration-300
          "
                            >

                                <div
                                    className="
            relative
            bg-white/95
            backdrop-blur-xl
            rounded-[32px]
            p-8
            h-full
            overflow-hidden
            "
                                >

                                    {/* Decorative Glow */}

                                    <div className="absolute -top-10 right-0 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

                                    {/* Icon */}

                                    <div
                                        className="
              w-20
              h-20
              rounded-3xl
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              flex
              items-center
              justify-center
              text-white
              shadow-xl
              mb-8
              "
                                    >
                                        {b.icon}
                                    </div>

                                    {/* Title */}

                                    <h3 className="text-3xl font-bold text-[#1e1b4b]">

                                        {b.title}

                                    </h3>

                                    {/* Description */}

                                    <p className="mt-5 text-gray-500 text-lg leading-8">

                                        {b.desc}

                                    </p>



                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= PRICING CARDS ================= */}
            <section className="py-20 px-6 relative overflow-hidden">

                <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

                {/* HEADING */}
                <div className="max-w-3xl mx-auto text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#1e1b4b]">Pricing Plans</span>
                    </h2>

                    <p className="text-gray-500 mt-4 text-lg">
                        Choose the plan that fits your business needs and scale as you grow.
                    </p>
                </div>

                {/* GRID */}
                <div className="max-w-8xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-8">

                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`
bg-gradient-to-br
from-pink-500
via-purple-700
to-blue-600
p-[1px]
rounded-[30px]
shadow-2xl
hover:shadow-purple-300/40
hover:scale-[1.03]
transition-all
duration-300
`}
                        >
                            <div
                                className="
    bg-white/95
    backdrop-blur-xl
    rounded-[30px]
    h-full
    overflow-hidden
    relative
    "
                            >

                                <div className="absolute -top-12 right-0 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl"></div>
                                {/* HEADER */}
                                <div
                                    className="
m-4
rounded-2xl
px-6
py-2.5
bg-gradient-to-r
from-pink-500
via-purple-700
to-blue-600
text-white
shadow-lg
"
                                >
                                    <h3 className="text-xl font-bold text-center">{plan.name}</h3>
                                </div>

                                {/* PRICE */}
                                <div className="text-center ">
                                    <p className="text-4xl font-bold text-[#1e1b4b]">
                                        ₱{plan.monthlyPrice.toLocaleString()}
                                    </p>
                                   

                                    <div className="flex justify-center mt-2 text-sm">
                                        <p className="text-green-600 font-semibold">
                                            ₱{plan.yearlyPrice.toLocaleString()}/year -
                                        </p>
                                        <p className="text-green-500">
                                            Save ₱{plan.yearlySave.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                {/* FEATURES */}
                                <div className="px-6 py-2">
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
                                <div className="px-6 py-6 flex justify-center border-t border-purple-100">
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
                        </div>
                    ))}

                </div>
            </section>

            {/* ================= HOW TO PURCHASE ================= */}
{/* ================= HOW TO GET STARTED ================= */}

<section className="py-2 px-6 relative overflow-hidden">

    {/* Background Glow */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

    <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-4xl mx-auto mb-12">

            <h2 className="mt-6 text-5xl font-bold text-[#1e1b4b]">

                Get Started
                <br />

                In Just 3 Simple Steps

            </h2>

            <p className="mt-6 text-xl text-gray-500 leading-9">
                Launch your loyalty program in minutes with our simple onboarding process.
            </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-10 pb-6">

            {[
                {
                    title: "Choose Your Plan",
                    desc: "Select the pricing plan that best fits your business size and future growth.",
                },
                {
                    title: "Register & Setup",
                    desc: "Create your account, verify your business and configure your loyalty program.",
                },
                {
                    title: "Start Growing",
                    desc: "Launch your campaigns, engage customers and increase repeat sales instantly.",
                },
            ].map((step, i) => (

                <div
                    key={i}
                    className="
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-700
                    to-blue-600
                    p-[1px]
                    rounded-[32px]
                    shadow-2xl
                    hover:shadow-purple-300/40
                    hover:scale-[1.03]
                    transition-all
                    duration-300
                    "
                >

                    <div
                        className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                        p-8
                        h-full
                        overflow-hidden
                        "
                    >

                        {/* Glow */}

                        <div className="absolute -top-12 right-0 w-44 h-44 bg-pink-400/10 rounded-full blur-3xl"></div>

                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"></div>

                        {/* Step */}

                        <div
                            className="
                            inline-flex
                            px-4
                            py-2
                            rounded-full
                            bg-gradient-to-r
                            from-pink-50
                            via-purple-50
                            to-blue-50
                            border
                            border-purple-100
                            text-[#EC3186]
                            text-sm
                            font-semibold
                            mb-6
                            "
                        >
                            Step {i + 1}
                        </div>

                        {/* Title */}

                        <h3 className="text-3xl font-bold text-[#1e1b4b]">

                            {step.title}

                        </h3>

                        {/* Description */}

                        <p className="mt-6 text-lg leading-8 text-gray-500">

                            {step.desc}

                        </p>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>

           
         
{/* ================= WHAT BUSINESSES LOVE ================= */}

<section className="pt-12 px-6 relative overflow-hidden">

    {/* Background Glow */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

    <div className="relative max-w-8xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-4xl mx-auto mb-8">
            <h2 className="mt-6 text-5xl font-bold text-[#1e1b4b]">
                What Businesses Love
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                Real stories from merchants who are growing faster with Perkyyy.
            </p>

        </div>

        {/* Slider */}

        <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-hidden py-12"
        >

            {[...testimonials, ...testimonials].map((t, i) => (

                <div
                    key={i}
                    className="
                    min-w-[350px]
                    md:min-w-[430px]
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-700
                    to-blue-600
                    p-[1px]
                    rounded-[32px]
                    shadow-2xl
                    hover:scale-[1.02]
                    hover:shadow-purple-300/40
                    transition-all
                    duration-300
                    "
                >

                    <div
                        className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                        p-8
                        h-full
                        overflow-hidden
                        "
                    >

                        {/* Glow */}

                        <div className="absolute -top-10 right-0 w-44 h-44 bg-pink-400/10 rounded-full blur-3xl"></div>

                        <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-400/10 rounded-full blur-3xl"></div>

                        {/* Rating */}

                        <div className="flex items-center justify-between mb-8">

                            <div className="flex gap-1">

                                {[...Array(5)].map((_, index) => (

                                    <Star
                                        key={index}
                                        size={18}
                                        fill="#EC3186"
                                        className="text-[#EC3186]"
                                    />

                                ))}

                            </div>

                            <span
                                className="
                                px-4
                                py-2
                                rounded-full
                                bg-gradient-to-r
                                from-pink-100
                                via-purple-100
                                to-blue-100
                                text-[#EC3186]
                                text-sm
                                font-semibold
                                "
                            >
                                Verified Review
                            </span>

                        </div>

                        {/* Quote */}

                        <p className="text-lg leading-9 text-gray-600 italic min-h-[60px]">
                            "{t.text}"
                        </p>

                        {/* Divider */}

                        <div className="border-t border-purple-100 my-8"></div>

                        {/* User */}

                        <div className="flex justify-between items-center">

                            <div className="flex items-center gap-4">

                                <div
                                    className="
                                    w-16
                                    h-16
                                    rounded-2xl
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    flex
                                    items-center
                                    justify-center
                                    text-white
                                    text-2xl
                                    font-bold
                                    shadow-xl
                                    "
                                >
                                    {t.name.charAt(0)}
                                </div>

                                <div>

                                    <h4 className="text-xl font-bold text-[#1e1b4b]">
                                        {t.name}
                                    </h4>

                                    <p className="text-gray-500">
                                        {t.role}
                                    </p>

                                </div>

                            </div>

                            <div
                                className="
                                w-16
                                h-16
                                rounded-2xl
                                bg-gradient-to-r
                                from-pink-50
                                via-purple-50
                                to-blue-50
                                border
                                border-purple-100
                                flex
                                items-center
                                justify-center
                                "
                            >

                                <img
                                    src={t.logo}
                                    alt="company"
                                    className="w-10 h-10 object-contain"
                                />

                            </div>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>

           
{/* ================= CTA ================= */}

<section className="py-24 px-12 relative overflow-hidden">

    {/* Background Glow */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

    <div className="relative max-w-8xl mx-auto">

        <div
            className="
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[1px]
            rounded-[36px]
            shadow-2xl
            "
        >

            <div
                className="
                relative
                bg-white/95
                backdrop-blur-xl
                rounded-[36px]
                overflow-hidden
                px-10
                py-16
                text-center
                "
            >

                {/* Decorative Glow */}

                <div className="absolute -top-20 left-0 w-80 h-80 bg-pink-400/10 rounded-full blur-[120px]" />

                <div className="absolute -bottom-20 right-0 w-80 h-80 bg-blue-400/10 rounded-full blur-[120px]" />

            

                {/* Heading */}

                <h2 className=" text-5xl font-bold text-[#1e1b4b] leading-tight">

                    Ready to Grow
                    <br />

                    Your Business?

                </h2>

                {/* Description */}

                <p className="mt-6 text-xl text-gray-500 leading-9 max-w-3xl mx-auto">

                    Join hundreds of businesses using Perkyyy to increase
                    customer loyalty, improve repeat visits, and grow revenue
                    with an all-in-one loyalty platform.

                </p>

                {/* Buttons */}

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">

                    <a
                        href="mailto:sales@perkyyy.com?subject=Perkyyy Enterprise Inquiry"
                        className="
                        px-10
                        py-4
                        rounded-2xl
                        font-semibold
                        text-lg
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
                        Contact Us
                    </a>

                    <Link
                        to="/contact"
                        className="
                        px-10
                        py-4
                        rounded-2xl
                        font-semibold
                        text-lg
                        border-2
                        border-purple-200
                        bg-gradient-to-r
                        from-pink-50
                        via-purple-50
                        to-blue-50
                        text-[#1e1b4b]
                        hover:shadow-lg
                        hover:scale-105
                        transition-all
                        "
                    >
                        Talk to Sales
                    </Link>

                </div>

                {/* Bottom Stats */}

                <div className="mt-14 grid grid-cols-3 gap-6">

                    <div>

                        <h3 className="text-4xl font-black text-[#EC3186]">
                            500+
                        </h3>

                        <p className="text-gray-500">
                            Businesses
                        </p>

                    </div>

                    <div>

                        <h3 className="text-4xl font-black text-[#2563EB]">
                            50K+
                        </h3>

                        <p className="text-gray-500">
                            Members
                        </p>

                    </div>

                    <div>

                        <h3 className="text-4xl font-black text-[#7C3AED]">
                            99%
                        </h3>

                        <p className="text-gray-500">
                            Satisfaction
                        </p>

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>
        </div>
    );
};

export default Pricing;