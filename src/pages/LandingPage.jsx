import React, { useState, useEffect } from "react";
import { useToast } from "../components/Toast/toastContext";
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Smartphone,
  Star,
} from "lucide-react";
import { } from "react-icons/fa";
import { FaBolt, FaFire, FaGem, FaCheckCircle, FaPlus, FaMinus } from "react-icons/fa";
import Hero from "../components/Hero";
import Phone from "../assets/phone_one-removebg-preview.png";
import PhoneCard from "../assets/phone_one-removebg.png";
import CustomersWorks from "../components/CustomerWork";
import FeatureSection from "../components/FeatureSection";
import AudienceSection from "../components/AudienceSection";
import MembershipTiers from "../components/MembershipTiers";
import Footer from "../components/Footer";

const features = [
  {
    icon: <FaBolt className="text-blue-600 w-10 h-10" />,
    title: "Fast Setup",
    description: "Launch your loyalty program in minutes no tech headaches, no stress",
  },
  {
    icon: <FaFire className="text-blue-600 w-10 h-10" />,
    title: "Effortless to Use",
    description: "Manage your cards like a pro with a sleek, intuitive interface",
  },
  {
    icon: <FaGem className="text-blue-600 w-10 h-10" />,
    title: "Try It Free",
    description: "Unlock full power {---}risk-free. Cancel anytime, zero hidden fees",
  },
];

const featuresWhatIsPerkyyy = [
  {
    title: "Easy to use",
    description: "Quick setup, smooth experience",
  },
  {
    title: "Flexible",
    description: "Stamps, points, and memberships",
  },
  {
    title: "Rewarding",
    description: "Simple for customers, powerful for businesses",
  },
];

export default function LandingPage() {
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


  const { showToast } = useToast();

  useEffect(() => {
    const inactive = localStorage.getItem("inactiveUser");

    if (inactive) {
      showToast(
        "Your account is inactive. Please contact support.",
        "error"
      );

      localStorage.removeItem("inactiveUser");
    }
  }, [showToast]);
  return (
    <div className="font-sans text-gray-800">
      {/* <section className="bg-gradient-to-r from-orange-400 to-red-400 text-white text-center py-12">
        <h1 className="text-3xl font-bold mb-4">
          Supercharge Your Customer Loyalty!
        </h1>
        <p className="mb-6">Digital loyalty cards at your fingertips.</p>
        <button className="bg-white text-orange-500 px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-100">
          Get Started
        </button>
      </section> */}
      <Hero />

      <div className="bg-[#FCDD27] py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between text-center gap-16 md:gap-0">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="bg-white rounded-full p-4 mb-4 flex items-center justify-center">
                {feature.icon}
              </div>
              <h3 className="text-blue-600 text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-blue-600 text-xl max-w-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-[#fff1a1ff] py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[3fr_2fr] gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-7xl font-bold mb-4">
              <span className="text-blue-700">What is</span>{" "}
              <span className="text-[#EC3186]">Perkyyy</span>
            </h2>
            <p className="text-gray-700 text-xl md:text-2xl font-semibold mb-4">
              At Perkyyy, we make customer loyalty simple and digital. No more
              paper punch cards or complicated systems—just an easy way to collect
              rewards and keep customers coming back.
            </p>
            <p className="text-gray-700 text-xl md:text-2xl font-semibold mb-6">
              Our mission is to help businesses grow by offering stamps, points,
              and memberships that fit right into everyday shopping. With Perkyyy,
              loyalty is effortless, rewarding, and always within reach.
            </p>

            {/* Features */}
            <div className="flex flex-col sm:flex-row gap-8 pr-4">
              {featuresWhatIsPerkyyy.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 rounded-3xl p-6  border-2 border-[#D2B976] bg-transparent"
                >
                  <FaCheckCircle className="text-[#EC3186] w-10 h-10 " />
                  <div>
                    <h3 className="text-[#EC3186] font-semibold text-2xl pt-1">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-gray-700 pr-6">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Phones */}
          <div className="flex justify-center md:justify-end relative">
            <div className="flex relative">
              {/* Left phone (behind) */}
              <img
                src={Phone}
                alt="Phone 1"
                className="w-32 md:w-52 object-contain rounded-3xl relative z-10 -mr-8 mt-6 drop-shadow-[_8px_8px_rgba(0,0,0,0.15)]"
              />

              {/* Center phone (raised) */}
              <img
                src={Phone}
                alt="Phone 2"
                className="w-32 md:w-52 object-contain rounded-3xl relative z-20 -mt-10 drop-shadow-[0_20px_12px_rgba(0,0,0,0.2)]"
              />

              {/* Right phone (behind) */}
              <img
                src={Phone}
                alt="Phone 3"
                className="w-32 md:w-52 object-contain rounded-3xl relative z-10 -ml-8 mt-6 drop-shadow-[_8px_8px_rgba(0,0,0,0.15)]"
              />

            </div>
          </div>
        </div>
      </section>

      <CustomersWorks />

      <section className="relative bg-[#FCDD27] py-16 px-6 flex justify-center overflow-hidden">
        {/* Circular overlay */}
        <div className="absolute w-[730px] h-[730px] bg-[#ffe96aff] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

        {/* Content on top of the circle */}
        <div className="relative flex flex-col items-center z-10 w-full max-w-5xl">
          <h2 className="text-6xl text-[#EC3186] font-bold mb-12 py-4 text-center">
            Customer Features
          </h2>

          <div className="grid md:grid-cols-2 gap-8 w-full">
            <div className="bg-white py-12 rounded-3xl shadow text-center">
              <h3 className="text-3xl  px-12 font-bold mb-2 text-[#EC3186]">All Cards in One App</h3>
              <p className="text-xl  max-w-md px-12 font-semibold mb-2">
                No more carrying around multiple paper cards. All your loyalty programs are stored digitally in one convenient app.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow text-center">
              <h3 className="text-3xl  px-8 font-bold mb-2 text-[#EC3186]">Real-time Notifications</h3>
              <p className="text-xl  max-w-xl px-8 font-semibold mb-2">
                Get instant notifications when you earn stamps, unlock rewards, or receive special promotions from businesses.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow text-center">
              <h3 className="text-3xl  px-12 font-bold mb-2 text-[#EC3186]">Discover New Rewards</h3>
              <p className="text-xl  max-w-xl px-8 font-semibold mb-2">
                Find nearby businesses with loyalty programs and special offers tailored to your preferences.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow text-center">
              <h3 className="text-3xl  px-12 font-bold mb-2 text-[#EC3186]">Gamified Experience</h3>
              <p className="text-xl  max-w-xl px-8 font-semibold mb-2">
                Enjoy spin-the-wheel games and scratch cards for bonus rewards and extra engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className=" text-center ">
        <div className="bg-[#fced99ff] py-24">
          {/* Title */}
          <h2 className="text-4xl md:text-6xl text-center font-bold mb-12 ">
            <span className="text-[#EC3186]">Perkyyy Card </span>
            <span className="text-[#0B61FF]">Types</span>
          </h2>

          {/* Cards */}
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center md:items-start gap-16 md:py-16">
            {/* Reusable Card */}
            {[
              { label: "Stamps Card" },
              { label: "Points Card" },
              { label: "Memberships" },
            ].map((card, idx) => (
              <div key={idx} className="relative  w-[380px] md:w-[500px]  bg-gray-100 rounded-t-[50px] p-3 mb-8">
                <img
                  src={PhoneCard}
                  alt={card.label}
                  className="w-full object-contain"
                />
                {/* Custom Label Shape */}
                <div
                  className="absolute -bottom-20 left-0 w-full  font-semibold flex items-center justify-center text-4xl text-[#FFFFEED7]"
                  style={{
                    backgroundColor: "#EC3186",
                    borderTopLeftRadius: "300px",
                    borderBottomLeftRadius: "300px",
                    borderBottomRightRadius: "300px",
                    height: "120px",
                  }}
                >
                  {card.label}
                </div>


              </div>
            ))}
          </div>
        </div>
      </section >

      <section className=" text-center">
        <FeatureSection />
      </section>

      <section className=" text-center">
        <AudienceSection />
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

      <div>
        <MembershipTiers />
      </div>
      {/* <Footer/> */}
    </div >
  );
}