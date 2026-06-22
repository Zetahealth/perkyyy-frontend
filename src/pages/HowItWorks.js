import React, { useEffect, useMemo, useRef, useState } from "react";
import { UserPlus, Store, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import howItWorksImg from "../assets/Gemini_Generated_Image_8qp66h8qp66h8qp6-removebg-preview.png";
import merchantImg from "../assets/Gemini_Generated_Image_ruep0xruep0xruep-removebg-preview.png";
import { Link } from "react-router-dom";
// 🔹 Merchant Steps
const merchantSteps = [
    { id: 1, title: "Sign Up", description: "Create your merchant account.", icon: <UserPlus size={64} /> },
    { id: 2, title: "Create Business", description: "Add your business.", icon: <Store size={64} /> },
    { id: 3, title: "Create Program", description: "Setup loyalty programs.", icon: <ShoppingBag size={64} /> },
    { id: 4, title: "Reward Customers", description: "Customers scan & earn.", icon: <Truck size={64} /> },
    { id: 5, title: "Grow Business", description: "Increase repeat customers.", icon: <Store size={64} /> },
];

// 🔹 User Steps
const userSteps = [
    {
        id: 1,
        title: "Sign Up",
        description:
            "Create your account in just a few seconds using your mobile or email. Start your loyalty journey instantly without any hassle.",
        icon: <UserPlus size={64} />,
    },
    {
        id: 2,
        title: "Discover Stores",
        description:
            "Explore nearby stores and businesses offering exciting loyalty programs. Find the best places to shop and earn rewards.",
        icon: <Store size={64} />,
    },
    {
        id: 3,
        title: "Shop & Scan",
        description:
            "Shop as usual and scan the QR code at checkout to collect stamps. No physical cards needed—everything is digital and seamless.",
        icon: <ShoppingBag size={64} />,
    },
    {
        id: 4,
        title: "Collect Rewards",
        description:
            "Earn stamps automatically every time you visit your favorite stores. Track your progress and see how close you are to rewards.",
        icon: <Truck size={64} />,
    },
    {
        id: 5,
        title: "Redeem",
        description:
            "Once your loyalty card is full, redeem rewards instantly at the store. Enjoy exclusive perks, discounts, or free items easily.",
        icon: <Store size={64} />,
    },
];

// Utility: build smooth cubic path through points (alternating left/right)
function buildPath(points) {
    if (!points.length) return "";
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const midX = (p0.x + p1.x) / 2;
        // create an S-like curve between points
        d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
}

const ZigZagFlow = ({ steps }) => {
    const activeSteps = steps;
    const containerRef = useRef(null);
    const cardRefs = useRef([]);
    const [pathD, setPathD] = useState("");
    const [dotProgress, setDotProgress] = useState(0);

    // Measure card centers and build path
    useEffect(() => {
        const measure = () => {
            if (!containerRef.current) return;
            const cRect = containerRef.current.getBoundingClientRect();
            const pts = cardRefs.current
                .map((el) => {
                    if (!el) return null;
                    const r = el.getBoundingClientRect();
                    return {
                        x: r.left - cRect.left + r.width / 2,
                        y: r.top - cRect.top + r.height / 2,
                    };
                })
                .filter(Boolean);

            const d = buildPath(pts);
            setPathD(d);
        };

        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    // Animate dot along the path (loop)
    useEffect(() => {
        let raf;
        const start = performance.now();
        const duration = 5000; // 5s loop
        const tick = (t) => {
            const p = ((t - start) % duration) / duration; // 0..1
            setDotProgress(p);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    // Precompute path length for dot positioning
    const [pathLength, setPathLength] = useState(0);
    const pathRef = useRef(null);
    useEffect(() => {
        if (pathRef.current) {
            try {
                setPathLength(pathRef.current.getTotalLength());
            } catch (e) { }
        }
    }, [pathD]);

    const dotPos = useMemo(() => {
        if (!pathRef.current || !pathLength) return { x: 0, y: 0 };
        const len = pathLength * dotProgress;
        const p = pathRef.current.getPointAtLength(len);
        return { x: p.x, y: p.y };
    }, [dotProgress, pathLength]);

    return (
        <div ref={containerRef} className="relative w-full flex flex-col items-center">
            {/* Dynamic SVG path exactly through card centers */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                    ref={pathRef}
                    d={pathD}
                    stroke="#e5e7eb"
                    strokeWidth="3"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                />

                {/* Animated dot traveling along the path */}
                {pathD && (
                    <circle cx={dotPos.x} cy={dotPos.y} r="8" fill="#EC3186" />
                )}
            </svg>

            <div className="space-y-4 w-full">
                {activeSteps.map((step, index) => {
                    const isLeft = index % 2 === 0;

                    return (
                        <div
                            key={step.id}
                            className={`w-full flex ${isLeft ? "justify-start" : "justify-end"}`}
                        >
                            <motion.div
                                ref={(el) => (cardRefs.current[index] = el)}
                                initial={{ opacity: 0, y: 60 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                whileHover={{ scale: 1.05 }}
                                className="w-[45%] bg-white rounded-2xl shadow-md border p-8 flex flex-col items-center justify-center text-center gap-4"
                            >
                                <div className="w-40 h-40 flex items-center justify-center rounded-lg bg-[#EC3186]/10 text-[#EC3186]">
                                    {step.icon}
                                </div>

                                <h3 className="font-semibold text-gray-800 text-base">
                                    {step.title}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {step.description}
                                </p>
                            </motion.div>
                        </div>
                    );
                })}
            </div>

            {/* Interaction hint */}
            <div className="mt-16 text-sm text-gray-500">
                Flow → Create • Engage • Reward • Grow
            </div>
        </div>
    );
};

const HowItWorks = () => {
    return (

        <div className="w-full pt-20 bg-[#fcd600ff]">
            <section className="relative bg-[#fcd600ff] overflow-hidden min-h-[80vh] flex items-center">

                {/* Pink Circle Background */}
                {/* <div
                    className="absolute -right-60 -top-60 w-[800px] h-[800px] rounded-full z-0"
                    style={{ background: "#EC3186" }}
                /> */}

                <div className="max-w-8xl mx-auto px-6 sm:px-10 md:px-24 relative z-10 w-full">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">

                        {/* LEFT CONTENT */}
                        <div className="w-full md:w-[50%] text-center md:text-left">

                            <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl leading-tight">
                                <span className="block text-[#EC3186]">
                                    How Perkyy Works
                                </span>
                                <span className="block text-[#0B61FF]">
                                    Simple. Smart. Powerful.
                                </span>
                            </h1>

                            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-[#153571] max-w-2xl">
                                Discover how businesses create loyalty programs and how customers
                                earn rewards — all in one seamless digital experience.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">

                                {/* CTA */}
                                <Link
                                    to="/register"
                                    className="px-8 py-4 bg-[#EC3186] text-white rounded-full text-lg font-semibold flex items-center gap-2 hover:scale-105 transition"
                                >
                                    Get Started <ArrowRight size={18} />
                                </Link>

                                {/* <Link
                                    to="#flow"
                                    className="text-[#0B61FF] font-semibold text-lg flex items-center gap-2"
                                >
                                    See How It Works <ArrowRight size={16} />
                                </Link> */}
                            </div>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="w-full md:w-[50%] flex justify-center">
                            <img
                                src={howItWorksImg}
                                alt="How it works"
                                className="w-full max-w-[650px] h-[450px] object-fill"
                            />
                        </div>

                    </div>
                </div>
            </section>
            <div className="w-full max-w-8xl min-h-screen mx-auto bg-[#fbe672] px-4 md:px-10 lg:px-16 ">
                {/* <div className="text-center mb-12 ">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
                            How <span className="text-[#EC3186]">Perkyy</span> Works </h1>
                        <p className="text-xl text-gray-600 mt-3"> A complete ecosystem connecting businesses and customers </p>
                    </div>
                </div> */}
                {/* <div className="w-full min-h-screen bg-gray-50 px-4 md:px-10 lg:px-16 py-14"> 
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            How <span className="text-[#EC3186]">Perkyy</span> Works </h1>
                        <p className="text-gray-600 mt-3"> A complete ecosystem connecting businesses and customers </p>
                    </div>
                </div> */}

                {/* MERCHANT FLOW */}
                <div className="mb-20">
                    <section className="relative bg-[#fbe672] py-20">
                        <div className="max-w-7xl mx-auto px-6">

                            {/* Heading */}
                            <h2 className="text-3xl md:text-6xl font-bold text-center mb-16">
                                <span className="text-[#0B61FF]">
                                    How <span className="text-[#EC3186]">Perkyy</span> Works <br />
                                </span>
                                <span className="text-[#EC3186]">for Merchants</span>
                            </h2>

                            <div className="grid md:grid-cols-2 items-center gap-10">

                                {/* LEFT SIDE → STEPS */}
                                <div className="flex flex-col gap-14 items-center">

                                    {merchantSteps.map((step, index) => (
                                        <div
                                            key={step.id}
                                            className="flex items-center w-full max-w-xs"
                                        >
                                            {/* TEXT */}
                                            <div className="mt-5 pr-6 text-center">
                                                <h3 className="text-2xl font-semibold text-[#103373]">
                                                    {step.title}
                                                </h3>
                                                <p className="text-[#256ef6] mt-2 max-w-sm text-lg">
                                                    {step.description}
                                                </p>
                                            </div>

                                            {/* ICON */}
                                            <div className="ml-auto flex-shrink-0">
                                                <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-[#EC3186] text-white shadow-lg">
                                                    {step.icon}
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                {/* RIGHT SIDE → IMAGE */}
                                <div className="flex justify-center relative">

                                    {/* Background Circle */}
                                    <div className="absolute w-[600px] h-[600px] rounded-full bg-[#EC3186] opacity-90" />

                                    {/* IMAGE */}
                                    <img
                                        src={merchantImg}
                                        alt="Merchant flow"
                                        className="relative z-10 w-[300px] md:w-[350px] object-contain"
                                    />

                                    {/* Shadow */}
                                    <div className="absolute bottom-0 w-[250px] h-[40px] bg-black/30 blur-lg rounded-full" />
                                </div>

                            </div>
                        </div>
                    </section>
                </div>


            </div>
            <section className="pb-12">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <h2 className="text-3xl md:text-6xl font-bold text-center mb-16">
                        <span className="text-[#0B61FF]">
                            How <span className="text-[#EC3186]">Perkyy</span> Works
                        </span>
                        <br />
                        <span className="text-[#EC3186]">for Customers</span>
                    </h2>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {userSteps.map((step, index) => (
                            <div
                                key={step.id}
                                className="bg-white rounded-[30px] shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition duration-300"
                            >
                                {/* Icon */}
                                <div className="w-32 h-32 flex items-center justify-center rounded-full border-4 border-[#EC3186]  text-[#EC3186] mb-6">
                                    {step.icon}
                                </div>

                                {/* Step Number */}
                                {/* <div className="text-sm font-bold text-[#EC3186] mb-2">
                                    STEP {index + 1}
                                </div> */}

                                {/* Title */}
                                <h3 className="text-xl font-semibold text-[#103373] mb-3">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[#256ef6] text-base">
                                    {step.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowItWorks;
