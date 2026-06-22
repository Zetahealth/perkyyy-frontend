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
        <section className="relative bg-[#ffed88ff] py-16 px-6 flex justify-center overflow-hidden">
            {/* Circular overlay */}
            <div className="absolute w-[730px] h-[730px] bg-[#FCDD27] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

            {/* Content */}
            <div className="relative flex flex-col items-center z-10 w-full max-w-7xl py-16">
                <h2 className="text-4xl md:text-6xl text-[#EC3186] font-bold mb-12 py-4 text-center">
                    Our <span className='text-blue-600'>Target</span> Audience
                </h2>

                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-4 px-8 rounded-3xl shadow flex flex-col items-center text-center 
                           
                            "
                            //  hover:border-2 border-[#EC3186] hover:scale-105 transition-transform duration-300
                        >
                            {/* Image */}
                            <img
                                src={feature.img}
                                alt={feature.title}
                                className="w-24 h-24 object-contain mb-6"
                            />
                            {/* Title */}
                            <h3 className="text-xl md:text-2xl font-bold text-[#EC3186] ">
                                {feature.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AudienceSection
