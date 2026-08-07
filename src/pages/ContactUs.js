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
            icon: <FaHeadset size={40} className="text-[#fff]" />,
            title: "24/7 Support",
            description: "We are always available to help you anytime",
        },
        {
            icon: <FaBolt size={40} className="text-[#fff]" />,
            title: "Fast Response",
            description: "Get quick replies within a few hours",
        },
        {
            icon: <FaUsers size={40} className="text-[#fff]" />,
            title: "Dedicated Team",
            description: "Experts ready to support your business",
        },
    ];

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
  py-8 lg:py-24
  "
        >
            {/* Glow Effects */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

            <main className="relative z-10  py-12 space-y-10">

                {/* ================= HERO ================= */}
                <section className="relative px-6 lg:px-10 overflow-hidden">

                    {/* Background Glow */}


                    <div className="max-w-8xl mx-auto px-6 relative z-10">

                        <div>


                            <div className="grid lg:grid-cols-2 gap-14 items-center">

                                {/* ================= LEFT ================= */}

                                <div>

                                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-100 text-[#EC3186] font-semibold mb-6">

                                        <Headphones size={18} />

                                        Contact Support

                                    </div>

                                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight">

                                        <span className="text-[#1e1b4b]">
                                            We're Here
                                        </span>

                                        <br />

                                        <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                                            To Help You
                                        </span>

                                    </h1>

                                    <p className="mt-8 text-xl leading-9 text-gray-600 max-w-xl">

                                        Have questions about your loyalty programs,
                                        rewards, subscriptions or merchant account?

                                        Our dedicated team is ready to assist you.

                                    </p>

                                    {/* Stats */}

                                    <div className="grid grid-cols-3 gap-4 mt-10">

                                        <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                            <h3 className="text-3xl font-bold text-[#EC3186]">
                                                24/7
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                Support
                                            </p>

                                        </div>

                                        <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                            <h3 className="text-3xl font-bold text-blue-600">
                                                Fast
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                Response
                                            </p>

                                        </div>

                                        <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                                            <h3 className="text-3xl font-bold text-purple-600">
                                                Expert
                                            </h3>

                                            <p className="text-gray-500 mt-1">
                                                Team
                                            </p>

                                        </div>

                                    </div>

                                    {/* Buttons */}

                                    <div className="mt-10 flex flex-wrap gap-5">

                                        <Link
                                            to="/register"
                                            className="
                px-8
                py-4
                rounded-2xl
                text-white
                font-semibold
                bg-gradient-to-r
                from-pink-500
                via-purple-700
                to-blue-600
                shadow-xl
                hover:scale-105
                transition-all
                flex
                items-center
                gap-3
                "
                                        >

                                            Get Started

                                            <ArrowRight size={20} />

                                        </Link>

                                        <Link
                                            to="/pricing"
                                            className="
                px-8
                py-4
                rounded-2xl
                border-2
                border-pink-300
                bg-white
                text-[#1e1b4b]
                font-semibold
                hover:bg-pink-50
                transition-all
                "
                                        >

                                            View Pricing

                                        </Link>

                                    </div>

                                </div>

                                {/* ================= RIGHT ================= */}

                                <div className="relative">

                                    {/* Glow */}

                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-600/20 to-blue-600/20 blur-[70px] rounded-full" />

                                    <div
                                        className="
              relative
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              p-[2px]
              rounded-[32px]
              shadow-2xl
              "
                                    >

                                        <div className="bg-white rounded-[30px] overflow-hidden">

                                            <img
                                                src={contactImage}
                                                alt="Contact"
                                                className="
                  w-full
                  h-[500px]
                  object-cover
                  hover:scale-105
                  transition-transform
                  duration-700
                  "
                                            />

                                        </div>

                                    </div>



                                </div>

                            </div>

                        </div>



                    </div>

                </section>



                {/* ================= CONTACT INFORMATION ================= */}

                <section className=" px-6 relative">

                    {/* Background Glow */}



                    <div className="relative max-w-8xl mx-auto">

                        {/* Heading */}

                        <div className="text-center mb-16">

                            <h2 className="text-5xl font-bold text-[#1e1b4b]">
                                Get In Touch
                            </h2>

                            <p className="mt-5 text-xl text-gray-500 max-w-2xl mx-auto">
                                Reach out to us through any of the following channels.
                                We're always ready to help you.
                            </p>

                        </div>

                        {/* Contact Cards */}

                        <div className="grid md:grid-cols-3 gap-8 px-6 lg:px-10">

                            {/* ADDRESS */}

                            <div
                                className="
        bg-gradient-to-br
        from-pink-500
        via-purple-700
        to-blue-600
        p-[1px]
        rounded-[30px]
        shadow-2xl
        hover:scale-[1.03]
        transition-all
        duration-300
        "
                            >
                                <div
                                    className="
          bg-white/95
          backdrop-blur-xl
          rounded-[30px]
          p-8
          h-full
          relative
          overflow-hidden
          "
                                >

                                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-pink-400/10 rounded-full blur-3xl" />

                                    <div
                                        className="
            w-20
            h-20
            rounded-3xl
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            flex
            items-center
            justify-center
            shadow-xl
            mb-6
            "
                                    >
                                        <MapPin className="text-white" size={34} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                        Address
                                    </h3>

                                    <p className="mt-4 text-lg leading-8 text-gray-500">
                                        Makati City,
                                        Metro Manila,<br />
                                        Philippines
                                    </p>

                                </div>
                            </div>

                            {/* PHONE */}

                            <div
                                className="
        bg-gradient-to-br
        from-pink-500
        via-purple-700
        to-blue-600
        p-[1px]
        rounded-[30px]
        shadow-2xl
        hover:scale-[1.03]
        transition-all
        duration-300
        "
                            >
                                <div
                                    className="
          bg-white/95
          backdrop-blur-xl
          rounded-[30px]
          p-8
          h-full
          relative
          overflow-hidden
          "
                                >

                                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-blue-400/10 rounded-full blur-3xl" />

                                    <div
                                        className="
            w-20
            h-20
            rounded-3xl
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            flex
            items-center
            justify-center
            shadow-xl
            mb-6
            "
                                    >
                                        <Phone className="text-white" size={34} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                        Phone
                                    </h3>

                                    <p className="mt-4 text-lg text-gray-500">
                                        +63 912 345 6789
                                    </p>

                                    <div className="mt-6 inline-flex px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                                        Available 24/7
                                    </div>

                                </div>
                            </div>

                            {/* EMAIL */}

                            <div
                                className="
        bg-gradient-to-br
        from-pink-500
        via-purple-700
        to-blue-600
        p-[1px]
        rounded-[30px]
        shadow-2xl
        hover:scale-[1.03]
        transition-all
        duration-300
        "
                            >
                                <div
                                    className="
          bg-white/95
          backdrop-blur-xl
          rounded-[30px]
          p-8
          h-full
          relative
          overflow-hidden
          "
                                >

                                    <div className="absolute -top-10 -right-10 w-36 h-36 bg-purple-400/10 rounded-full blur-3xl" />

                                    <div
                                        className="
            w-20
            h-20
            rounded-3xl
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            flex
            items-center
            justify-center
            shadow-xl
            mb-6
            "
                                    >
                                        <Mail className="text-white" size={34} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                        Email
                                    </h3>

                                    <p className="mt-4 text-lg text-gray-500 break-all">
                                        support@perkyy.ph
                                    </p>

                                    <div className="mt-6 inline-flex px-4 py-2 rounded-full bg-pink-100 text-[#EC3186] text-sm font-semibold">
                                        Fast Response
                                    </div>

                                </div>
                            </div>

                        </div>

                    </div>

                </section>

                {/* ================= Support Features ================= */}
                {/* ================= WHY CONTACT US ================= */}

                <section className="py-24 px-6 relative overflow-hidden">

                    {/* Background Glow */}
                    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

                    <div className="relative max-w-7xl mx-auto">

                        {/* Heading */}

                        <div className="text-center mb-16">

                            <h2 className="mt-5 text-5xl font-bold text-[#1e1b4b]">
                                Premium Customer Support
                            </h2>

                            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                                We don't just answer questions—we help your loyalty business grow with
                                dedicated experts, quick responses, and reliable assistance.
                            </p>

                        </div>

                        {/* Feature Timeline */}

                        <div className="space-y-8">

                            {supportFeatures.map((feature, index) => (

                                <div
                                    key={index}
                                    className="
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-[30px]
          shadow-xl
          hover:scale-[1.01]
          transition-all
          duration-300
          "
                                >

                                    <div
                                        className="
            bg-white/95
            backdrop-blur-xl
            rounded-[30px]
            px-10
            py-8
            flex
            flex-col
            md:flex-row
            items-center
            gap-8
            "
                                    >

                                        {/* Left Number */}

                                        {/* Icon */}

                                        <div
                                            className="
              w-20
              h-20
              rounded-3xl
              bg-gradient-to-br
              from-pink-500
              via-purple-700
              to-blue-600
              flex
              items-center
              justify-center
              text-white
              shadow-xl
              "
                                        >
                                            {feature.icon}
                                        </div>

                                        {/* Content */}

                                        <div className="flex-1">

                                            <h3 className="text-3xl font-bold text-[#1e1b4b]">
                                                {feature.title}
                                            </h3>

                                            <p className="text-gray-500 text-lg leading-8 mt-3">
                                                {feature.description}
                                            </p>

                                        </div>

                                        {/* Badge */}

                                        <div>

                                            <span
                                                className="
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
                                                Trusted
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>

                {/* ================= CONTACT FORM ================= */}

                <section className=" px-6 relative overflow-hidden">

                    {/* Background Glow */}




                    <div className="max-w-6xl mx-auto">

                        {/* Heading */}

                        <div className="text-center mb-14">
                            <h2 className="mt-5 text-5xl font-bold text-[#1e1b4b]">
                                Send Us A Message
                            </h2>

                            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                                Have a question or need assistance? Fill out the form below and our
                                support team will get back to you as soon as possible.
                            </p>

                        </div>

                        {/* Form Card */}

                        <div
                            className="
      bg-gradient-to-br
      from-pink-500
      via-purple-700
      to-blue-600
      p-[1px]
      rounded-[36px]

      "
                        >

                            <div
                                className="
        relative
        bg-white/95
        backdrop-blur-xl
        rounded-[36px]
        p-10
        overflow-hidden
        "
                            >


                                <div className="absolute -top-20 right-0 w-80 h-80 bg-pink-400/10 blur-[120px] rounded-full" />

                                <form className="space-y-8">
                                    <span className="inline-flex px-5 py-2 text-center rounded-full bg-pink-100 text-[#EC3186] font-semibold">
                                        Contact Form
                                    </span>
                                    {/* Row */}

                                    <div className="grid md:grid-cols-2 gap-8">

                                        {/* Name */}

                                        <div>

                                            <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                                Full Name
                                            </label>

                                            <div className="relative">

                                                <User
                                                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[#EC3186]"
                                                    size={22}
                                                />

                                                <input
                                                    type="text"
                                                    placeholder="Enter your full name"
                                                    className="
               w-full
                  pl-14
                  pr-5
                  py-4
                  rounded-2xl
                  bg-blue-60
                  border
                  border-purple-100
                  focus:ring-4
                  focus:ring-pink-200
                  focus:border-pink-500
                  outline-none
                  transition-all
                  "
                                                />

                                            </div>

                                        </div>

                                        {/* Email */}

                                        <div>

                                            <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                                Email Address
                                            </label>

                                            <div className="relative">

                                                <Mail
                                                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[#EC3186]"
                                                    size={22}
                                                />

                                                <input
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    className="
                  w-full
                  pl-14
                  pr-5
                  py-4
                  rounded-2xl
                  bg-blue-60
                  border
                  border-purple-100
                  focus:ring-4
                  focus:ring-pink-200
                  focus:border-pink-500
                  outline-none
                  transition-all
                  "
                                                />

                                            </div>

                                        </div>

                                    </div>

                                    {/* Subject */}

                                    <div>

                                        <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="How can we help you?"
                                            className="
            w-full
                  pl-4
                  pr-5
                  py-4
                  rounded-2xl
                  bg-blue-60
                  border
                  border-purple-100
                  focus:ring-4
                  focus:ring-pink-200
                  focus:border-pink-500
                  outline-none
                  transition-all
              "
                                        />

                                    </div>

                                    {/* Message */}

                                    <div>

                                        <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                            Message
                                        </label>

                                        <div className="relative">

                                            <MessageSquare
                                                className="absolute left-5 top-5 text-[#EC3186]"
                                                size={22}
                                            />

                                            <textarea
                                                rows={6}
                                                placeholder="Tell us more about your question..."
                                                className="
                w-full
                  pl-14
                  pr-5
                  py-4
                  rounded-2xl
                  bg-blue-60
                  border
                  border-purple-100
                  focus:ring-4
                  focus:ring-pink-200
                  focus:border-pink-500
                  outline-none
                  transition-all
                "
                                            />

                                        </div>

                                    </div>

                                    {/* Footer */}

                                    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pt-4">

                                        <div className="flex items-start gap-3">

                                            <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">

                                                💡

                                            </div>

                                            <p className="text-gray-500 max-w-md">
                                                Include your business name, registered email, or issue details
                                                so we can respond more quickly.
                                            </p>

                                        </div>

                                        <NeonGradientButton
                                            label="Send Message"
                                            rounded="2xl"
                                            className="px-10 py-4 text-lg"
                                        />

                                    </div>

                                </form>

                            </div>

                        </div>

                    </div>

                </section>

                {/* ================= FAQ ================= */}

                <section className="py-6 px-6 relative overflow-hidden">

                    {/* Background Glow */}

                    <div className="absolute top-10 left-0 w-96 h-96 bg-pink-400/10 blur-[120px] rounded-full" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[120px] rounded-full" />

                    <div className="relative max-w-6xl mx-auto">

                        {/* Heading */}

                        <div className="text-center mb-16">

                            <span
                                className="
        inline-flex
        px-5
        py-2
        rounded-full
        bg-pink-100
        text-[#EC3186]
        font-semibold
        "
                            >
                                Frequently Asked Questions
                            </span>

                            <h2 className="mt-5 text-5xl font-bold text-[#1e1b4b]">
                                Everything You Need To Know
                            </h2>

                            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                                Find quick answers to the most common questions about Perkyyy,
                                loyalty programs, rewards, subscriptions, and merchant support.
                            </p>

                        </div>

                        {/* FAQ Cards */}

                        <div className="space-y-6">

                            {faqs.map((item, i) => (

                                <div
                                    key={i}
                                    className="
          bg-gradient-to-r
          from-pink-500
          via-purple-700
          to-blue-600
          p-[1px]
          rounded-[30px]
          shadow-xl
          hover:shadow-purple-300/30
          transition-all
          duration-300
          "
                                >

                                    <div
                                        className="
            bg-white/95
            backdrop-blur-xl
            rounded-[30px]
            overflow-hidden
            "
                                    >

                                        {/* Question */}

                                        <button
                                            onClick={() => toggleFaq(i)}
                                            className="
              w-full
              flex
              justify-between
              items-center
              px-8
              py-7
              text-left
              "
                                        >

                                            <div className="flex items-center gap-5">

                                                <div
                                                    className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  flex
                  items-center
                  justify-center
                  text-white
                  font-bold
                  shadow-lg
                  "
                                                >
                                                    {String(i + 1).padStart(2, "0")}
                                                </div>

                                                <h3 className="text-xl font-bold text-[#1e1b4b]">

                                                    {item.question}

                                                </h3>

                                            </div>

                                            <div
                                                className="
                w-12
                h-12
                rounded-xl
                bg-gradient-to-br
                from-pink-100
                via-purple-100
                to-blue-100
                flex
                items-center
                justify-center
                "
                                            >

                                                {faqOpen === i ? (

                                                    <FaMinus className="text-[#EC3186]" />

                                                ) : (

                                                    <FaPlus className="text-[#2563EB]" />

                                                )}

                                            </div>

                                        </button>

                                        {/* Answer */}

                                        <div
                                            className={`
              transition-all
              duration-500
              overflow-hidden
              ${faqOpen === i
                                                    ? "max-h-96 opacity-100"
                                                    : "max-h-0 opacity-0"
                                                }
              `}
                                        >

                                            <div
                                                className="
                px-8
                pb-8
                border-t
                border-pink-100
                "
                                            >

                                                <div
                                                    className="
                  mt-6
                  bg-gradient-to-r
                  from-pink-50
                  via-purple-50
                  to-blue-50
                  rounded-2xl
                  p-6
                  "
                                                >

                                                    <p className="text-gray-600 text-lg leading-8">

                                                        {item.answer}

                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* ================= CTA ================= */}
             {/* ================= FINAL CTA ================= */}

<section className="py-24 px-6 relative overflow-hidden">

  {/* Background Glow */}

  <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-pink-400/10 blur-[140px] rounded-full" />

  <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-400/10 blur-[140px] rounded-full" />

  <div className="relative max-w-7xl mx-auto">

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
        px-10
        py-14
        lg:px-16
        "
      >

        {/* Decorative Glow */}

        <div className="absolute -top-20 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />

        <div className="relative grid lg:grid-cols-2 gap-10 items-center">

          {/* LEFT */}

          <div>

            <span
              className="
              inline-flex
              px-5
              py-2
              rounded-full
              bg-pink-100
              text-[#EC3186]
              font-semibold
              "
            >
              We're Here For You
            </span>

            <h2 className="mt-6 text-5xl font-bold text-[#1e1b4b] leading-tight">
              Need Immediate Help?
            </h2>

            <p className="mt-6 text-xl text-gray-500 leading-8 max-w-xl">
              Whether you have questions about loyalty programs,
              merchant onboarding, rewards, or subscriptions,
              our support specialists are ready to assist you.
            </p>

          </div>

          {/* RIGHT */}

          <div className="flex flex-col items-center lg:items-end gap-5">

            <Link
              to="/register"
              className="
              w-full
              lg:w-auto
              flex
              justify-center
              items-center
              gap-3
              px-10
              py-5
              rounded-2xl
              text-lg
              font-semibold
              text-white
              bg-gradient-to-r
              from-pink-500
              via-purple-700
              to-blue-600
              shadow-2xl
              hover:scale-105
              transition-all
              "
            >
              Get Started

              <ArrowRight size={22} />
            </Link>

     
          </div>

        </div>

      </div>

    </div>

  </div>

</section>
            </main>
        </div>
    );
};

export default ContactUs;