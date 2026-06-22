// MerchantQRScanner.jsx
import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

const MerchantQRScanner = ({ onScanSuccess, active }) => {
  const qrRef = useRef(null);
  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);

  // Stop camera safely
  const stopScanner = async () => {
    if (qrRef.current) {
      try {
        const state = qrRef.current.getState?.();
        if (state === "SCANNING") await qrRef.current.stop();
        await qrRef.current.clear();
      } catch {}
      setScanning(false);
    }
  };

  useEffect(() => {
    if (!active) {
      stopScanner();
      return;
    }

    const container = document.getElementById("merchant-qr-reader");
    if (container) container.innerHTML = "";

    const html5QrCode = new Html5Qrcode("merchant-qr-reader");
    qrRef.current = html5QrCode;

    html5QrCode
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => onScanSuccess(decodedText),
        (err) => {}
      )
      .then(() => setScanning(true))
      .catch((err) => setError("Camera start failed: " + err));

    return () => stopScanner();
  }, [active, onScanSuccess]);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div
        id="merchant-qr-reader"
        className="w-full h-64 sm:h-80 md:h-96 bg-gray-100 relative rounded-lg overflow-hidden mb-4"
      >
        {error && (
          <p className="text-red-500 text-sm absolute top-2 left-2 z-20 bg-white px-2 py-1 rounded">
            {error}
          </p>
        )}
      </div>

      {scanning && (
        <button
          onClick={stopScanner}
          className="px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition w-full sm:w-auto"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

export default MerchantQRScanner;
