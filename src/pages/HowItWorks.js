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
        <div
            className="
  min-h-screen
  relative
  overflow-hidden
  bg-gradient-to-br
  from-pink-50
  via-white
  to-blue-50
  py-8
  lg:pt-24
  "
        >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

            {/* ================= HERO ================= */}

            <section className="relative overflow-hidden px-6 lg:px-10 py-20">

                {/* Background Glow */}

                <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-[140px]" />

                <div className="relative max-w-8xl mx-auto">

                    <div className="grid lg:grid-cols-2 items-center gap-16">

                        {/* LEFT */}

                        <div>

                            <span
                                className="
                    inline-flex
                    items-center
                    px-5
                    py-2
                    rounded-full
                    bg-gradient-to-r
                    from-pink-100
                    via-purple-100
                    to-blue-100
                    text-[#EC3186]
                    font-semibold
                    mb-6
                    "
                            >
                                🚀 Complete Loyalty Journey
                            </span>

                            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-[#1e1b4b]">

                                How

                                <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                                    {" "}Perkyyy{" "}
                                </span>

                                Works

                            </h1>

                            <p className="mt-8 text-xl leading-9 text-gray-500 max-w-2xl">

                                Discover how merchants build powerful loyalty programs and
                                how customers earn rewards through one seamless digital
                                experience.

                            </p>

                            <div className="flex flex-wrap gap-5 mt-10">

                                <Link
                                    to="/register"
                                    className="
                        px-8
                        py-4
                        rounded-2xl
                        bg-gradient-to-r
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        text-white
                        font-semibold
                        shadow-xl
                        hover:scale-105
                        transition-all
                        "
                                >
                                    Get Started
                                </Link>

                                <Link
                                    to="/pricing"
                                    className="
                        px-8
                        py-4
                        rounded-2xl
                        border-2
                        border-[#EC3186]
                        text-[#EC3186]
                        font-semibold
                        hover:bg-pink-50
                        transition-all
                        "
                                >
                                    View Plans
                                </Link>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div
                            className="
                bg-gradient-to-br
                from-pink-500
                via-purple-700
                to-blue-600
                p-[1px]
                rounded-[36px]
                shadow-2xl
                "
                        >

                            <div
                                className="
                    relative
                    bg-white/95
                    backdrop-blur-xl
                    rounded-[36px]
                    overflow-hidden
                   
                    "
                            >

                                {/* Glow */}

                                <div className="absolute -top-12 -right-12 w-44 h-44 bg-pink-400/10 rounded-full blur-3xl"></div>

                                <img
                                    src={howItWorksImg}
                                    alt="How Perkyyy Works"
                                    className="
                        w-full
                        h-[500px]
                        object-fill
                        "
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            <div className="w-full max-w-8xl min-h-screen mx-auto px-4 md:px-10 lg:px-16 relative overflow-hidden">

                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-96 h-96  bg-blue-400/10 blur-[140px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-96 h-96  bg-pink-400/10 blur-[140px] rounded-full" />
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
                    <section className="relative  pb-10">
                        <div className="max-w-7xl mx-auto px-6">

                            {/* Heading */}
                            <h2 className="text-3xl md:text-6xl font-bold text-center mb-16">
                                <span className="text-[#1e1b4b]">
                                    How <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                                        {" "}Perkyyy{" "}
                                    </span>
                                    Works<br />
                                </span>

                                <span className="text-[#1e1b4b]">
                                    for Merchants
                                </span>
                            </h2>

                            <div className="grid md:grid-cols-2 items-center gap-10">

                                {/* LEFT SIDE → STEPS */}
                                <div className="flex flex-col gap-8 items-center">

                                    {merchantSteps.map((step, index) => (
                                        <div
                                            key={step.id}
                                            className="flex items-center w-full max-w-xs"
                                        >
                                            {/* TEXT */}
                                            <div className="mt-5 pr-6 text-center">
                                                <h3 className="text-3xl font-semibold text-[#1e1b4b]">
                                                    {step.title}
                                                </h3>
                                                <p className="text-gray-500 mt-2 max-w-sm text-lg">
                                                    {step.description}
                                                </p>
                                            </div>

                                            {/* ICON */}
                                            <div className="ml-auto flex-shrink-0">
                                                <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white shadow-lg">
                                                    {step.icon}
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                {/* RIGHT SIDE → IMAGE */}
                                <div className="flex justify-center relative">

                                    {/* Background Circle */}
                                    <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 opacity-90" />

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


            <section className="py-12 px-6 relative overflow-hidden">

                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

                <div className="relative max-w-7xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-16">

                        <h2 className="text-3xl md:text-6xl font-bold text-[#1e1b4b]">
                            How <span className="text-[#EC3186]">Perkyyy</span> Works
                            <br />
                            <span className="text-[#1e1b4b]">
                                for Customers
                            </span>
                        </h2>

                        <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                            Enjoy a seamless loyalty experience with just a few simple steps.
                        </p>

                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {userSteps.map((step, index) => (

                            <div
                                key={step.id}
                                className="
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-700
                    to-blue-600
                    p-[1px]
                    rounded-[32px]
                    shadow-2xl
                    hover:shadow-purple-300/40
                    hover:scale-[1.03]
                    transition-all
                    duration-300
                    "
                            >

                                <div
                                    className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[32px]
                        p-8
                        h-full
                        overflow-hidden
                        flex
                        flex-col
                        items-center
                        text-center
                        "
                                >

                                    {/* Glow */}
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

                                    {/* Step Badge */}
                                    <div className="absolute top-5 right-5">
                                        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 text-[#EC3186] text-xs font-bold">
                                            Step {index + 1}
                                        </span>
                                    </div>

                                    {/* Icon */}
                                    <div
                                        className="
                            w-24
                            h-24
                            rounded-3xl
                            bg-gradient-to-br
                            from-pink-500
                            via-purple-700
                            to-blue-600
                            text-white
                            flex
                            items-center
                            justify-center
                            shadow-xl
                            mb-8
                            "
                                    >
                                        {step.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold text-[#1e1b4b] mb-4">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-lg text-gray-500 leading-8">
                                        {step.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>
        </div>
    );
};

export default HowItWorks;
