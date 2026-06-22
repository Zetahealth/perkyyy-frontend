import React, { useState, useRef } from "react";
import { useLocation } from "react-router-dom";

import {
    Mail,
    MessageSquare,
    Link as LinkIcon,
    QrCode,
    Download,
    Gift,
    Clock,
    MapPin,
    Star,
    Award,
} from "lucide-react";
import * as htmlToImage from "html-to-image";
import { saveAs } from "file-saver";
import Coffe from "../assets/stampe/Coffee.png";
import stampPublishService from "../services/merchantService/stampPublishService";

import { point } from "leaflet";

const StampCardPublish = () => {
    const [selected, setSelected] = useState("qr");
    const [link] = useState("https://yourlink.com/stamps/12345");
    const [size, setSize] = useState("512");
    const [errorCorrection, setErrorCorrection] = useState("Medium");
    const [embedLogo, setEmbedLogo] = useState(false);

    const location = useLocation();
    const selectedStamp = location.state?.stamp;

    if (!selectedStamp) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-2xl font-bold text-red-500">
                    No stamp selected. Please go back and choose a stamp.
                </h2>
            </div>
        );
    }
    const merchant = {
        name: "Cafe Delight",
        rating: 4.7,
        location: "123 Main St",
        distance: "0.5 km",
        rewards: "10% off",
        stamp: selectedStamp.code,
        uints: selectedStamp.units,
        points: selectedStamp.points,
        open: "9:00 AM - 9:00 PM",
        tags: ["Coffee", "Bakery", "WiFi"],
        category: "Cafe",
    };


    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [userId, setUserId] = useState("");

    const [responseMessage, setResponseMessage] = useState("");
    const [generatedLink, setGeneratedLink] = useState("");
    const [qrImage, setQrImage] = useState("");

    const [apiResponse, setApiResponse] = useState(null);
    const [showResponseModal, setShowResponseModal] = useState(false);


    const cardRef = useRef(null); // Ref for the stamp card

    const options = [
        { id: "email", label: "Email Campaign", icon: <Mail className="w-5 h-5" /> },
        { id: "inapp", label: "In-App Message", icon: <MessageSquare className="w-5 h-5" /> },
        { id: "share", label: "Shareable Links", icon: <LinkIcon className="w-5 h-5" /> },
        { id: "qr", label: "QR Code Generator", icon: <QrCode className="w-5 h-5" /> },
    ];


    // const merchant = {
    //     name: "Cafe Delight",
    //     rating: 4.7,
    //     location: "123 Main St",
    //     distance: "0.5 km",
    //     rewards: "10% off",
    //     stamp: "coffie mini",
    //     uints: "50",
    //     points: "100",
    //     open: "9:00 AM - 9:00 PM",
    //     tags: ["Coffee", "Bakery", "WiFi"],
    //     category: "Cafe",
    // };


    const handlePublish = async () => {
        if (!selectedStamp?.id && !selectedStamp?.stamp_id) {
            alert("Invalid stamp selected");
            return;
        }

        const stampId = selectedStamp.id || selectedStamp.stamp_id;

        let payload = {
            stamp_id: stampId,
        };

        switch (selected) {
            case "qr":
                payload = {
                    ...payload,
                    option: "qr",
                    link: link,
                    size: Number(size),
                };
                break;

            case "share":
                payload = {
                    ...payload,
                    option: "link",
                };
                break;

            case "email":
                if (!email) return alert("Enter email address");
                payload = {
                    ...payload,
                    option: "email",
                    email: email,
                };
                break;

            case "inapp":
                if (!userId) return alert("Enter user ID");
                payload = {
                    ...payload,
                    option: "in_app",
                    user_id: Number(userId),
                };
                break;

            default:
                return;
        }

        try {
            setLoading(true);
            const res = await stampPublishService.publishStamp(payload);

            console.log("Publish Response:", res);

            setApiResponse(res);
            setShowResponseModal(true);

            if (res.link) {
                setGeneratedLink(res.link);
            } else {
                setGeneratedLink("");
            }

            if (res.qr_image) {
                setQrImage(res.qr_image);
            } else {
                setQrImage("");
            }

        } catch (err) {
            alert(err);
        } finally {
            setLoading(false);
        }
    };


    // Function to download stamp card as PNG
    const downloadCard = () => {
        if (cardRef.current === null) return;
        htmlToImage.toPng(cardRef.current)
            .then((dataUrl) => {
                saveAs(dataUrl, `${selectedStamp.code}-stamp-card.png`);
            })
            .catch((err) => {
                console.error("Failed to download stamp card:", err);
            });
    };

    return (
        <div className="min-h-screen bg-[#fcd600ff] text-black font-sans pt-32 px-12 relative overflow-hidden">


            <main className="px-12 py-6 space-y-4 relative z-10">
                <h2 className="text-4xl font-semibold mb-2">Publish Options Selection</h2>
                <p className="text-gray-800 text-xl max-w-xl mb-6 pr-12">
                    Choose how you want to distribute the generated stamps or create a QR code.
                </p>

                <div className="grid md:grid-cols-[50%_40%] gap-16 py-8">
                    {/* LEFT SIDE */}
                    <div className="flex flex-col gap-4">
                        {options.map((opt) => (
                            <button
                                key={opt.id}
                                onClick={() => setSelected(opt.id)}
                                className={`flex items-center gap-4 px-4 py-3 border rounded-2xl bg-white text-[#EC3186] text-xl transition
                                    ${selected === opt.id
                                        ? "border-blue-500 bg-blue-50 text-blue-600"
                                        : "border-gray-200 hover:border-[#EC3186]"
                                    }`}
                            >
                                {opt.icon}
                                <span className="font-medium">{opt.label}</span>
                            </button>
                        ))}
                        {selected === "email" && (
                            <div className="mt-4">
                                <label className="text-xl font-medium text-gray-600">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-2 w-full border rounded-lg px-3 py-4"
                                    placeholder="Enter email"
                                />
                            </div>
                        )}

                        {selected === "inapp" && (
                            <div className="mt-4">
                                <label className="text-xl font-medium text-gray-600">User ID</label>
                                <input
                                    type="number"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    className="mt-2 w-full border rounded-lg px-3 py-4"
                                    placeholder="Enter user ID"
                                />
                            </div>
                        )}


                        {selected === "qr" && (
                            <div className="mt-4 space-y-4">
                                <div>
                                    <label className="text-xl font-medium text-gray-600">Link</label>
                                    <input
                                        type="text"
                                        value={link}
                                        readOnly
                                        className="mt-2 w-full border rounded-lg px-3 py-4 text-xl text-gray-600 bg-gray-50"
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="text-xl font-medium text-gray-600">Size</label>
                                        <select
                                            className="mt-1 w-full border rounded-lg px-3 py-4 text-sm"
                                            value={size}
                                            onChange={(e) => setSize(e.target.value)}
                                        >
                                            <option value="128">128px</option>
                                            <option value="256">256px</option>
                                            <option value="512">512px</option>
                                        </select>
                                    </div>
                                    <div className="flex-1">
                                        <label className="text-xl font-medium text-gray-600">
                                            Error Correction
                                        </label>
                                        <select
                                            className="mt-1 w-full border rounded-lg px-3 py-4 text-sm"
                                            value={errorCorrection}
                                            onChange={(e) => setErrorCorrection(e.target.value)}
                                        >
                                            <option>Low</option>
                                            <option>Medium</option>
                                            <option>High</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="embedLogo"
                                        checked={embedLogo}
                                        onChange={(e) => setEmbedLogo(e.target.checked)}
                                        className="w-6 h-6"
                                    />
                                    <label htmlFor="embedLogo" className="text-lg text-[#EC3186]">
                                        Embed Logo
                                    </label>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT SIDE: Stamp Card Preview */}
                    <div ref={cardRef} className="bg-white p-5 space-y-3 rounded-2xl shadow-lg w-full max-w-lg ">
                        {/* Image at the top */}
                        <img
                            src={Coffe} // URL or imported image
                            alt={merchant.name}
                            className="w-full h-72 object-cover rounded-2xl"
                        />
                        {selected === "qr" ? (
                            <div ref={cardRef} className="bg-white p-5 space-y-3 rounded-2xl shadow-lg w-full max-w-lg">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">{merchant.name}</h2>
                                    <div className="flex items-center text-yellow-500">
                                        <Star className="w-5 h-5 fill-yellow-400" />
                                        <span className="ml-1 font-semibold text-gray-700">{merchant.rating}</span>
                                    </div>
                                </div>
                                <div className="flex-cols justify-between items-center">
                                    <h2 className="text-2xl font-bold text-gray-800">Stamp Card - {selectedStamp.code}</h2>
                                    <div className="flex flex-col gap-1 text-gray-700">
                                        <div className="flex items-center gap-2 text-yellow-500">
                                            <Gift className="w-4 h-4 text-[#EC3186]" /> {/* Icon for units */}
                                            <span className="font-semibold text-black">Units - {selectedStamp.units}</span>
                                        </div>

                                        <div className="flex items-center gap-2 text-yellow-500">
                                            <Award className="w-4 h-4 text-[#EC3186]" /> {/* Icon for points */}
                                            <span className="font-semibold text-black">Points - {selectedStamp.points}</span>
                                        </div>
                                    </div>

                                </div>

                                <div className="flex items-center text-gray-600 text-sm">
                                    <MapPin className="w-4 h-4 mr-1 text-[#EC3186]" />
                                    {merchant.location} • {merchant.distance}
                                </div>

                                <div className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                    <Gift className="w-4 h-4 text-[#EC3186]" />
                                    {merchant.rewards}
                                </div>

                                <div className="flex items-center text-gray-600 text-sm">
                                    <Clock className="w-4 h-4 mr-1 text-[#EC3186]" /> {merchant.open}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {merchant.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="inline-block bg-pink-50 text-[#EC3186] px-3 py-1 rounded-full text-xs font-semibold"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                    <span className="inline-block bg-[#EC3186]/10 text-[#EC3186] px-3 py-1 rounded-full text-xs font-semibold">
                                        {merchant.category}
                                    </span>
                                </div>

                                <button className="mt-3 w-full bg-gradient-to-r from-[#EC3186] to-[#FF6D48] text-white py-2 rounded-full font-semibold hover:opacity-90 transition-all">
                                    View Details
                                </button>
                            </div>
                        ) : (
                            <div className="w-40 h-52 bg-gray-100 border rounded-md flex items-center justify-center mb-4">
                                <span className="text-xs text-gray-500">Preview</span>
                            </div>
                        )}

                        <p className="text-lg text-gray-500 mt-3">Stamp Card Preview</p>

                        {selected === "qr" && (
                            <button
                                onClick={downloadCard}
                                className="mt-4 flex items-center gap-2 bg-[#EC3186] text-white px-4 py-2 rounded-lg shadow"
                            >
                                <Download className="w-6 h-6" />
                                Download PNG
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                    <button className="px-6 py-2 rounded-lg border-2 border-[#EC3186] text-[#EC3186] text-xl font-bold hover:bg-gray-100">
                        Cancel
                    </button>
                    <button
                        onClick={handlePublish}
                        disabled={loading}
                        className="px-6 py-2 rounded-lg bg-[#EC3186] text-white"
                    >
                        {loading ? "Publishing..." : "Publish Now"}
                    </button>

                </div>
                {showResponseModal && apiResponse && (
                    <div className="fixed inset-0   flex items-center justify-center z-50">
                        <div className="bg-white w-[700px] max-h-[70vh] top-12 overflow-y-auto rounded-2xl p-6 relative shadow-xl">

                            {/* Close Button */}
                            <button
                                onClick={() => setShowResponseModal(false)}
                                className="absolute top-4 right-4 text-gray-600 hover:text-black"
                            >
                                ✕
                            </button>

                            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                                Publish stamp Response
                            </h2>

                            {/* Message */}
                            <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg">
                                {apiResponse.message}
                            </div>

                            {/* Recipient */}
                            {apiResponse.recipient && (
                                <div className="mb-3">
                                    <strong>Recipient:</strong> {apiResponse.recipient}
                                </div>
                            )}

                            {/* Generated Link */}
                            {apiResponse.link && (
                                <div className="mb-3">
                                    <strong>Generated Link:</strong>
                                    <input
                                        value={apiResponse.link}
                                        readOnly
                                        className="w-full mt-2 border rounded-lg px-3 py-2"
                                    />
                                </div>
                            )}

                            {/* QR Image */}
                            {apiResponse.qr_image && (
                                <div className="mb-4 text-black">
                                    <strong>QR Code:</strong>
                                    <img
                                        src={apiResponse.qr_image}
                                        alt="QR"
                                        className="mt-2 w-52 h-52 border rounded-lg mx-auto"
                                    />
                                </div>
                            )}

                            {/* Stamp Object */}
                            {apiResponse.stamp && (
                                <div>
                                    <h3 className="text-xl text-black font-semibold mb-2">
                                        Stamp Details
                                    </h3>

                                    <div className="grid grid-cols-2 gap-3 text-md text-black">
                                        {Object.entries(apiResponse.stamp).map(([key, value]) => (
                                            <div
                                                key={key}
                                                className="bg-gray-100 p-2 rounded"
                                            >
                                                <strong>{key}:</strong>{" "}
                                                {String(value)}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Full JSON (Raw View) */}
                            {/* <div className="mt-6">
                                <h3 className="text-xl font-semibold mb-2">
                                    Raw JSON
                                </h3>
                                <pre className="bg-black text-green-400 p-4 rounded-lg text-xs overflow-auto">
                                    {JSON.stringify(apiResponse, null, 2)}
                                </pre>
                            </div> */}
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default StampCardPublish;
