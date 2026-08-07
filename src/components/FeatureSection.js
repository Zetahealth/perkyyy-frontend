import React from "react";
import { FaUsers, FaMobileAlt, FaGift, FaHeadset } from "react-icons/fa";
import { Sparkle } from "lucide-react";

const features = [
    {
        title: "Boost Customer Retention",
        desc: "Turn one-time buyers into loyal customers.",
        icon: <FaUsers className="text-white w-8 h-8" />,
    },
    {
        title: "Seamless Experience",
        desc: "Quick setup, easy to use, and accessible on any device.",
        icon: <FaMobileAlt className="text-white w-8 h-8" />,
    },
    {
        title: "Ongoing Support",
        desc: "Dedicated assistance and continuous platform improvements.",
        icon: <FaHeadset className="text-white w-8 h-8" />,
    },
    {
        title: "Personalized Rewards",
        desc: "Create meaningful rewards that keep customers engaged.",
        icon: <FaGift className="text-white w-8 h-8" />,
    },
];

const FeatureCard = ({ title, desc, icon, className }) => (
  <div
    className={`
      bg-white/15
      backdrop-blur-md
      rounded-full
      p-6
      shadow-[0_12px_35px_rgba(0,0,0,0.12)]
      border
      border-white/30
      flex
      items-center
      gap-5
      text-left
      hover:bg-white/20
      hover:scale-105
      transition-all
      duration-300
      ${className}
    `}
  >
    {/* Icon */}
    <div
      className="
      w-16
      h-16
      rounded-full
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      flex
      items-center
      justify-center
      text-white
      shadow-lg
      flex-shrink-0
      "
    >
      {icon}
    </div>

    {/* Content */}
    <div>
      <h3 className="font-bold text-xl text-[#1e1b4b]">
        {title}
      </h3>

      <p className="max-w-md text-gray-600 text-lg leading-7">
        {desc}
      </p>
    </div>
  </div>
);

const FeatureSection = () => {
    return (
       <section className="relative py-24 px-6 md:px-20 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">

        <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
<div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

           <div className="text-center mb-20">

  <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
    The Power Behind Our Platform
  </h2>

  <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto leading-8">
    Everything you need to engage customers, increase loyalty, and grow your
    business from one powerful platform.
  </p>

</div>
            <div className="relative flex justify-center items-center py-16">
                {/* Central Circle */}
              <div
  className="
  w-[550px]
  h-[550px]
  rounded-full
  bg-gradient-to-br
  from-pink-500
  via-purple-700
  to-blue-600
  flex
  items-center
  justify-center
  shadow-[0_30px_80px_rgba(124,58,237,0.35)]
  "
>
  <Sparkle
    size={330}
    color="white"
    fill="white"
    className="opacity-90"
  />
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
                        className="absolute transform md:-translate-x-[280px] translate-y-[260px] md:translate-y-[260px] "
                    />
                    {/* Bottom-right (315°) */}
                    <FeatureCard
                        {...features[3]}
                        className="absolute transform md:translate-x-[350px] translate-y-[80px]  md:translate-y-[150px] "
                    />
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
