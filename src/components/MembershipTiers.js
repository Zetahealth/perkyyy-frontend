import React, { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import {
  FaGift,
  FaCheckCircle,
  FaCreditCard,
  FaRocket,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// {
//   name: "Free Trial",
//   price: "14 Days Free",
//   features: [
//     "Full Growth Plan Features",
//     "No Credit Card Required",
//   ],
// },
const plans = [

  {
    name: "Starter Plan",
    price: "₱499/month",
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
    price: "₱1,499/month",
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
    price: "₱3,999/month",
    features: [
      "Everything in Growth",
      "Unlimited Branches",
      "White Label Branding",
      "Custom Domain",
      "Mobile Wallet Passes",
      "Advanced Analytics",
      "Customer Retention Reports",
      "Referral Program",
      "Membership Tiers ",
      // (Silver/Gold/Platinum)
      "API Integration",
      "POS Integration",
      "Automated Marketing Campaigns",
    ],
  },
  {
    name: "Enterprise Plan",
    price: "₱9,999/month",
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

const freeTrialFeatures = [
  {
    icon: <FaGift />,
    title: "14-Day Free Trial",
    description: "Try Perkyyy completely free for 14 days.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Full Growth Plan Access",
    description: "Experience all premium Growth Plan features.",
  },
  {
    icon: <FaCreditCard />,
    title: "No Credit Card Required",
    description: "Start your trial instantly with no payment details.",
  },
  {
    icon: <FaRocket />,
    title: "Setup in Minutes",
    description: "Get your loyalty program running quickly and easily.",
  },
];
const Membership = () => {
  const navigate = useNavigate();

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

    const interval = setInterval(scroll, 10);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="max-w-8xl mx-auto  py-10 bg-gradient-to-br from-pink-50 via-white to-blue-50">


      {/* Background Glow */}

      <div className="absolute top-10 left-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

      <section className="relative px-6 overflow-hidden pb-6">

        <div className="relative max-w-8xl mx-auto">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-8">


            <h2 className=" text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
              Free Trial Benefits
            </h2>

            <p className="mt-5 text-xl text-gray-500 leading-8">
              Experience everything Perkyyy offers before choosing the plan that's
              right for your business.
            </p>

          </div>

          {/* Slider */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-hidden py-4"
          >

            {[...freeTrialFeatures, ...freeTrialFeatures].map((item, index) => (

              <div
                key={index}
                className="
          min-w-[330px]
          md:min-w-[380px]
          bg-gradient-to-br
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-[30px]
     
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
            rounded-[30px]
            p-8
            h-full
            overflow-hidden
            "
                >

                  {/* Glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-400/10 rounded-full blur-3xl" />

                  {/* Icon */}
                  <div
                    className="
              w-16
              h-16
              rounded-2xl
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              text-white
              flex
              items-center
              justify-center
              text-2xl
              shadow-xl
              mb-6
              "
                  >
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#1e1b4b] mb-4">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-lg leading-8">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* CTA */}
          <div className="flex justify-center mt-6">

            <button
              onClick={() => navigate("/pricing")}
              className="
        inline-flex
        items-center
        gap-3
        px-10
        py-5
        rounded-2xl
        bg-gradient-to-r
        from-pink-500
        via-purple-700
        to-blue-600
        text-white
        text-lg
        font-semibold
        hover:scale-105
        transition-all
        duration-300
        "
            >
              Learn More About Free Trial →
            </button>

          </div>

        </div>

      </section>
      {/* Header */}


      <div className="text-center mb-16">

        {/* Heading */}
        <h1 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b] leading-tight">
          Perkyyy{" "}
          <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
            Membership
          </span>{" "}
          Tiers
        </h1>

        {/* Description */}
        <p className="mt-6 text-xl text-gray-500 max-w-3xl mx-auto leading-8">
          Choose the membership plan that best fits your business and start building
          stronger customer loyalty with Perkyyy.
        </p>

      </div>

      {/* Pricing Cards */}
                <div className="max-w-8xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-10">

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
m-6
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
                                    <h2
          className={`text-4xl font-bold mb-4 ${
            plan.name === "Enterprise"
              ? "text-white"
              : "text-[#1e1b4b]"
          }`}
        >
          {plan.price}
        </h2>
                                   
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
          label={
            plan.name === "Enterprise"
              ? "Contact Us"
              : "Select Plan"
          }
          onClick={() => {
            if (plan.name === "Enterprise") {
              navigate("/contact");
            } else {
              navigate("/pricing");
            }
          }}
          rounded="full"
          customColors={{
            from: "#ff7cb7",
            via: "#7e22ce",
            to: "#2563eb",
            shadow: "#7e22ce",
          }}
          className="w-full py-4 text-lg"
        />

                                </div>
                            </div>
                        </div>
                    ))}

                </div>
    </div>
  );
};

export default Membership;
