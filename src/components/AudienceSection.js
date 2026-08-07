import React from 'react';
import  Coffe   from "../assets/Audience/CoffeShop.png";
import Hair from "../assets/Audience/BeautySalons.png";
import Wellness from "../assets/Audience/Day Spas.png";
import Fitness from "../assets/Audience/Fitness.png";
import Dining from "../assets/Audience/Casual Dining.png";
import Laundry from "../assets/Audience/Laundry.png";
import CarWash from "../assets/Audience/Car Wash.png";
import AutoRepair from "../assets/Audience/AutoRepair.png";


const features = [
    {


        title:"Coffee Shops & Cafés",
        img: Coffe, // replace with your image path
    },
    {
        title: "Hair & Beauty Salons",
        img: Hair,
    },
    {
        title: "Wellness & Day Spas",
        img: Wellness,
    },
    {
        title: "Fitness & Yoga Studios",
        img: Fitness,
    },
    {
        title: "Casual Dining Restaurants",
        img: Dining,
    },
    {
        title: "Laundry & Dry Cleaning Services",
        img: Laundry,
    },
    {
        title: "Car Wash & Auto Detailing",
        img: CarWash,
    },
    {
        title: "Auto Repair Shops",
        img: AutoRepair,
    },
];

function AudienceSection() {
    return (
<section className="relative py-24 px-6 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-blue-50">

    {/* Background Glow */}
    <div className="absolute top-0 left-0 w-96 h-96 bg-pink-400/10 blur-[140px] rounded-full" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 blur-[140px] rounded-full" />

    <div className="relative max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">


            <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-[#1e1b4b]">
                Our Target Audience
            </h2>

            <p className="mt-5 text-xl text-gray-500 max-w-3xl mx-auto leading-8">
                Perkyyy helps businesses across multiple industries create
                engaging loyalty programs and retain more customers.
            </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

            {features.map((feature, idx) => (

                <div
                    key={idx}
                    className="
                    bg-gradient-to-br
                    from-pink-500
                    via-purple-700
                    to-blue-600
                    p-[1px]
                    rounded-[30px]
                    shadow-2xl
                    hover:scale-105
                    hover:shadow-purple-300/30
                    transition-all
                    duration-300
                    "
                >

                    <div
                        className="
                        relative
                        bg-white/95
                        backdrop-blur-xl
                        rounded-[30px]
                        p-8
                        h-full
                        overflow-hidden
                        text-center
                        "
                    >

                        {/* Glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-400/10 rounded-full blur-3xl" />

                        {/* Image */}
                        <div
                            className="
                            w-24
                            h-24
                            mx-auto
                            rounded-3xl
                            bg-gradient-to-br
                            from-pink-100
                            via-purple-100
                            to-blue-100
                            flex
                            items-center
                            justify-center
                            mb-6
                            "
                        >
                            <img
                                src={feature.img}
                                alt={feature.title}
                                className="w-16 h-16 object-contain"
                            />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-[#1e1b4b] leading-8">
                            {feature.title}
                        </h3>

                    </div>

                </div>

            ))}

        </div>

    </div>

</section>
    )
}

export default AudienceSection
