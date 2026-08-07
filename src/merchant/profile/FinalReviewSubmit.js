import React, { useState, useEffect } from "react";
import { Edit, Building2, Landmark, FileText, ChevronRight } from "lucide-react";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService";
import { useToast } from "../../components/Toast/toastContext";


const FinalReviewSubmit = ({ onEdit, onComplete }) => {
  const [agreed, setAgreed] = useState(false);
  const [business, setBusiness] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
    const { showToast } = useToast();

  const businessId = Number(localStorage.getItem("businessId"));

  const fetchFinalReview = async () => {
    try {
      setLoading(true);

      const res =
        await merchantBusinessSetupService.getFinalReview(businessId);

      console.log("📦 Final Review Data:", res);

      if (res?.status === "ok") {
        setBusiness({
          identity: res.business_identity,
          bank: res.bank_details,
        });

        setDocuments(res.documents || []);
      }

    } catch (err) {
      console.error("Failed to fetch final review", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (businessId) {
      fetchFinalReview();
    }
  }, [businessId]);

const handleSubmitVerification = async () => {
  try {
    setSubmitting(true);

    await merchantBusinessSetupService.startVerification(businessId);

    showToast("Verification submitted successfully!", "success");

    onComplete?.(); // Go to Security tab

  } catch (err) {
    console.error(err);

    showToast(
      err?.response?.data?.message || "Failed to submit verification",
      "error"
    );
  } finally {
    setSubmitting(false);
  }
};

  if (loading) {
    return <div className="p-10 text-gray-500">Loading...</div>;
  }
  console.log({
  agreed,
  submitting,
  businessId
});

  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-8xl px-8">

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-md font-semibold text-gray-700">
              Onboarding Progress
            </span>
            <span className="text-md font-semibold text-pink-600">
              95%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-pink-600 h-2 rounded-full w-[95%]" />
          </div>
          <p className="text-md text-gray-500 mt-2">
            Final Step: Review & Submit
          </p>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-[#093A66] mb-2">
          Final Review
        </h1>
        <p className="text-gray-600 mb-8">
          Please review your business information carefully. Once submitted, your application will enter the verification queue.
        </p>

        {/* Business Identity */}
        <div className="border border-white rounded-xl p-5 mb-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <Building2 className="w-12 h-12 text-pink-600 mt-2" />
              <div>
                <p className="font-semibold text-lg text-[#093A66]">
                  Business Identity
                </p>
                <p className="text-md text-gray-600 mt-1">
                  • Company: <span className="font-medium">{business?.identity?.name}</span>
                </p>
                <p className="text-md text-gray-600 mt-1">• Registration: <span className="font-medium"> {business?.identity?.gstin || "N/A"}</span> </p>
                <p className="text-md text-gray-600 mt-1">• Category: <span className="font-medium">{business?.identity?.industry}</span></p>
              </div>
            </div>

            <button
             onClick={() => onEdit && onEdit("business")}
              className="text-lg hover:underline flex items-center gap-1 mt-4"
            >
              <Edit className="w-6 h-6 text-pink-600" /> Edit
            </button>
          </div>
        </div>

        {/* Bank Details */}
        <div className="border border-white rounded-xl p-5 mb-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <Landmark className="w-12 h-12 text-pink-600 mt-2" />
              <div>
                <p className="font-semibold text-lg text-[#093A66]">
                  Bank Details
                </p>
                <p className="text-md text-gray-600 mt-1">
                  • Bank: <span className="font-medium">  {business?.bank?.bank_name || "Not Provided"}</span>
                </p>
                <p className="text-md text-gray-600 mt-1">•
                  Account: <span className="font-medium "> {business?.bank?.account_number || "****"}</span></p>
                <p className="text-md text-gray-600 mt-1"> •
                  Type: <span className="font-medium"> {business?.bank?.account_type || "Business"}</span></p>
              </div>
            </div>

            <button
               onClick={() => onEdit && onEdit("bank")}
              className="text-lg hover:underline flex items-center gap-1"
            >
              <Edit className="w-6 h-6 text-pink-600" /> Edit
            </button>
          </div>
        </div>

        {/* Uploaded Documents */}
        <div className="border border-white rounded-xl p-5 mb-8">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <FileText className="w-12 h-12 text-pink-600 mt-2" />
              <div className="mt-3 space-y-2">
                <p className="font-semibold text-lg text-[#093A66]">
                  Business Documents
                </p>
                {documents.length > 0 ? (
                  documents.map((doc, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center text-md"
                    >
                      {/* Left → Doc Type */}
                      <span className="text-md text-gray-700 capitalize">
                        • {doc.doc_type.replace("_", " ")} :
                      </span>

                      {/* Right → Status */}
                      <span
                        className={`font-medium ${doc.status === "uploaded"
                          ? "text-green-600"
                          : doc.status === "pending"
                            ? "text-yellow-600"
                            : doc.status === "not_uploaded"
                              ? "text-gray-400"
                              : "text-gray-500"
                          }`}
                      >
                        {doc.status.replace("_", " ")}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400">No documents available</p>
                )}
              </div>

            </div>

            <button
              onClick={() => onEdit && onEdit("documents")}
              className="text-lg hover:underline flex items-center gap-1"
            >
              <Edit className="w-6 h-6 text-pink-600" /> Edit
            </button>
          </div>
        </div>

        {/* Agreement */}
        <div className="flex items-start gap-3 mb-8">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4"
          />
          <p className="text-md text-gray-600">
            I certify that the information provided is accurate to the best of my knowledge.
            I agree to the{" "}
            <span className="text-pink-600 cursor-pointer hover:underline">
              Merchant Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-pink-600 cursor-pointer hover:underline">
              Privacy Policy
            </span>.
          </p>
        </div>

        {/* Submit */}
       <div
  className="flex flex-col items-center relative z-50"
  style={{ pointerEvents: "auto" }}
>
<button
  onClick={handleSubmitVerification}
  disabled={!agreed || submitting}
  className={`flex items-center justify-center gap-2 px-8 py-3 rounded-2xl font-semibold shadow-xl transition-all duration-300 ${
    agreed && !submitting
      ? "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white hover:scale-105 cursor-pointer"
      : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
  }`}
>
  {submitting ? "Submitting..." : "Submit for Verification"}
  <ChevronRight />
</button>


          <p className="text-md text-gray-500 mt-4">
            Verification typically takes 2–3 business days.
          </p>
        </div>

      </div>
    </div>
  );
};

export default FinalReviewSubmit;
