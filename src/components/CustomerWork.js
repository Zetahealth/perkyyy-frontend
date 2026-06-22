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
            icon: <FaStar className="text-[#FF6A4D] w-8 h-8" />,
        },
        {
            title: "Redeem",
            description: "Once your card is full, redeem your reward instantly at the store.",
            icon: <FaGift className="text-[#FF6A4D] w-8 h-8" />,
        },
    ];

    return (
        <section className="relative bg-[#fcd600ff] overflow-hidden pt-20">
            {/* Background gradient */}
            <div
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
            />
            <div className="max-w-7xl mx-auto relative z-10 px-6">
                {/* ✅ Centered Heading */}
                <h2 className="text-3xl md:text-6xl font-bold leading-tight text-center mb-12">
                    <span className="text-[#0B61FF]">
                        How <span className="text-[#EC3186]">Perkyyy</span> Works <br /> for
                    </span>{" "}
                    <span className="text-[#EC3186]">Customer</span>
                </h2>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 items-center gap-4 py-12">
                    {/* Left steps */}
                    <div className="flex flex-col gap-14 relative">
                        {/* vertical line */}
                        {/* <div className="absolute left-1/2 transform -translate-x-1/2 top-6 bottom-6 w-[2px] bg-[#FF6A4D]/40" /> */}

                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center relative">
                                {/* Circle with icon */}
                                <div
                                    className={`relative z-10 flex items-center justify-center w-24 h-24 rounded-full shadow-md
                                    ${index === 0 ? "bg-[#FF6A4D] text-white" : "border-4 border-[#FF6A4D] text-[#FF6A4D]"}`}
                                >
                                    {step.icon}

                                    {/* Number badge (blue circle) */}
                                    <div className="absolute -top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-[#0B61FF] text-white text-xs font-bold">
                                        {index + 1}
                                    </div>
                                </div>

                                {/* Text below */}
                                <div className="text-center m-4">
                                    <h3 className="font-semibold text-3xl pb-2 text-[#103373ff]">
                                        {step.title}
                                    </h3>
                                    <p className="text-[#256ef6ff] max-w-xs text-xl md:text-xl">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Phone Image */}
                    <div className="flex justify-center relative py-4">
                        {/* Background Circle */}
                        <div
                            className="absolute  w-[680px] h-[680px] rounded-full z-0 pointer-events-none"
                            style={{ background: "#EC3186" }}
                            aria-hidden="true"
                        />

                        {/* Phone Image */}
                        <img
                            src={Phone}
                            alt="App preview"
                            className="relative z-10 w-[320px] md:w-[320px] -mt-16 object-contain"
                        />

                        {/* Shadow Effect */}
                        <div className="absolute bottom-0 translate-y-6 w-[300px] h-[40px] bg-black/30 blur-lg rounded-full z-0" />
                    </div>

                </div>
            </div >
            <div className="bg-[#ffee8aff]  py-12">
                <h2 className="text-3xl md:text-6xl text-center font-bold mb-12">
                    <span className="text-[#0B61FF]">
                        Our <span className="text-[#EC3186]">Partners</span>
                    </span>
                </h2>
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between text-center md:gap-0">
                    <div className="flex flex-col items-center">
                        <div className="rounded-md p-4 mb-4 flex flex-row items-center justify-center gap-12">
                            <h1 className="w-40 h-14 bg-[#EC3186] "></h1>
                            <h1 className="w-40 h-14 bg-[#D9D9D9] "></h1>
                            <h1 className="w-40 h-14 bg-[#EC3186] "></h1>
                            <h1 className="w-40 h-14 bg-[#D9D9D9] "></h1>
                            <h1 className="w-40 h-14 bg-[#EC3186] "></h1>
                            <h1 className="w-40 h-14 bg-[#D9D9D9] "></h1>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}
