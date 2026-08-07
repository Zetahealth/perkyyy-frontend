import React from "react";
import { ArrowRight, Users, ShoppingCart, CreditCard, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import businesImage from "../assets/business_hero.png";

const benefits = [
  {
    title: "More Customers",
    icon: <Users size={28} />,
    desc: "Reach more users and grow your customer base with loyalty programs.",
  },
  {
    title: "Easy Order Management",
    icon: <ShoppingCart size={28} />,
    desc: "Manage orders, customers, and rewards seamlessly in one place.",
  },
  {
    title: "Fast Payments",
    icon: <CreditCard size={28} />,
    desc: "Get faster and smoother payment processing for your business.",
  },
];

const steps = [
  {
    title: "Register",
    desc: "Sign up and create your merchant account in minutes.",
  },
  {
    title: "Verify",
    desc: "Complete your business verification quickly and securely.",
  },
  {
    title: "Start Selling",
    desc: "Launch your loyalty programs and start engaging customers.",
  },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    text: "Perkyy helped us increase repeat customers by 40%. Amazing platform!",
  },
  {
    name: "Anjali Stores",
    text: "Easy to use and powerful. Our sales improved within weeks!",
  },
];

const ForBusiness = () => {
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

      <section className="relative px-6 lg:px-10 overflow-hidden pt-12 pb-6">

        <div className="max-w-8xl mx-auto px-6 relative z-10">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* ================= LEFT ================= */}

            <div>

              {/* Heading */}

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">

                <span className="text-[#1e1b4b]">
                  Grow Your
                </span>

                <br />

                <span className="bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 bg-clip-text text-transparent">
                  Business With Perkyyy
                </span>

              </h1>

              {/* Description */}

              <p className="mt-8 text-xl leading-9 text-gray-600 max-w-xl">

                Turn your customers into loyal fans with smart rewards,
                seamless business management, and powerful customer insights
                designed to accelerate your business growth.

              </p>

              {/* Stats */}

              <div className="grid grid-cols-3 gap-4 mt-10">

                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                  <h3 className="text-3xl font-bold text-[#EC3186]">
                    500+
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Businesses
                  </p>

                </div>

                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                  <h3 className="text-3xl font-bold text-blue-600">
                    50K+
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Customers
                  </p>

                </div>

                <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">

                  <h3 className="text-3xl font-bold text-purple-600">
                    24/7
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Support
                  </p>

                </div>

              </div>

              {/* CTA */}

              <div className="mt-10">

                <Link
                  to="/register"
                  className="
              inline-flex
              items-center
              gap-3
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
              "
                >
                  Register Your Business

                  <ArrowRight size={20} />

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
                    src={businesImage}
                    alt="Business"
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

      </section>


      {/* ================= BENEFITS ================= */}
<section className="py-24 px-6 relative overflow-hidden">

    {/* Background Glow */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

    <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

            <h2 className="text-5xl font-bold text-[#1e1b4b]">
                Why Choose Perkyyy?
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                Everything you need to build customer loyalty, manage rewards,
                and grow your business from one powerful platform.
            </p>

        </div>

        {/* Features */}

        <div className="space-y-8">

            {benefits.map((item, index) => (

                <div
                    key={index}
                    className="
                    group
                    flex
                    flex-col
                    md:flex-row
                    items-center
                    gap-8
                    border-b
                    border-purple-100
                    pb-8
                    last:border-none
                    hover:translate-x-2
                    transition-all
                    duration-300
                    "
                >

                    {/* Left Number */}

                    <div
                        className="
                        text-6xl
                        font-black
                        bg-gradient-to-r
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        bg-clip-text
                        text-transparent
                        "
                    >
                        0{index + 1}
                    </div>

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
                        shrink-0
                        "
                    >
                        {item.icon}
                    </div>

                    {/* Content */}

                    <div className="flex-1 text-center md:text-left">

                        <h3 className="text-3xl font-bold text-[#1e1b4b]">
                            {item.title}
                        </h3>

                        <p className="mt-4 text-lg text-gray-500 leading-8">
                            {item.desc}
                        </p>

                    </div>

                    {/* Arrow */}

                    <div
                        className="
                        hidden
                        md:flex
                        items-center
                        justify-center
                        w-14
                        h-14
                        rounded-full
                        bg-gradient-to-r
                        from-pink-100
                        via-purple-100
                        to-blue-100
                        group-hover:scale-110
                        transition
                        "
                    >

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6 text-[#EC3186]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 5l7 7-7 7"
                            />
                        </svg>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>

      {/* ================= HOW TO JOIN ================= */}
<section className="py-12 px-6 relative overflow-hidden">

    {/* Background Glow */}
    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

    <div className="max-w-7xl mx-auto text-center relative">

        {/* Heading */}
        <h2 className="text-5xl font-bold text-[#1e1b4b]">
            How to Join
        </h2>

        <p className="text-xl text-gray-500 mt-5 max-w-3xl mx-auto">
            Become part of Perkyyy in three quick and simple steps.
        </p>

        {/* Steps */}
        <div className="relative ">

            
            <div className="flex flex-col md:flex-row justify-between items-start gap-10 relative z-10">

                {steps.map((step, index) => (

                    <div
                        key={index}
                        className="flex flex-col items-center text-center flex-1"
                    >

                        {/* Card */}
                        <div
                            className="
                            mt-8
                            bg-gradient-to-br
                            from-pink-500
                            via-purple-700
                            to-blue-600
                            p-[1px]
                            rounded-[28px]
                            shadow-2xl
                            hover:scale-[1.03]
                            transition-all
                            duration-300
                            w-full
                            "
                        >

                            <div
                                className="
                                bg-white/95
                                backdrop-blur-xl
                                rounded-[28px]
                                p-8
                                h-full
                                relative
                                overflow-hidden
                                "
                            >

                                <div className="absolute -top-10 -right-10 w-36 h-36 bg-pink-400/10 rounded-full blur-3xl" />

                                <p className="text-sm uppercase tracking-widest text-[#EC3186] font-bold mb-3">
                                    Step {index + 1}
                                </p>

                                <h3 className="text-2xl font-bold text-[#1e1b4b]">
                                    {step.title}
                                </h3>

                                <p className="text-gray-500 mt-4 leading-7">
                                    {step.desc}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    </div>

</section>

      {/* ================= TESTIMONIALS ================= */}
<section className="py-12 px-6 relative overflow-hidden">

    {/* Background Glow */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

    <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

            <h2 className="text-5xl font-bold text-[#1e1b4b]">
                What Businesses Say
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto">
                Hear from businesses that are growing with Perkyyy.
            </p>

        </div>

        {/* Testimonials */}

        <div className="grid lg:grid-cols-2 gap-8">

            {testimonials.map((t, i) => (

                <div
                    key={i}
                    className="
                    relative
                    bg-white
                    rounded-[32px]
                    shadow-xl
                    border
                    border-purple-100
                    overflow-hidden
                    hover:shadow-2xl
                    hover:-translate-y-1
                    transition-all
                    duration-300
                    "
                >

                    {/* Gradient Side Border */}

                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-pink-500 via-purple-700 to-blue-600" />

                    {/* Glow */}

                    <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-400/10 rounded-full blur-3xl" />

                    <div className="relative p-8">

                        {/* Stars */}

                        <div className="flex gap-1 mb-6">

                            {[...Array(5)].map((_, index) => (

                                <svg
                                    key={index}
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.922-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.196-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
                                </svg>

                            ))}

                        </div>

                        {/* Review */}

                        <p className="text-lg text-gray-600 leading-8 italic">
                            "{t.text}"
                        </p>

                        {/* User */}

                        <div className="flex items-center justify-between mt-8">

                            <div className="flex items-center gap-4">

                                <div
                                    className="
                                    w-14
                                    h-14
                                    rounded-full
                                    bg-gradient-to-br
                                    from-pink-500
                                    via-purple-700
                                    to-blue-600
                                    text-white
                                    flex
                                    items-center
                                    justify-center
                                    text-xl
                                    font-bold
                                    "
                                >
                                    {t.name.charAt(0)}
                                </div>

                                <div>

                                    <h4 className="text-xl font-bold text-[#1e1b4b]">
                                        {t.name}
                                    </h4>

                                    <p className="text-gray-500">
                                        Happy Business Owner
                                    </p>

                                </div>

                            </div>

                            <div
                                className="
                                px-4
                                py-2
                                rounded-full
                                bg-gradient-to-r
                                from-pink-100
                                via-purple-100
                                to-blue-100
                                text-[#EC3186]
                                text-sm
                                font-semibold
                                "
                            >
                                Verified
                            </div>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>

      {/* ================= CTA ================= */}
<section
    className="
    relative
    py-12
    px-6
    overflow-hidden
    bg-none
    "
>
  <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />


    <div className="relative max-w-6xl mx-auto text-center text-white">

        <h2 className="mt-8 text-5xl lg:text-6xl text-[#1e1b4b] font-bold leading-tight">
            Ready to Grow
            <br />
            Your Business?
        </h2>

        <p className="mt-6 text-xl text-gray-500 max-w-4xl mx-auto leading-8">
            Build stronger customer relationships, reward loyal customers,
            and grow your business with Perkyyy's powerful loyalty platform.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

            <Link
                to="/register"
                className="
                px-10
                py-5
                rounded-2xl
                bg-gradient-to-br
                        from-pink-500
                        via-purple-700
                        to-blue-600
                        flex
                        items-center
                        justify-center
                        text-white
                        shadow-xl
                        shrink-0
                        text-xl
                hover:scale-105
                transition-all
                shadow-xl
                "
            >
                Register Your Business
            </Link>

            <Link
                to="/contact"
                className="
                px-10
                py-5
                rounded-2xl
                border-2
                border-purple-700
                text-[#1e1b4b]
                font-semibold
                text-lg
                hover:bg-white
                hover:text-[#EC3186]
                transition-all
                "
            >
                Contact Sales
            </Link>

        </div>

    </div>

</section>

    </div>
  );
};

export default ForBusiness;