import React from "react";
import { Home, User, BarChart3, Gift, Bell, Layers, Users, Megaphone, Rocket } from "lucide-react";

import phone1 from "../assets/merchant_phone1.png";
import phone2 from "../assets/merchant_phone2.png";
import phone3 from "../assets/merchant_phone3.png";
import phone4 from "../assets/merchant_phone4.png";
import phone5 from "../assets/merchant_phone5.png";
import phone6 from "../assets/merchant_phone6.png";
import phone7 from "../assets/merchant_phone7.png";
import phone8 from "../assets/merchant_phone8.png";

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
        <section className="min-h-screen bg-gradient-to-br from-[#fcd600] to-[#fbe672] py-20 px-4">

            <div className="max-w-7xl mx-auto mt-16">

                {/* HEADER */}
                <div className="flex justify-between items-start mb-10">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold text-[#EC3186] flex items-center gap-3">
                            <Rocket className="text-[#EC3186]" size={40} />
                            Business Features
                        </h1>
                        <p className="text-2xl text-gray-700 mt-2">
                            Boost sales & customer loyalty!
                        </p>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-8">

                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className="relative rounded-[28px] p-4 md:p-6 overflow-hidden min-h-[380px]"
                            style={{
                                background: "linear-gradient(145deg, #fff3d6, #fde7c2)",
                            }}
                        >
                            {/* CONTENT WRAPPER */}
                            <div className="flex h-full">

                                {/* LEFT SIDE */}
                                <div className="flex flex-col justify-start">

                                    {/* HEADER → FULL WIDTH */}
                                    <div className="flex items-center gap-3 mb-4">

                                        <div className="flex items-center px-3 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow">
                                            <span className="text-white font-bold text-xl">
                                                {feature.id}.
                                            </span>
                                        </div>

                                        <span className="text-[#f904f9]"> {feature.icon}</span>

                                        <h3 className="text-lg md:text-4xl font-semibold text-[#6b4b3e]">
                                            {feature.title}
                                        </h3>
                                    </div>

                                    {/* POINTS → RESTRICT WIDTH */}
                                    <div className="pr-[180px] md:pr-[260px]">
                                        <ul className="space-y-3 text-[#6b4b3e] text-sm md:text-2xl  leading-relaxed">
                                            {feature.points.map((point, i) => (
                                                <li key={i} className="flex items-start font-semibold gap-2">
                                                    <span className="text-[#d1a56c] mt-1">•</span>

                                                    <span className="font-semibold  drop-shadow-[0_2px_6px_rgba(236,49,134,0.25)]">
                                                        {point}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                </div>

                                {/* RIGHT SIDE (PHONE) */}
                                <div className="absolute right-0 bottom-0  h-full flex items-end">
                                    <img
                                        src={feature.image}
                                        alt={feature.title}
                                        className="
                                                w-[160px] md:w-[380px]
                                                h-[260px] md:h-[310px]
                                                object-fill
                                                "
                                    />
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default BusinessFeatures;