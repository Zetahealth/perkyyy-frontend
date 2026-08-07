import React, { useState, useEffect, useRef } from "react";
import { Store, Coffee, QrCode, Camera, Gift } from "lucide-react";
import MerchantQRScanner from "./MerchantQRScanner";
import WalletButtons from "./WalletButtons";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";


const initialShops = [
  { id: "coffee-haven", name: "Coffee Haven", visits: 3, total: 10, time: "Visited today", redeemed: false },
  { id: "bakery-corner", name: "Bakery Corner", visits: 4, total: 10, time: "Visited yesterday", redeemed: false },
  { id: "sweet-treats", name: "Sweet Treats", visits: 8, total: 10, time: "Visited 3 days ago", redeemed: false },
];

const QRCodePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("show");
  const [shops, setShops] = useState(initialShops);
  const [toast, setToast] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState("");
  const [merchantProfile, setMerchantProfile] = useState(null);
  const [manualCode, setManualCode] = useState("");

  const scannerRef = useRef(null);
  const hasScannedRef = useRef(false);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser") || localStorage.getItem("perkyyy_user");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Invalid user data:", e);
      }
    }
  }, []);


  const hardStopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        await scannerRef.current.clear();
        scannerRef.current = null;
      } catch (e) {
        console.warn("Scanner already stopped");
      }
    }
  };



  const extractBusinessIdFromQR = (qrText) => {
    try {
      if (qrText.startsWith("{")) {
        const parsed = JSON.parse(qrText);

        return (
          parsed.business_id ||
          parsed.id ||
          parsed.business?.id
        );
      }

      return qrText;
    } catch (err) {
      console.error(err);
      return null;
    }
  };


  useEffect(() => {
    if (!isScanning) return;

    const html5QrCode = new Html5Qrcode("merchant-qr-reader");

    const facingMode = navigator.userAgent.match(/Mobi/)
      ? { exact: "environment" }
      : "user";

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then(() => {
        html5QrCode.start(
          { facingMode },
          {
            fps: 10,
            qrbox: {
              width: 320,
              height: 320,
            },
          },
          async (decodedText) => {
            if (hasScannedRef.current) return;

            hasScannedRef.current = true;

            setIsScanning(false);

            await hardStopScanner();

            const businessId = extractBusinessIdFromQR(decodedText);

            if (!businessId) {
              setError("Invalid Merchant QR");
              return;
            }

            console.log("Business ID:", businessId);

           console.log("Navigate:", `/user/merchant/${businessId}`);

navigate(`/user/merchant/${businessId}`);
          },
          (err) => {
            if (err?.name !== "NotFoundException") {
              console.log(err);
            }
          }
        );
      })
      .catch(() => {
        setError("Camera permission denied");
      });

    scannerRef.current = html5QrCode;

    return () => {
      hardStopScanner();
    };
  }, [isScanning]);

  const handleValidate = () => {
    const businessId = extractBusinessIdFromQR(manualCode);

    if (!businessId) {
      setError("Invalid Merchant QR");
      return;
    }

  navigate(`/user/merchant/${businessId}`);
  };


const userRole =
  currentUser?.role ||
  currentUser?.user_role ||
  currentUser?.userType ||
  null;

console.log("Current User:", currentUser);
console.log("User Role:", userRole);



  const handleRedeem = (shopId) => {
    setShops((prev) =>
      prev.map((shop) => {
        if (shop.id === shopId) {
          if (shop.visits >= shop.total && !shop.redeemed) {
            setToast(`🎉 Reward redeemed at ${shop.name}!`);
            setTimeout(() => setToast(""), 3000);
            return { ...shop, redeemed: true };
          } else {
            setToast("❌ Not enough stamps to redeem");
            setTimeout(() => setToast(""), 3000);
          }
        }
        return shop;
      })
    );
  };

  if (!currentUser) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#fcd600ff] text-[#EC3186] text-2xl font-bold">
        Loading your profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcd600ff] text-white font-sans pt-3 md:pt-24 relative overflow-hidden">
      <div className="flex-1 overflow-y-auto flex justify-center md:px-12 py-6 space-y-8 relative z-10">
        <div className="w-full max-w-full md:max-w-2xl lg:max-w-3xl px-0 md:px-6 py-4">

          {/* Greeting */}
          <div className="bg-white shadow rounded-lg p-4 text-center mb-4">
            <h2 className="text-3xl md:text-5xl font-bold text-[#FF6748]">
              Hello, {currentUser.full_name?.split(" ")[0] || "User"}!
            </h2>
            <p className="text-gray-500 text-xl mt-1">
              Manage your loyalty program with QR codes
            </p>
          </div>

          {/* Tabs + Wallet Buttons */}
          <div className="flex justify-between items-center mb-4 px-4 md:px-0 gap-4">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab("show")}
                className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === "show" ? "bg-[#FF6748] text-white" : "bg-gray-200 text-gray-700"
                  }`}
              >
                <QrCode className="inline w-4 h-4 mr-1" />
                Show My QR
              </button>
              <button
                onClick={() => setActiveTab("scan")}
                className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === "scan" ? "bg-[#FF6748] text-white" : "bg-gray-200 text-gray-700"
                  }`}
              >
                <Camera className="inline w-4 h-4 mr-1" />
                Scan Merchant QR
              </button>
            </div>

            <WalletButtons userId={currentUser?.id} />
          </div>

          {/* Show My QR */}
          {activeTab === "show" && (
            <div className="bg-white shadow rounded-lg p-4 px-6 text-center m-6">
              <h3 className="text-lg md:text-xl font-semibold text-[#2D2D2D]">
                Your QR Code
              </h3>
              <div className="bg-[#FFD9D1] rounded-lg flex justify-center p-4 my-3">
                {currentUser.qr_code_url ? (
                  <img
                    src={currentUser.qr_code_url}
                    alt="User QR Code"
                    className="w-64 h-64 md:w-72 md:h-72 object-contain"
                  />
                ) : (
                  <p className="text-gray-500">QR Code not available</p>
                )}
              </div>
              <p className="text-gray-400 text-sm mt-3">
                Merchants will scan this code to add stamps or validate rewards
              </p>
            </div>
          )}

          {/* Scan Merchant QR */}
          {activeTab === "scan" && (
            <div className="bg-white shadow rounded-lg p-4 text-center mb-4">
              <h3 className="text-lg md:text-xl font-semibold text-[#2D2D2D]">
                Scan Merchant QR
              </h3>
              <div className="bg-white shadow rounded-lg p-6">

                <h3 className="text-xl font-bold mb-4">
                  Scan Merchant QR
                </h3>

                {!isScanning ? (
                  <button
                    onClick={() => {
                      hasScannedRef.current = false;
                      setIsScanning(true);
                    }}
                    className="w-full h-72 bg-gradient-to-r
      from-pink-50
      via-purple-50
      to-blue-50
      border
      border-purple-300
      rounded-3xl"
                  >
                    <Camera className="mx-auto mb-2" />
                    Start Scanning
                  </button>
                ) : (
                  <div className="relative w-72 h-72 mx-auto">
                    <div
                      id="merchant-qr-reader"
                      className="absolute inset-0"
                    />
                  </div>
                )}

                {error && (
                  <p className="text-red-600 mt-4">
                    {error}
                  </p>
                )}

                <div className="mt-6 text-black">
                  <p className="font-semibold mb-2">
                    Manual Code
                  </p>

                  <input
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    className="w-full p-3 border rounded-md"
                  />

                  <button
                    onClick={handleValidate}
                    className="w-full mt-3 bg-gradient-to-r
      from-pink-500
      via-purple-700
      to-blue-600
      text-white
      rounded-xl
      py-2"
                  >
                    Validate
                  </button>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-3">
                Point your camera at the merchant's QR code to view merchant details
              </p>
            </div>
          )}

          {/* Visited Shops */}
          {/* <div className="bg-white shadow rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Store className="w-5 h-5 text-[#FF6748]" />
              <h3 className="font-semibold text-gray-800">Visited Shops</h3>
            </div>
            <ul className="space-y-4">
              {shops.map((shop, idx) => {
                const canRedeem = shop.visits >= shop.total && !shop.redeemed;
                return (
                  <li key={idx} className="flex items-center justify-between border-b last:border-b-0 pb-2">
                    <div className="flex items-center gap-2">
                      <Coffee className="w-5 h-5 text-[#FF6748]" />
                      <div>
                        <p className="font-medium text-gray-800">{shop.name}</p>
                        <p className="text-xs md:text-sm text-gray-500">{shop.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base text-[#3B82F6] font-medium">
                        {shop.visits}/{shop.total}
                      </span>
                      {canRedeem && (
                        <button
                          onClick={() => handleRedeem(shop.id)}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-green-500 text-white rounded-full hover:bg-green-600 transition"
                        >
                          <Gift className="w-4 h-4" />
                          Redeem
                        </button>
                      )}
                      {shop.redeemed && (
                        <span className="text-green-600 font-semibold flex items-center gap-1">
                          <Gift className="w-4 h-4" /> Redeemed
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div> */}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-[#FF6748] text-white px-6 py-3 rounded-lg shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
};

export default QRCodePage;
