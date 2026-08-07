import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import headerRight from "../assets/hero-right (2).png";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";

export default function Hero() {


  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640); // Tailwind sm breakpoint
    };

    handleResize(); // run once
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <header className="relative min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">

      {/* Decorative Peach Circle */}

<div
  className="absolute -right-56 -top-56 w-[800px] h-[800px] rounded-full z-0 pointer-events-none opacity-90"
  style={{
    background:
      "radial-gradient(circle at top right, #EC3186 0%, #7C3AED 55%, #2563EB 100%)",
  }}
  aria-hidden="true"
/>

      <div className="max-w-8xl mx-auto px-6 lg:px-16 relative z-10 w-full">

        <div className="grid lg:grid-cols-2 gap-2 md:gap-12 items-center">

          {/* LEFT */}

          <div>

            {/* Badge */}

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
              Smart Loyalty Platform
            </span>

            {/* Heading */}

            <h1 className="mt-8 text-4xl lg:text-7xl font-bold leading-tight">

              <span className="block text-[#1e1b4b]">
                Supercharge Your
              </span>

              <span
                className="
            bg-gradient-to-r
            from-pink-500
            via-purple-700
            to-blue-600
            bg-clip-text
            text-transparent
            "
              >
                Customer Loyalty
              </span>

            </h1>

            {/* Description */}

            <p className="mt-6 text-xl lg:text-2xl text-gray-50 md:text-gray-500 max-w-2xl leading-9">
              Transform traditional loyalty cards into a powerful digital rewards
              experience that keeps customers engaged, returning, and spending
              more.
            </p>

            {/* Buttons */}

            <div className="mt-2 md:mt-10 flex flex-wrap gap-5 justify-center">

              <NeonGradientButton
                label="Start Free Trial"
                to="/register"
                icon={<ArrowRight size={18} />}
                rounded="full"
              customColors={{
            from: "#ff7cb7",
            via: "#7e22ce",
            to: "#2563eb",
            shadow: "#7e22ce",
          }}
                className="px-8 py-5 text-lg"
              />

              <Link
                to="#app"
                className="
            inline-flex
            items-center
            gap-2
            px-8
            py-5
            rounded-full
            border
            border-purple-200
            bg-white
            text-[#1e1b4b]
            font-semibold
            hover:bg-pink-50
            transition-all
            "
              >
                Discover our App
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

          {/* RIGHT */}

          <div className="w-full md:basis-[35%] flex justify-center md:justify-end mt-0 md:mt-32 mb-8 md:mb-0">

            <div className="relative w-full max-w-[500px] aspect-[3/4] rounded-3xl overflow-hidden">

              <img

                src={headerRight}

                alt="App preview"

                className="w-full md:h-[600px] object-contain rounded-3xl"

              />

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}
