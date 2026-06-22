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
    <div className="bg-[#fcd600] pt-8">

      {/* ================= HERO ================= */}
      <section className="min-h-[80vh] flex items-center px-6 py-20">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-10">

          {/* LEFT */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-[#EC3186] leading-tight">
              Grow your business <br />
              <span className="text-[#0B61FF]">with Perkyy</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-[#153571]">
              Turn your customers into loyal fans with smart rewards,
              seamless management, and powerful insights.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/register"
                className="px-8 py-4 bg-[#EC3186] text-white rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition"
              >
                Register Your Business <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* RIGHT (Placeholder Image Area) */}
          <div className="w-full md:w-[45%] flex justify-center pt-12">

            <div className="w-[300px] h-[300px] md:w-[680px] md:h-[400px] rounded-3xl shadow-[0_-10px_25px_rgba(0,0,0,0.15),0_10px_25px_rgba(0,0,0,0.15)] overflow-hidden">

              <img
                src={businesImage}
                alt="Pricing illustration"
                className="w-full h-full object-fill"
              />

            </div>

          </div>

        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="py-20 px-6 bg-[#fbe672]">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl md:text-5xl font-bold text-center mb-14">
            <span className="text-[#0B61FF]">Why Choose</span>{" "}
            <span className="text-[#EC3186]">Perkyy?</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 text-center shadow-md hover:scale-105 transition"
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-[#EC3186]/10 text-[#EC3186]">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#103373]">
                  {item.title}
                </h3>
                <p className="text-gray-600 mt-3">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= HOW TO JOIN ================= */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-bold mb-12">
            <span className="text-[#0B61FF]">How to</span>{" "}
            <span className="text-[#EC3186]">Join</span>
          </h2>

          <div className="flex flex-col md:flex-row justify-between items-center gap-10">

            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center max-w-xs">

                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white flex items-center justify-center text-xl font-bold mb-4">
                  {index + 1}
                </div>

                <h3 className="text-xl font-semibold text-[#103373]">
                  {step.title}
                </h3>

                <p className="text-gray-600 mt-2">
                  {step.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20 px-6 bg-[#fbe672]">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-bold mb-12">
            <span className="text-[#0B61FF]">What Businesses</span>{" "}
            <span className="text-[#EC3186]">Say</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 shadow-md"
              >
                <p className="text-gray-600 italic">“{t.text}”</p>
                <h4 className="mt-4 font-semibold text-[#103373]">
                  {t.name}
                </h4>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          <span className="text-[#EC3186]">
            Ready to Grow Your Business?
          </span>
        </h2>

        <Link
          to="/register"
          className="inline-flex items-center gap-2 px-10 py-5 bg-[#EC3186] text-white rounded-full text-xl font-semibold hover:scale-105 transition"
        >
          Register Your Business <ArrowRight size={20} />
        </Link>
      </section>

    </div>
  );
};

export default ForBusiness;