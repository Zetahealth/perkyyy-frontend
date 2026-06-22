import React, { useState } from "react";
import { MapPin, Phone, Mail, ArrowRight, User, MessageSquare, Headphones, Zap, Users, } from "lucide-react";
import { Link } from "react-router-dom";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import { FaMinus, FaPlus, FaHeadset, FaBolt, FaUsers } from "react-icons/fa";
import contactImage from "../assets/contactus_hero.png";
contactImage

const ContactUs = () => {
    const [faqOpen, setFaqOpen] = useState(null);
    const toggleFaq = (index) => setFaqOpen(faqOpen === index ? null : index);

    const faqs = [
        {
            question: "What is Perkyyy?",
            answer:
                "Perkyyy is a digital customer loyalty platform that replaces traditional paper punch cards with an easy-to-use rewards system. Customers can collect stamps, points, or rewards by scanning at checkout, while businesses can manage and track loyalty programs effortlessly to increase repeat customers and engagement.",
        },
        {
            question: "How do I sign up?",
            answer:
                "Signing up is quick and simple. Just visit the Perkyyy website, click on “Sign Up,” and create your account using your email or mobile number. Once registered, you can start exploring and using the platform immediately.",
        },
        {
            question: "Can I use it on multiple devices?",
            answer:
                "Yes, Perkyyy is accessible across multiple devices. You can log in from your smartphone, tablet, or desktop, and your data will stay synced in real-time for a seamless experience.",
        },
        {
            question: "Is there a cost involved?",
            answer:
                "Perkyyy offers a free trial so you can explore its features risk-free. After the trial, pricing may vary based on the plan and features you choose, with no hidden charges.",
        },
        {
            question: "How secure is my data?",
            answer:
                "Perkyyy prioritizes data security and uses modern encryption and secure systems to protect your information. Your data is handled with strict privacy measures to ensure it remains safe and confidential.",
        },
    ];

    const supportFeatures = [
        {
            icon: <FaHeadset size={40} className="text-[#EC3186]" />,
            title: "24/7 Support",
            description: "We are always available to help you anytime",
        },
        {
            icon: <FaBolt size={40} className="text-[#EC3186]" />,
            title: "Fast Response",
            description: "Get quick replies within a few hours",
        },
        {
            icon: <FaUsers size={40} className="text-[#EC3186]" />,
            title: "Dedicated Team",
            description: "Experts ready to support your business",
        },
    ];

    return (
        <div className="bg-[#fcd600] pt-12">

            {/* ================= HERO ================= */}
            <section className="min-h-[80vh] flex items-center px-6 py-20 bg-[#fcd600]">
                <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-10">

                    {/* LEFT */}
                    <div className="md:w-1/2 text-center md:text-left">
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            <span className="text-[#EC3186]">Get in Touch</span> <br />
                            <span className="text-[#0B61FF]">with Perkyy</span>
                        </h1>

                        <p className="mt-6 text-lg md:text-xl text-[#153571]">
                            Have questions, feedback, or need support?
                            Our team is here to help you grow your business smoothly.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

                            <Link
                                to="/register"
                                className="px-8 py-4 bg-[#EC3186] text-white rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition"
                            >
                                Get Started <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/pricing"
                                className="px-8 py-4 border-2 border-[#EC3186] text-[#EC3186] rounded-full font-semibold hover:bg-[#EC3186] hover:text-white transition"
                            >
                                View Plans
                            </Link>

                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="w-full md:w-[45%] flex justify-center pt-12">

                        <div className="w-[300px] h-[300px] md:w-[680px] md:h-[400px] rounded-3xl shadow-[0_-10px_25px_rgba(0,0,0,0.15),0_10px_25px_rgba(0,0,0,0.15)] overflow-hidden">

                            <img
                                src={contactImage} // 👈 add your image
                                alt="Contact illustration"
                                className="w-full h-full object-cover"
                            />

                        </div>

                    </div>

                </div>
            </section>


            {/* ================= CONTACT INFO ================= */}
            <section className="py-20 px-6 bg-[#fbe672]">

                <div className="max-w-5xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#0B61FF]">Get in</span>{" "}
                        <span className="text-[#EC3186]">Touch</span>
                    </h2>

                    <p className="text-gray-600 mt-4 text-lg">
                        Reach out to us through any of the following ways.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

                    {/* ADDRESS */}
                    <div className="bg-white rounded-3xl p-8 text-center shadow-md">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#EC3186]/10 text-[#EC3186]">
                            <MapPin size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-[#103373]">Address</h3>
                        <p className="text-gray-600 mt-3">
                            Makati City, Metro Manila, Philippines
                        </p>
                    </div>

                    {/* PHONE */}
                    <div className="bg-white rounded-3xl p-8 text-center shadow-md">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#EC3186]/10 text-[#EC3186]">
                            <Phone size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-[#103373]">Phone</h3>
                        <p className="text-gray-600 mt-3">+63 912 345 6789</p>
                    </div>

                    {/* EMAIL */}
                    <div className="bg-white rounded-3xl p-8 text-center shadow-md">
                        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#EC3186]/10 text-[#EC3186]">
                            <Mail size={28} />
                        </div>
                        <h3 className="text-xl font-semibold text-[#103373]">Email</h3>
                        <p className="text-gray-600 mt-3">support@perkyy.ph</p>
                    </div>

                </div>
            </section>

            {/* ================= Support Features ================= */}
            <section className="bg-[#FCDD27] py-20 px-6">

                {/* HEADING */}
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-bold">
                        <span className="text-[#0B61FF]">Why Contact</span>{" "}
                        <span className="text-[#EC3186]">Perkyy?</span>
                    </h2>

                    <p className="text-[#153571] mt-4 text-lg">
                        Our team is committed to helping your business succeed with fast and reliable support.
                    </p>
                </div>

                {/* FEATURES STRIP */}
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center gap-12 md:gap-0">

                    {supportFeatures.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center">

                            {/* ICON */}
                            <div className="bg-white rounded-full p-5 mb-4 shadow-md">
                                {feature.icon}
                            </div>

                            {/* TITLE */}
                            <h3 className="text-[#0B61FF] text-xl md:text-2xl font-bold mb-2">
                                {feature.title}
                            </h3>

                            {/* DESCRIPTION */}
                            <p className="text-[#153571] text-base md:text-lg max-w-xs">
                                {feature.description}
                            </p>

                        </div>
                    ))}

                </div>
            </section>

            {/* ================= CONTACT FORM ================= */}
            <section className="py-20 px-6">

                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#EC3186]">
                        Send us a Message
                    </h2>
                    <p className="text-gray-600 mt-4">
                        Fill out the form and our team will get back to you shortly.
                    </p>
                </div>


                <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl p-10 shadow-xl">

                    <form className="space-y-6">

                        {/* NAME */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-[#103373]">
                                Full Name
                            </label>

                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-[#103373]">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                />
                            </div>
                        </div>

                        {/* MESSAGE */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-[#103373]">
                                Message
                            </label>

                            <div className="relative">
                                <MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />

                                <textarea
                                    rows="4"
                                    placeholder="Write your message here..."
                                    className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                ></textarea>
                            </div>
                        </div>

                        {/* SUGGESTION TEXT */}
                        <p className="text-sm text-gray-500 text-center">
                            💡 Tip: Include details like your business name or issue for faster response.
                        </p>

                        {/* BUTTON */}
                        <div className="flex justify-center pt-2">
                            <NeonGradientButton
                                label="Send Message"
                                rounded="full"
                                className="px-10 py-4 text-lg"
                            />
                        </div>

                    </form>

                </div>
            </section>

            <section className=" py-12 px-6 bg-[#FCDD27]">
                <h2 className="text-3xl md:text-6xl text-center font-bold pt-12 ">
                    <span className="text-[#EC3186]">Frequently </span>
                    <span className="text-[#0B61FF]">Asked</span>
                    <span className="text-[#EC3186]">Questions </span>
                </h2>
                <p className="text-gray-700 text-2xl py-8 font-semibold max-w-3xl mx-auto">
                    Everything you need to know about Perkyyy and how it works
                </p>
                <div className="max-w-4xl mx-auto">
                    {faqs.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-3xl border-2 border-[#FF6A4D] shadow mb-4 p-6 cursor-pointer"
                            onClick={() => toggleFaq(i)}
                        >
                            <div className="flex justify-between items-center">
                                <p className="font-semibold px-2 text-lg">{item.question}</p>
                                {faqOpen === i ? (
                                    <FaMinus className="text-[#FF6A4D]" />
                                ) : (
                                    <FaPlus className="text-[#FF6A4D]" />
                                )}
                            </div>
                            {faqOpen === i && (
                                <p className="text-gray-600 mt-2 leading-relaxed transition-all duration-300">
                                    {item.answer}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </section>
            {/* ================= CTA ================= */}
            <section className="relative py-20 px-6 text-center">

                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#EC3186]">
                        Need Immediate Help?
                    </h2>

                    <p className="mt-4 text-lg text-[#153571]">
                        Our team is ready to assist you anytime.
                    </p>

                    <div className="mt-8">
                        <Link
                            to="/register"
                            className="px-10 py-5 bg-[#EC3186] text-white rounded-full text-lg font-semibold flex items-center gap-2 justify-center hover:scale-105 transition"
                        >
                            Get Started <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

            </section>

        </div>
    );
};

export default ContactUs;