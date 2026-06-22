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
    <div className="max-w-8xl mx-auto  py-16 bg-[#faea94ff]">
      
<section className=" px-6 bg-[#faea94ff] overflow-hidden">

  <div className="text-center max-w-3xl mx-auto mb-10">
    <h2 className="text-3xl md:text-5xl font-bold">
      <span className="text-[#EC3186]">Free Trial</span>{" "}
      <span className="text-[#0B61FF]">Benefits</span>
    </h2>

    <p className="text-gray-600 mt-4 text-lg">
      Experience Perkyyy before committing to a subscription.
    </p>
  </div>

  <div
    ref={scrollRef}
    className="flex gap-6 overflow-x-hidden"
  >
    {[...freeTrialFeatures, ...freeTrialFeatures].map((item, index) => (
      <div
        key={index}
        className="min-w-[320px] md:min-w-[380px] bg-white rounded-3xl p-6 "
      >
        <div className="w-14 h-14 rounded-full bg-[#EC3186]/10 text-[#EC3186] flex items-center justify-center text-2xl mb-4">
          {item.icon}
        </div>

        <h3 className="text-xl font-bold text-[#103373] mb-3">
          {item.title}
        </h3>

        <p className="text-gray-600">
          {item.description}
        </p>
      </div>
    ))}
  </div>

  <div className="flex justify-center mt-10">
    <button
      onClick={() => navigate("/pricing")}
      className="bg-[#EC3186] text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
    >
      Learn More About Free Trial →
    </button>
  </div>

</section>
      {/* Header */}
      

      <div className="text-center mb-12 pt-4">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-[#EC3186] bg-clip-text pb-4">
          Perkyyy<span className="pl-2 text-blue-600">Membership</span> Tiers
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose the plan that best fits your business needs and start building
          customer loyalty today.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16  px-20 items-start">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-[30px] shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 ${
              plan.name === "Enterprise"
                ? "bg-gradient-to-r from-[#ff7cb7ff] to-[#EC3186] text-white"
                : "bg-white text-gray-800"
            }`}
          >
            {/* Plan Header */}
            <div
              className={`m-4 rounded-2xl px-6 py-3 ${
                plan.name === "Enterprise"
                  ? "bg-white text-[#FF6A4D]"
                  : "bg-gradient-to-r from-[#ff7cb7ff] to-[#EC3186] text-white"
              }`}
            >
              <h3 className="text-xl font-bold text-center">{plan.name}</h3>
            </div>

            {/* Price */}
            <div className="px-4 text-center">
              <p
                className={`text-lg font-bold ${
                  plan.name === "Enterprise" ? "text-white" : "text-[#0C2661]"
                }`}
              >
                {plan.price}
              </p>
            </div>

            {/* Features */}
            <div className="px-6 py-2">
              <ul className="space-y-2">
                {(plan.features || []).map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start space-x-3"
                  >
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.name === "Enterprise" ? "text-white" : "text-[#FF6A4D]"
                      }`}
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        plan.name === "Enterprise" ? "text-white" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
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
    </div>
  );
};

export default Membership;
