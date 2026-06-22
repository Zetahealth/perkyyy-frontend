import React from "react";
import phone1 from "../assets/phone1.png";
import phone2 from "../assets/phone2.png";
import phone3 from "../assets/phone3.png";
import phone4 from "../assets/phone4.png";
import phone5 from "../assets/phone5.png";
import phone6 from "../assets/phone6.png";
import phone7 from "../assets/phone7.png";
import phone8 from "../assets/phone8.png";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Digital Loyalty Cards",
    points: [
      "Store all brand loyalty cards in one place",
      "QR / barcode-based check-ins",
      "No physical cards needed",
    ],
    image: phone1,
  },
  {
    id: 2,
    title: "Points & Rewards Tracking",
    points: [
      "Real-time points balance",
      "Transaction history",
      "Reward progress tracker",
    ],
    image: phone2,
  },
  {
    id: 3,
    title: "Reward Progress",
    points: [
      "Track visits easily",
      "Know how close you are",
      "Unlock rewards faster",
    ],
    image: phone3,
  },
  {
    id: 4,
    title: "Smart Notifications",
    points: [
      "Reward expiry alerts",
      "New offers & cashback updates",
      "Nearby store promotions",
    ],
    image: phone4,
  },
  {
    id: 5,
    title: "Personalized Offers",
    points: [
      "AI-based recommendations",
      "Offers based on behavior",
      "Special day rewards",
    ],
    image: phone5,
  },
  {
    id: 6,
    title: "Smart Discovery",
    points: [
      "Find offers by location",
      "Filter by category",
      "Explore trending stores",
    ],
    image: phone6,
  },
  {
    id: 7,
    title: "Cashback & Wallet",
    points: [
      "In-app wallet",
      "Cashback tracking",
      "Easy redemption",
    ],
    image: phone7,
  },
  {
    id: 8,
    title: "Referral & Social Rewards",
    points: [
      "Refer friends & earn points",
      "Social sharing rewards",
      "Bonus incentives",
    ],
    image: phone8,
  },
];

const UserFeatures = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#fcd600] to-[#fbe672] py-16  pt-24">
      <div className="max-w-7xl mt-12 mx-auto">

        {/* Header */}
        <div className="mb-12 flex items-center justify-between">

          {/* LEFT SIDE */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#EC3186] flex items-center gap-3">
              ⭐ User Features
            </h1>
            <p className="text-lg text-gray-700 mt-2">
              Unlock rewards & offers effortlessly!
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <Link
            to="/business-features"
            className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full 
               bg-gradient-to-r from-[#ff7cb7] to-[#EC3186] 
               text-white font-semibold shadow-md 
               hover:scale-105 transition duration-300"
          >
            Business Features <ArrowRight size={18} />
          </Link>

        </div>

        {/* Grid */}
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

                    <div className="flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow">
                      <span className="text-white font-bold text-sm">
                        {feature.id}.
                      </span>
                    </div>

                    <span className="text-xl">🎁</span>

                    <h3 className="text-lg md:text-4xl font-semibold text-[#6b4b3e]">
                      {feature.title}
                    </h3>
                  </div>

                  {/* POINTS → RESTRICT WIDTH */}
                  <div className="pr-[180px] md:pr-[240px]">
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
      w-[160px] md:w-[300px]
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

export default UserFeatures;