import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import headerRight from "../assets/hero-right.png";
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
    <header className="relative bg-[#fcd600ff] overflow-hidden min-h-[80vh] md:min-h-screen flex items-center">
      {/* Decorative Peach Circle */}
      <div
        className="absolute -right-60 -top-60 w-[850px] h-[850px] rounded-full z-0 pointer-events-none"
        style={{ background: "#EC3186" }}
        aria-hidden="true"
      />

      <div className="max-w-8xl mx-auto px-6 sm:px-10 md:px-16 md:pt-24 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 md:gap-12 w-full">

          {/* Left Content */}
          <div className="relative z-20 w-full md:basis-[65%] text-center md:text-left px-4 sm:px-6 lg:px-4">
            <h1 className="font-bold text-4xl sm:text-4xl md:text-7xl lg:text-[92px] leading-tight md:leading-snug break-words pt-24">
              <span className="block text-[#fcd600ff] md:text-[#EC3186] ">Supercharge Your</span>
              <span className="block text-[#0B61FF]">Customer Loyalty!</span>
            </h1>

            <p className="mt-4 sm:mt-6 font-semibold text-[#153571ff] max-w-full md:max-w-3xl mx-auto md:mx-0 text-lg sm:text-lg md:text-2xl lg:text-3xl leading-snug">
              Turn old-school loyalty cards into smart, digital <br className="hidden md:block" />
              rewards that keep customers coming back for more
            </p>


            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-6">
              {/* Start Free Trial Button */}
              <NeonGradientButton
                label="Start Free Trial"
                to="/register"
                icon={<ArrowRight size={20} />}
                customColors={
                  isMobile
                    ? {
                      from: "#ffffff",
                      via: "#ffffff",
                      to: "#ffffff",
                      // shadow: "#ffffff",
                    }
                    : {
                      from: "#ff7cb7ff",
                      via: "#EC3186",
                      to: "#ff7cb7ff",
                      // shadow: "#EC3186",
                    }
                }
                rounded="full"
                className="
    px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl
    text-[#EC3186] sm:text-white
  "
              />

              {/* Discover App Link */}
              <Link
                to="#app"
                className="
    inline-flex items-center pt-4 gap-2 
    text-[#fcd600ff] sm:text-[#0B61FF] 
    font-semibold text-lg md:text-xl
  "
              >
                Discover our App <ArrowRight size={16} />
              </Link>
            </div>
          </div>


          {/* Right Image */}
          <div className="w-full md:basis-[35%] flex justify-center md:justify-end mt-0 md:mt-16">
            <div className="relative w-full max-w-[500px] aspect-[3/4] rounded-3xl overflow-hidden">
              <img
                src={headerRight}
                alt="App preview"
                className="w-full h-[600px] object-contain rounded-3xl"
              />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
