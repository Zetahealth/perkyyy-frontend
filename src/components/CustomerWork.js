import React from "react";
import { FaQrcode, FaStar, FaGift } from "react-icons/fa";
import Phone from "../assets/phone_one-removebg-preview.png"; // replace with phone image

export default function CustomersWorks() {
    const steps = [
        {
            title: "Shop & Scan",
            description: "Search your store on Perkyyy and show your QR at checkout.",
            icon: <FaQrcode className="text-white w-10 h-10" />,
        },
        {
            title: "Collect Stamps",
            description: "Each time you visit and scan, you earn stamps automatically.",
            icon: <FaStar className="text-purple-700 w-8 h-8" />,
        },
        {
            title: "Redeem",
            description: "Once your card is full, redeem your reward instantly at the store.",
            icon: <FaGift className="text-purple-700 w-8 h-8" />,
        },
    ];

    return (
        <section className="relative overflow-hidden py-12 bg-gradient-to-br from-pink-50 via-white to-blue-50">

            <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-pink-400/10 blur-[170px] rounded-full" />
            <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-400/10 blur-[170px] rounded-full" />
            {/* Background gradient */}
            {/* <div
                className="absolute inset-0 z-0"
                style={{
                    background: `
                        radial-gradient(
                        ellipse at top left,
                        rgba(11,97,255,0.1) 0%,
                        rgba(11,97,255,0.05) 30%,
                        transparent 55%
                        )
                    `
                }}
            /> */}
            <div className="max-w-7xl mx-auto relative z-10 px-6">


                <h2 className="text-5xl lg:text-6xl text-center font-bold text-[#1e1b4b] mt-5">
                    How Customers<br />
                    <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                        {" "}Use Perkyyy
                    </span>
                </h2>

                <p className="mt-5 text-xl text-gray-500 max-w-2xl mx-auto">
                    Collect stamps, unlock rewards, and enjoy a seamless loyalty experience in just a few steps.
                </p>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 items-center gap-4 py-12">
                    {/* Left steps */}
                    <div className="flex flex-col gap-14 relative">
                        {/* vertical line */}
                        {/* <div className="absolute left-1/2 transform -translate-x-1/2 top-6 bottom-6 w-[2px] bg-gradient-to-br
                        from-pink-500
                        via-purple-700
                        to-blue-600/40" /> */}

                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center relative">
                                {/* Circle with icon */}
                                <div
                                    className={`relative z-10 flex items-center justify-center w-24 h-24 rounded-full shadow-md
                                                            ${index === 0 ? "bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 text-white" : "border-4 border-pink-500 text-[#FF6A4D]"}`}
                                >
                                    {step.icon}

                                    {/* Number badge (blue circle) */}
                                    <div className="absolute -top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-gradient-to-r
                        from-pink-500
                        to-blue-600 text-white text-xs font-bold">
                                        {index + 1}
                                    </div>
                                </div>

                                {/* Text below */}
                                <div className="text-center m-4">
                                    <h3 className="font-semibold text-3xl pb-2 text-[#1e1b4b]">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-500 max-w-xs text-xl md:text-xl">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Phone Image */}
                  {/* Right Phone Image */}
<div className="flex justify-center relative py-8 md:py-4">
  {/* Background Circle */}
  <div
    className="
      absolute
      w-[400px] h-[400px]
      sm:w-[460px] sm:h-[460px]
      md:w-[600px] md:h-[600px]
      lg:w-[680px] lg:h-[680px]
      rounded-full
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      opacity-90
    "
  />

  {/* Phone Image */}
  <img
    src={Phone}
    alt="App preview"
    className="
      relative
      z-10
      w-[200px]
      sm:w-[220px]
      md:w-[260px]
      lg:w-[320px]
      -mt-6
      md:-mt-10
      lg:-mt-16
      object-contain
    "
  />

  {/* Shadow */}
  <div
    className="
      absolute
      bottom-2
      w-[160px]
      sm:w-[220px]
      md:w-[260px]
      lg:w-[300px]
      h-[24px]
      md:h-[30px]
      lg:h-[40px]
      bg-black/30
      blur-lg
      rounded-full
      z-0
    "
  />
</div>

                </div>
            </div >
            <section
                className="
                    relative
                    py-12
                    overflow-hidden
                    bg-gradient-to-r
                    from-[#1e1b4b]
                    via-[#2d2165]
                    to-[#0B61FF]
                    "
            >

                {/* Background Glow */}
                <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-pink-500/20 blur-[150px] rounded-full" />
                <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] bg-blue-500/20 blur-[150px] rounded-full" />

                <div className="relative max-w-7xl mx-auto px-6">

                    {/* Heading */}

                    <div className="text-center mb-16">

                        <span
                            className="
                            inline-flex
                            items-center
                            px-5
                            py-2
                            rounded-full
                            bg-white/10
                            backdrop-blur-xl
                            border
                            border-white/20
                            text-pink-300
                            font-semibold
                            "
                        >
                            Trusted By Leading Brands
                        </span>

                        <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-white">
                            Our Partners
                        </h2>

                        <p className="mt-5 text-xl text-gray-300 max-w-3xl mx-auto leading-8">
                            Businesses across multiple industries trust Perkyyy to deliver
                            rewarding customer experiences and long-term loyalty.
                        </p>

                    </div>

                    {/* Partner Logos */}

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

                        {[1, 2, 3, 4, 5, 6].map((item) => (

                            <div
                                key={item}
                                className="
                            bg-white/10
                            backdrop-blur-xl
                            border
                            border-white/20
                            rounded-3xl
                            h-28
                            flex
                            items-center
                            justify-center
                            shadow-xl
                            hover:bg-white/20
                            hover:scale-105
                            transition-all
                            duration-300
                            "
                            >

                                {/* Replace this with your logo image */}

                                <div
                                    className="
                                w-32
                                h-12
                                rounded-xl
                                bg-gradient-to-r
                                from-pink-500
                                via-purple-600
                                to-blue-600
                                opacity-90
                                "
                                />

                            </div>

                        ))}

                    </div>

                </div>

            </section>
        </section >
    );
}
