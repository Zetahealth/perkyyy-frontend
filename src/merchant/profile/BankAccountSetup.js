import React, { useState, useEffect } from "react";
import { ShieldCheck, Lock, BadgeCheck } from "lucide-react";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService"
import { useToast } from "../../components/Toast/toastContext";

const BankAccountSetup = ({ onNext }) => {
  const [accountType, setAccountType] = useState("business");
  const { showToast } = useToast();
  const [progress, setProgress] = useState(50);
  const businessId = Number(localStorage.getItem("businessId"));
  const [formData, setFormData] = useState({
    account_holder_name: "",
    bank_name: "",
    account_number: "",
    ifsc_code: "",
  });
  const [bankExists, setBankExists] = useState(false);
  const [progressMessage, setProgressMessage] = useState("");
  const [status, setStatus] = useState("");
  // ==========================================
  // GET Bank Account (Edit Mode)
  // ==========================================
  useEffect(() => {
    if (!businessId) return;

    const fetchBankAccount = async () => {
      try {
        const res =
          await merchantBusinessSetupService.getBankAccount(businessId);

        const data = res?.bank_account;

        if (data) {
          setBankExists(true); // ✅ mark as exists
          setAccountType(data.account_type);
          setFormData({
            account_holder_name: data.account_holder_name || "",
            bank_name: data.bank_name || "",
            account_number: data.account_number || "",
            ifsc_code: data.ifsc_code || "",
          });
        }
      } catch (err) {
        setBankExists(false);
      }
    };

    fetchBankAccount();
  }, [businessId]);

  // ==========================================
  // GET Progress
  // ==========================================
  useEffect(() => {
    if (!businessId) return;

    const fetchProgress = async () => {
      try {
        const res =
          await merchantBusinessSetupService.getBusinessProgress(businessId);

        setProgress(res?.onboarding_progress || 50);
        setProgressMessage(res?.progress_message || "");
        setStatus(res?.status || "");

      } catch (err) {
        console.error("Progress fetch failed");
      }
    };

    fetchProgress();
  }, [businessId]);

  // ==========================================
  // POST Bank Account
  // ==========================================
  const handleSave = async () => {
    try {
      const res =
        await merchantBusinessSetupService.addBankAccount(
          businessId,
          {
            account_type: accountType,
            ...formData,
          }
        );

      showToast(
        res?.data?.message || "Bank account saved successfully",
        "success"
      );

      setBankExists(true);
      await fetchBankAccount();
    } catch (error) {
      showToast(
        error?.response?.data?.message || "Failed to save bank account",
        "error"
      );
    }
  };


  if (!businessId) {
    return (
      <div className="p-10 text-gray-500">
        Business not found
      </div>
    );
  }

  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-8xl px-8">

        {/* Step Progress */}
        {/* Step Progress */}
        <div
          className="
bg-gradient-to-br
from-blue-500
via-purple-700
to-pink-500
p-[1px]
rounded-3xl
shadow-2xl
mb-8
"
        >
          <div
            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
          >
            <div className="flex justify-between items-center mb-2">
              <p className="text-md font-medium text-gray-700">
                Step 2 of 4: Bank Account Setup
              </p>
              <p className="text-md font-semibold text-pink-600">
                {progress}%
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-pink-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p
              className={`text-md mt-2 font-medium ${status === "bank_completed"
                ? "text-green-600"
                : "text-gray-500"
                }`}
            >
              {progressMessage ||
                "Almost there! Verified accounts get faster payouts."}
            </p>
          </div>
        </div>
        <div
          className="
bg-gradient-to-br
from-blue-500
via-purple-700
to-pink-500
p-[1px]
rounded-3xl
shadow-2xl
mb-8
"
        >
          <div
            className="
bg-white/95
backdrop-blur-xl
rounded-3xl
p-6
"
          >
            {/* Title */}
            <h1 className="text-4xl font-bold text-[#093A66] mb-2">
              Bank Account Setup
            </h1>
            <p className="text-gray-600 mb-8">
              Securely link your bank account for merchant payouts. Your data is encrypted and safe.
            </p>

            {/* Account Type */}
            <div className="mb-6 text-black">
              <label className="block text-md font-semibold text-gray-700 mb-2">
                Account Type
              </label>

              <div className="flex bg-gray-100 rounded-lg p-1 text-black">
                <button
                  onClick={() => setAccountType("personal")}
                  className={`flex-1 py-2 rounded-md ${accountType === "personal"
                    ? "bg-white shadow"
                    : "text-gray-500"
                    }`}
                >
                  Personal
                </button>

                <button
                  onClick={() => setAccountType("business")}
                  className={`flex-1 py-2 rounded-md ${accountType === "business"
                    ? "bg-white text-pink-600 shadow"
                    : "text-gray-500"
                    }`}
                >
                  Business
                </button>
              </div>
            </div>

            {/* Account Holder */}
            <div className="mb-6 text-black">
              <label className="block text-md font-semibold text-gray-700 mb-1">
                Account Holder Name
              </label>
              <input
                type="text"
                placeholder="John Doe or Business Name"
                value={formData.account_holder_name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    account_holder_name: e.target.value,
                  })
                }
                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            {/* Bank + Account Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 text-black">
              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Bank Name
                </label>
                <input
                  type="text"
                  placeholder="Bank Name"
                  value={formData.bank_name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bank_name: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Account Number
                </label>
                <input
                  type="number"
                  placeholder="••••••••••••"
                  value={formData.account_number}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      account_number: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                />
              </div>
            </div>

            {/* IFSC / SWIFT */}
            <div className="mb-8">
              <label className="block text-md font-semibold text-gray-700 mb-1">
                Swift / IFSC Code
              </label>
              <input
                type="text"
                placeholder="ABCDE12345"
                value={formData.ifsc_code}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ifsc_code: e.target.value,
                  })
                }
                className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            {/* Security Badges */}
            <div className="flex justify-center gap-8 text-sm text-black mb-8">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-pink-600" />
                256-BIT SSL
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-600" />
                ENCRYPTED DATA
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-pink-600" />
                PCI COMPLIANT
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={bankExists}
            className={`flex-1 px-8 py-3 rounded-2xl font-semibold shadow-xl transition-all duration-300 ${bankExists
                ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
                : "text-white bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 hover:scale-105 cursor-pointer"
              }`}
          >
            {bankExists ? "Bank Account Already Added" : "Save Bank Account"}
          </button>

          {/* Continue Button */}
          <button
            disabled={!bankExists}
            onClick={async () => {
              try {
                await merchantBusinessSetupService.getFinalReview(businessId);
                onNext();
              } catch (error) {
                showToast(
                  error?.response?.data?.message || "Something went wrong",
                  "error"
                );
              }
            }}
            className={`flex-1 px-8 py-3 rounded-2xl font-semibold shadow-xl transition-all duration-300 ${bankExists
                ? "text-white bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 hover:scale-105 cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
              }`}
          >
            Continue to Verification →
          </button>
        </div>


        {/* Footer */}
        <div className="text-center text-md text-gray-500 mt-8">
          Need help?{" "}
          <span className="text-pink-600 cursor-pointer hover:underline">
            Contact Merchant Support
          </span>{" "}
          or{" "}
          <span className="text-pink-600 cursor-pointer hover:underline">
            View FAQ
          </span>
        </div>
      </div>
    </div>
  );
};

export default BankAccountSetup;
