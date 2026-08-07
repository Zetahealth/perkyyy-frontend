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
    icon: <FaBolt className=" w-10 h-10" />,
    title: "Fast Setup",
    description: "Launch your loyalty program in minutes no tech headaches, no stress",
  },
  {
    icon: <FaFire className=" w-10 h-10" />,
    title: "Effortless to Use",
    description: "Manage your cards like a pro with a sleek, intuitive interface",
  },
  {
    icon: <FaGem className=" w-10 h-10" />,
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
      <section
        className="
                py-20
                px-6
                relative
                overflow-hidden
                bg-gradient-to-br
                from-[#1e1b4b]
                via-[#2a215e]
                to-[#0b3b7a]
                "
      >

        {/* Decorative Glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 blur-[180px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-500/20 blur-[180px] rounded-full" />

        <div className="relative max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-12">

            <span
              className="
                      inline-flex
                      items-center
                      gap-2
                      px-5
                      py-2
                      rounded-full
                      bg-white/10
                      backdrop-blur-md
                      border
                      border-white/20
                      text-pink-300
                      font-semibold
                      "
            >
              Why Businesses Choose Perkyyy
            </span>

          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-3 gap-10">

            {features.map((feature, index) => (

              <div
                key={index}
                className="
                        text-center
                        group
                        transition-all
                        duration-300
                        hover:-translate-y-2
                        "
              >

                {/* Icon */}
                <div
                  className="
                          w-20
                          h-20
                          mx-auto
                          rounded-3xl
                          bg-gradient-to-br
                          from-pink-500
                          via-purple-600
                          to-blue-600
                          flex
                          items-center
                          justify-center
                          text-white
                          shadow-[0_20px_40px_rgba(236,49,134,0.35)]
                          mb-6
                          group-hover:rotate-6
                          transition-all
                          duration-300
                          "
                >
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-8">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      <section className="relative py-24 px-4 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-pink-50 via-white to-blue-50" />

        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-pink-400/20 blur-[180px] rounded-full" />

        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-blue-400/20 blur-[180px] rounded-full" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-[3fr_2fr] gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b] leading-tight">
              What is
              <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                {" "}Perkyyy?
              </span>
            </h2>

            <p className="mt-6 text-xl text-gray-500 leading-9">
              At Perkyyy, we make customer loyalty simple and digital. No more
              paper punch cards or complicated systems—just an easy way to collect
              rewards and keep customers coming back.
            </p>

            <p className="mt-6 text-xl text-gray-500 leading-9">
              Our mission is to help businesses grow by offering stamps, points,
              and memberships that fit right into everyday shopping. With Perkyyy,
              loyalty is effortless, rewarding, and always within reach.
            </p>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">

              {featuresWhatIsPerkyyy.map((feature, index) => (

                <div
                  key={index}
                  className="
            bg-gradient-to-br
            from-pink-500
            via-purple-700
            to-blue-600
            p-[1px]
            rounded-[28px]
            shadow-xl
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
              rounded-[28px]
              p-6
              h-full
              overflow-hidden
              "
                  >

                    <div className="absolute -top-8 -right-8 w-28 h-28 bg-pink-400/10 rounded-full blur-3xl"></div>

                    <div className="flex items-start gap-4">

                      <div
                        className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-gradient-to-br
                  from-pink-500
                  via-purple-700
                  to-blue-600
                  flex
                  items-center
                  justify-center
                  shadow-lg
                  text-white
                  flex-shrink-0
                  "
                      >
                        <FaCheckCircle className="w-6 h-6" />
                      </div>

                      <div>

                        <h3 className="text-xl font-bold text-[#1e1b4b]">
                          {feature.title}
                        </h3>

                        <p className="mt-3 text-gray-500 leading-7">
                          {feature.description}
                        </p>

                      </div>

                    </div>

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

      <section className="relative py-12 px-6 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-pink-400/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-400/10 blur-[160px] rounded-full" />

        {/* Center Gradient Circle */}
        <div
          className="
                    absolute
                    w-[600px]
                    h-[600px]
                    rounded-full
                    top-1/2
                    left-1/2
                    -translate-x-1/2
                    -translate-y-1/3
                    bg-gradient-to-br
                    from-pink-100
                    via-purple-100
                    to-blue-100
                    opacity-70
                    "
        />

        <div className="relative z-10 max-w-6xl mx-auto">

          {/* Heading */}

          <div className="text-center mb-16">

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
              Customer
              <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                {" "}Features
              </span>
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto leading-8">
              Everything customers need to collect rewards, discover offers, and enjoy a seamless loyalty experience.
            </p>

          </div>

          {/* Cards */}

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto pb-8">

            {[
              {
                title: "All Cards in One App",
                desc: "No more carrying around multiple paper cards. All your loyalty programs are stored digitally in one convenient app.",
              },
              {
                title: "Real-time Notifications",
                desc: "Get instant notifications when you earn stamps, unlock rewards, or receive special promotions from businesses.",
              },
              {
                title: "Discover New Rewards",
                desc: "Find nearby businesses with loyalty programs and special offers tailored to your preferences.",
              },
              {
                title: "Gamified Experience",
                desc: "Enjoy spin-the-wheel games and scratch cards for bonus rewards and extra engagement.",
              },
            ].map((item, index) => (

              <div
                key={index}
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
                            p-10
                            h-full
                            overflow-hidden
                            text-center
                            "
                >

                  {/* Glow */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

                  {/* Number Badge */}

                  {/* <div
                              className="
                              w-16
                              h-16
                              mx-auto
                              mb-6
                              rounded-2xl
                              bg-gradient-to-br
                              from-pink-500
                              via-purple-700
                              to-blue-600
                              flex
                              items-center
                              justify-center
                              text-white
                              text-2xl
                              font-bold
                              shadow-xl
                              "
                            >
                              0{index + 1}
                            </div> */}

                  {/* Title */}

                  <h3 className="text-3xl font-bold text-[#1e1b4b] mb-5">
                    {item.title}
                  </h3>

                  {/* Description */}

                  <p className="text-lg text-gray-500 leading-8">
                    {item.desc}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      <section className="relative py-12 px-6 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-pink-400/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-400/10 blur-[160px] rounded-full" />

        <div className="relative max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-16">


            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
              Perkyyy
              <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                {" "}Card Types
              </span>
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
              Choose the loyalty experience that best fits your business and customers.
            </p>

          </div>

          {/* Cards */}
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center md:items-start gap-16 md:py-6">

            {/* Reusable Card */}

            {[

              { label: "Stamps Card" },

              { label: "Points Card" },

              { label: "Memberships" },

            ].map((card, idx) => (

              <div key={idx} className="relative  w-[380px] md:w-[500px]  bg-gray-100 rounded-t-[50px] p-3 mb-12">

                <img

                  src={PhoneCard}

                  alt={card.label}

                  className="w-full object-contain"

                />

                {/* Custom Label Shape */}

                <div
                  className="
                  absolute
                  -bottom-20
                  left-0
                  w-full
                  h-[100px]
                  flex
                  items-center
                  justify-center
                  text-4xl
                  font-semibold
                  text-white
                  bg-gradient-to-r
                  from-pink-500
                  via-purple-700
                  to-blue-600
                "
                  style={{
                    borderTopLeftRadius: "300px",
                    borderBottomLeftRadius: "300px",
                    borderBottomRightRadius: "300px",
                  }}
                >
                  {card.label}
                </div>





              </div>

            ))}

          </div>

        </div>

      </section>

      <section className=" text-center">
        <FeatureSection />
      </section>

      <section className=" text-center">
        <AudienceSection />
      </section>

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

      <div>
        <MembershipTiers />
      </div>
      {/* <Footer/> */}
    </div >
  );
}