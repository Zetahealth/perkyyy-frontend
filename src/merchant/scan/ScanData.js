
// src/pages/ScanData.js
import React from "react";
import { Search } from "lucide-react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const ScanData = () => {
    return (
        <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-32 px-12 relative overflow-hidden">

            <main className="px-6 py-6 space-y-2 relative z-10">
                {/* Page Header */}
                <h1 className="text-5xl font-bold mb-2">Real-Time Scan Data</h1>
                <p className="text-white  text-lg pb-">
                    View live updates and historical real-time data for specific periods.
                </p>

                {/* Top Search Bar */}
                <div className="w-full max-w-5xl py-6 pr-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-4 text-gray-400" size={24} />
                        <input
                            type="text"
                            placeholder="Search for campaigns or locations"
                            className="w-full bg-white text-gray-900 placeholder-gray-500 rounded-md pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-[#1f6feb]"
                        />
                    </div>
                </div>

                {/* Layout: Map + Analytics Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Map Section */}
                    <div className="col-span-2 bg-white p-6 rounded-xl overflow-hidden relative">
                        {/* Inner Search Bar */}
                        <div className="absolute top-10 left-32 right-10 z-[1000]">
                            <div className="relative">
                                <Search className="absolute left-3 top-2.5 text-[#EC3186]" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search for a location"
                                    className="w-full bg-white/90 text-gray-700 placeholder-gray-500 rounded-md pl-9 pr-4 py-2 shadow-md focus:outline-none focus:ring-2 focus:ring-[#EC3186]"
                                />
                            </div>
                        </div>

                        {/* Map Display */}
                        <div className="rounded-lg overflow-hidden">
                            <MapContainer
                                center={[38.7, -106.6]}
                                zoom={10}
                                scrollWheelZoom={false}
                                className="h-[600px] w-full z-0"
                            >
                                <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution="© OpenStreetMap contributors"
                                />
                            </MapContainer>
                        </div>
                    </div>


                    {/* Right Side Analytics Cards */}
                    <div className="flex flex-col gap-6 h-[650px]">
                        {/* Scans by Device Type */}
                        <div className="bg-white flex-1 rounded-xl p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-3xl text-[#EC3186] mb-1">Scans by Device Type</h3>
                                <p className="text-5xl font-bold text-[#EC3186]">1,234</p>
                                <p className="text-xl text-gray-400 mt-1">
                                    Last 24 Hours{" "}
                                    <span className="text-green-500 font-medium">+12%</span>
                                </p>
                            </div>

                            <div className="flex justify-between text-gray-400 text-xl mt-6">
                                <span>Mobile</span>
                                <span>Tablet</span>
                                <span>Desktop</span>
                            </div>
                        </div>

                        {/* Scans by Operating System */}
                        <div className="bg-white flex-1 rounded-xl p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-3xl text-[#EC3186]  mb-1">
                                    Scans by Operating System
                                </h3>
                                <p className=" font-bold text-5xl text-[#EC3186]  ">987</p>
                                <p className="text-xl text-gray-400 mt-1">
                                    Last 24 Hours{" "}
                                    <span className="text-red-500 font-medium">-5%</span>
                                </p>
                            </div>

                            <div className="flex justify-between text-gray-400 text-xl mt-6">
                                <span>iOS</span>
                                <span>Android</span>
                                <span>Windows</span>
                                <span>macOS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ScanData;
