import React from "react";
import NeonGradientButton from "../reUsableComponents/NeonGradientButton";
import { QrCode } from "lucide-react";

const WalletButtons = ({ userId }) => {
    const handleAddToAppleWallet = () => {
        // Call backend to generate & return .pkpass
        window.location.href = `/api/wallet/apple/${userId}`;
    };

    const handleAddToGoogleWallet = () => {
        // Call backend to generate JWT link for Google Wallet
        window.location.href = `/api/wallet/google/${userId}`;
    };

    return (
        <div className="flex gap-4">
            <NeonGradientButton
                label="Add to Apple Wallet"
                icon={<QrCode size={18} />}
                onClick={handleAddToAppleWallet}
                customColors={{
                    from: "#ff7cb7ff",
                    via: "#EC3186",
                    to: "#ff7cb7ff",
                    shadow: "#EC3186",
                }}
                className="py-3 px-6 text-sm"
            />

            {/* <NeonGradientButton
        label="Add to Google Wallet"
        icon={<QrCode size={18} />}
        onClick={handleAddToGoogleWallet}
        customColors={{
          from: "#4285F4",
          via: "#34A853",
          to: "#FBBC05",
          shadow: "#EA4335",
        }}
        className="py-3 px-6 text-sm"
      /> */}
        </div>
    );
};

export default WalletButtons;
