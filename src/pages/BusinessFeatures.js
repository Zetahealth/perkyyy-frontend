import React from "react";
import { Home, User, BarChart3, Gift, Bell, Layers, Users, Megaphone, Rocket, ArrowRight } from "lucide-react";

import phone1 from "../assets/merchant_phone1.png";
import phone2 from "../assets/merchant_phone2.png";
import phone3 from "../assets/merchant_phone3.png";
import phone4 from "../assets/merchant_phone4.png";
import phone5 from "../assets/merchant_phone5.png";
import phone6 from "../assets/merchant_phone6.png";
import phone7 from "../assets/merchant_phone7.png";
import phone8 from "../assets/merchant_phone8.png";
import { Link } from "react-router-dom";

const features = [
    {
        id: 1,
        title: "Loyalty Program Builder",
        icon: <Gift size={24} />,
        points: [
            "Create custom programs",
            "Points-based rewards",
            "Visit-based (buy 5 get 1 free)",
            "Cashback-based offers",
        ],
        image: phone1,
    },
    {
        id: 2,
        title: "Analytics Dashboard",
        icon: <BarChart3 size={24} />,
        points: [
            "Customer insights",
            "Retention rate",
            "Top customers",
            "Campaign performance",
        ],
        image: phone2,
    },
    {
        id: 3,
        title: "Campaign Management",
        icon: <Megaphone size={24} />,
        points: [
            "Push offers & discounts",
            "Target specific users",
            "Run limited-time campaigns",
        ],
        image: phone3,
    },
    {
        id: 4,
        title: "POS Integration",
        icon: <Layers size={24} />,
        points: [
            "Connect with billing systems",
            "Automatic points credit",
        ],
        image: phone4,
    },
    {
        id: 5,
        title: "Customer Segmentation",
        icon: <Users size={24} />,
        points: [
            "Group customers",
            "New / loyal / at-risk",
            "Target accordingly",
        ],
        image: phone5,
    },
    {
        id: 6,
        title: "Customer Engagement Tools",
        icon: <Bell size={24} />,
        points: [
            "Limited time offers",
            "We miss you campaigns",
            "Personalized messages",
        ],
        image: phone6,
    },
    {
        id: 7,
        title: "Smart Notifications",
        icon: <Bell size={24} />,
        points: [
            "Real-time alerts",
            "Promotional messages",
            "Customer reminders",
        ],
        image: phone7,
    },
    {
        id: 8,
        title: "Advanced Campaign Tools",
        icon: <Megaphone size={24} />,
        points: [
            "A/B testing",
            "Campaign tracking",
            "Performance optimization",
        ],
        image: phone8,
    },
];

const BusinessFeatures = () => {
    return (
       <div className="min-h-screen   bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50
  py-8 lg:py-24 px-16">
      <div className="max-w-8xl mt-12 mx-auto">


        {/* Header */}
        <div className="mb-12 flex items-center justify-between">

          {/* LEFT SIDE */}
          <div className="text-left mb-6">

            <span
              className="
              inline-flex
              items-center
              gap-2
              px-5
              py-2
              rounded-full
              bg-gradient-to-r
              from-pink-100
              via-purple-100
              to-blue-100
              text-[#EC3186]
              font-semibold
              "
            >
              <Rocket size={18} />
              Powerful Merchant Tools
            </span>

            <h1 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
              Business Features
            </h1>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
              Everything you need to manage loyalty programs, engage customers,
              launch campaigns, and grow your business with Perkyyy.
            </p>

          </div>

          {/* RIGHT BUTTON */}
          <Link
            to="/features"
            className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full 
               bg-gradient-to-r from-[#ff7cb7] to-[#EC3186] 
               text-white font-semibold shadow-md 
               hover:scale-105 transition duration-300"
          >
            Back to Features <ArrowRight size={18} />
          </Link>

        </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-8">

                    {features.map((feature, index) => (
                                 <div
              key={feature.id}
              className="relative rounded-[28px]  overflow-hidden min-h-[380px] bg-gradient-to-br
    from-pink-500
    via-purple-700
    to-blue-600
    p-[1px]
    rounded-[32px]
    shadow-2xl
    hover:shadow-purple-300/40
    hover:scale-[1.02]
    transition-all
    duration-300"
              
            >
              <div
        className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[32px]
        overflow-hidden
        h-full
        p-6
        "
    >
        {/* Glow */}

        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl"></div>

        <div className="flex h-full">

            {/* LEFT */}

            <div className="flex flex-col flex-1">

                {/* Header */}

                <div className="flex items-center gap-4 mb-6">

                    <div
                        className="
                        w-14
                        h-14
                        rounded-2xl
                        bg-gradient-to-br
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        text-white
                        flex
                        items-center
                        justify-center
                        shadow-xl
                        "
                    >
                        {feature.icon}
                    </div>

                    <div>

                        <span
                            className="
                            inline-flex
                            px-3
                            py-1
                            rounded-full
                            bg-pink-100
                            text-[#EC3186]
                            text-xs
                            font-bold
                            mb-2
                            "
                        >
                            FEATURE {feature.id}
                        </span>

                        <h3 className="text-2xl font-bold text-[#1e1b4b]">
                            {feature.title}
                        </h3>

                    </div>

                </div>

                {/* Points */}

                <ul className="space-y-4 pr-[170px] md:pr-[240px]">

                    {feature.points.map((point, i) => (

                        <li
                            key={i}
                            className="flex gap-3 items-start"
                        >

                            <div
                                className="
                                w-2.5
                                h-2.5
                                rounded-full
                                bg-gradient-to-r
                                from-pink-500
                                to-blue-600
                                mt-2
                                flex-shrink-0
                                "
                            />

                            <span className="text-gray-600 text-2xl font-medium">
                                {point}
                            </span>

                        </li>

                    ))}

                </ul>

            </div>

            {/* Phone */}

                <div className="absolute right-0 bottom-0  h-full flex items-end">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="
      w-[160px] md:w-[400px]
      h-[260px] md:h-[300px]
      object-fill
    "
                  />
                </div>

        </div>

    </div>

</div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default BusinessFeatures;