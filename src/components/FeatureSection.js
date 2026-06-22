import React from "react";
import { FaUsers, FaMobileAlt, FaGift, FaHeadset } from "react-icons/fa";
import { Sparkle } from "lucide-react";

const features = [
    {
        title: "Boost Customer Retention",
        desc: "Turn one-time buyers into loyal customers.",
        icon: <FaUsers className="text-[#FF6A4D] w-8 h-8" />,
    },
    {
        title: "Seamless Experience",
        desc: "Quick setup, easy to use, and accessible on any device.",
        icon: <FaMobileAlt className="text-[#FF6A4D] w-8 h-8" />,
    },
    {
        title: "Ongoing Support",
        desc: "Dedicated assistance and continuous platform improvements.",
        icon: <FaHeadset className="text-[#FF6A4D] w-8 h-8" />,
    },
    {
        title: "Personalized Rewards",
        desc: "Create meaningful rewards that keep customers engaged.",
        icon: <FaGift className="text-[#FF6A4D] w-8 h-8" />,
    },
];

const FeatureCard = ({ title, desc, icon, className }) => (
    <div
        className={`bg-white/40 backdrop-blur-lg rounded-full p-8 shadow-lg flex items-center gap-4 border-4 border-[#EC3186] text-left ${className}`}
    >
        <div className="flex-shrink-0">
            {icon}
        </div>

        <div>
            <h3 className="font-bold text-xl text-[#1c3e7bff]">{title}</h3>
            <p className="max-w-md text-[#0d3a8eff] text-lg">{desc}</p>
        </div>
    </div>
);

const FeatureSection = () => {
    return (
        <section className="relative py-20 px-6 md:px-20 bg-[#FCDD27] ">

            <div className="text-center mb-16">
                <h2 className="text-3xl text-[#0B61FF] md:text-6xl font-bold">
                    The <span className="text-[#EC3186]">Power</span> Behind Our{" "}
                    <span className="text-[#EC3186]">Platform</span>
                </h2>
                <p className="text-gray-700 text-2xl mt-4 font-semibold max-w-2xl mx-auto">
                    Everything you need to engage customers, boost loyalty, and grow
                    your business—all in one seamless solution
                </p>
            </div>

            <div className="relative flex justify-center items-center py-16">
                {/* Central Circle */}
                <div className="w-[550px] h-[550px] rounded-full bg-[#EC3186] flex items-center justify-center">
                    <Sparkle size={380} color="#FFE7D9" fill="#FFE7D9" />
                </div>

                {/* Feature Cards around the circle at corners */}
                <div className="absolute inset-0 flex items-center justify-center">
                    {/* Top-left (45°) */}
                    <FeatureCard
                        {...features[0]}
                        className="absolute transform md:-translate-x-[380px] -translate-y-[80px]  md:-translate-y-[130px]"
                    />
                    {/* Top-right (135°) */}
                    <FeatureCard
                        {...features[1]}
                        className="absolute transform md:translate-x-[330px] -translate-y-[240px] "
                    />
                    {/* Bottom-left (225°) */}
                    <FeatureCard
                        {...features[2]}
                        className="absolute transform md:-translate-x-[280px] translate-y-[260px] md:translate-y-[280px] "
                    />
                    {/* Bottom-right (315°) */}
                    <FeatureCard
                        {...features[3]}
                        className="absolute transform md:translate-x-[350px] translate-y-[80px]  md:translate-y-[170px] "
                    />
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
