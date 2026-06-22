// src/components/MerchantSettings.js
import React, { useState } from "react";
import { Save } from "lucide-react";
import NeonGradientButton from "../../reUsableComponents/NeonGradientButton";
import { useNavigate } from "react-router-dom";

const MerchantSettings = () => {
    const [settings, setSettings] = useState({
        maxPerHour: "",
        maxPerDay: "",
        singleUseRule: "multiple",
        unusualThreshold: "",
        alertFrequency: "",
        whitelistedQR: "",
        blacklistedUsers: "",
    });


    const [fraudAlerts] = useState([
        {
            timestamp: "2024-01-15 10:00",
            user: "user789",
            qrCode: "QR789",
            activity: "100 scans in 1 hour",
            status: "Flagged",
        },
        {
            timestamp: "2024-01-15 11:00",
            user: "user101",
            qrCode: "QR101",
            activity: "Single code used multiple times",
            status: "Resolved",
        },
        {
            timestamp: "2024-01-15 12:00",
            user: "user112",
            qrCode: "QR112",
            activity: "Unusual scan location",
            status: "Open",
        },
    ]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const navigate = useNavigate();  // ✅ initialize navigate

    // Filtered alerts
    const filteredFraudAlerts = fraudAlerts.filter(
        (alert) =>
            (alert.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                alert.qrCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                alert.activity.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (selectedStatus ? alert.status === selectedStatus : true)
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSettings((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        // Save settings logic here
        console.log("Saved settings", settings);
    };

    return (
        <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-28  relative overflow-hidden">

            {/* Dashboard Content */}
            <main className="px-8 pb-16 relative z-10">
                <div className="p-8  min-h-screen text-gray-100">
                    <div className=" flex justify-between items-center">
                        <div>
                            <h1 className="text-4xl font-bold mb-2">Settings</h1>
                            <p className="text-blue-900 mb-6 text-xl ">
                                Configure scan rate limits, single-use rules, and fraud detection parameters.
                            </p>
                        </div>
                        <div className="flex gap-4">

                            {/* ✅ Navigate button to StampCard */}
                            {/* <button
                                onClick={() => navigate("/tires")}
                                className="bg-[#EC3186] hover:bg-[#ff4b9a] text-white font-semibold px-6 py-3 rounded-xl shadow-md transition"
                            >
                                Go to Tiers
                            </button> */}
                            <button
                                onClick={() => navigate("/business-profile")}
                                className="bg-[#EC3186] hover:bg-[#ff4b9a] text-white font-semibold px-6 py-3 rounded-xl shadow-md transition"
                            >
                                Merchant Profile
                            </button>
                        </div>
                    </div>


                    {/* Scan Rate Limits */}
                    <section className="mb-4">
                        <h2 className="font-semibold text-xl mb-2">Scan Rate Limits</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="number"
                                name="maxPerHour"
                                placeholder="Maximum scans per hour e.g., 100"
                                className="p-3 rounded-lg bg-white  focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.maxPerHour}
                                onChange={handleChange}
                            />
                            <input
                                type="number"
                                name="maxPerDay"
                                placeholder="Maximum scans per day e.g., 500"
                                className="p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.maxPerDay}
                                onChange={handleChange}
                            />
                        </div>
                    </section>

                    {/* Single-Use Rules */}
                    <section className="mb-6 pt-2">
                        <h2 className="font-semibold text-2xl mb-2">Single-Use Rules</h2>
                        <div className="flex flex-col ml-2">
                            <label className="flex items-center text-lg gap-2">
                                <input
                                    type="radio"
                                    name="singleUseRule"
                                    value="multiple"
                                    checked={settings.singleUseRule === "multiple"}
                                    onChange={handleChange}
                                    className="accent-indigo-500"
                                />
                                Allow multiple uses of the same QR code
                            </label>
                            <label className="flex items-center text-xl gap-2">
                                <input
                                    type="radio"
                                    name="singleUseRule"
                                    value="single"
                                    checked={settings.singleUseRule === "single"}
                                    onChange={handleChange}
                                    className="accent-indigo-500"
                                />
                                Restrict each QR code to a single use
                            </label>
                        </div>
                    </section>

                    {/* Fraud Detection */}
                    <section className="my-6 pt-2">
                        <h2 className="font-semibold text-white text-2xl mb-2">Fraud Detection</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="unusualThreshold"
                                placeholder="Unusual scan activity threshold e.g., 50 scans / 5 mins"
                                className="p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.unusualThreshold}
                                onChange={handleChange}
                            />
                            <input
                                type="text"
                                name="alertFrequency"
                                placeholder="Alert frequency e.g., Immediately"
                                className="p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.alertFrequency}
                                onChange={handleChange}
                            />
                        </div>
                    </section>

                    {/* Whitelist / Blacklist */}
                    <section className="mb-12">
                        <h2 className="font-semibold text-white text-2xl mb-2">Whitelist / Blacklist</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="whitelistedQR"
                                placeholder="Whitelisted QR codes"
                                className="p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.whitelistedQR}
                                onChange={handleChange}
                            />
                            <input
                                type="text"
                                name="blacklistedUsers"
                                placeholder="Blacklisted users"
                                className="p-3 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={settings.blacklistedUsers}
                                onChange={handleChange}
                            />
                        </div>
                    </section>

                    {/* Fraud Alerts with Search + Filter */}
                    <section className="bg-white p-6 rounded-xl my-6">
                        {/* Header + Search/Filter */}
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
                            <h3 className="text-2xl font-bold text-[#EC3186]">Fraud Alerts</h3>
                            <div className="flex gap-3 flex-wrap">
                                <input
                                    type="text"
                                    placeholder="Search alerts..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 w-72 focus:ring-2 focus:ring-[#EC3186] focus:outline-none"
                                />
                                <select
                                    value={selectedStatus}
                                    onChange={(e) => setSelectedStatus(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-[#EC3186] focus:outline-none"
                                >
                                    <option value="">All Statuses</option>
                                    <option value="Flagged">Flagged</option>
                                    <option value="Resolved">Resolved</option>
                                    <option value="Open">Open</option>
                                </select>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="text-left text-[#EC3186]">
                                        <th className="pb-3">Timestamp</th>
                                        <th className="pb-3">User</th>
                                        <th className="pb-3">QR Code</th>
                                        <th className="pb-3">Activity</th>
                                        <th className="pb-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredFraudAlerts.map((alert, index) => (
                                        <tr
                                            key={index}
                                            className="border-t border-gray-200 hover:bg-gray-50 text-gray-700"
                                        >
                                            <td className="py-3">{alert.timestamp}</td>
                                            <td className="py-3 font-medium">{alert.user}</td>
                                            <td className="py-3">{alert.qrCode}</td>
                                            <td className="py-3">{alert.activity}</td>
                                            <td className="py-3">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${alert.status === "Flagged"
                                                        ? "bg-red-600 text-white"
                                                        : alert.status === "Resolved"
                                                            ? "bg-green-600 text-white"
                                                            : "bg-yellow-600 text-white"
                                                        }`}
                                                >
                                                    {alert.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>


                    {/* Save Button */}
                    <div className="text-right">
                        <button
                            onClick={handleSave}
                            className="inline-flex items-center gap-2 "
                        >
                            <NeonGradientButton
                                label="Start Free Trial"

                                icon={<Save size={20} />}
                                customColors={{
                                    from: "#ff7cb7ff",
                                    via: "#EC3186",
                                    to: "#ff7cb7ff",
                                    shadow: "#EC3186",
                                }}
                                rounded="full"
                                className="px-6 sm:px-8 py-4 sm:py-5 w-full sm:w-auto text-lg sm:text-xl"
                            />
                        </button>
                    </div>
                </div>
            </main>
        </div>

    );
};

export default MerchantSettings;
