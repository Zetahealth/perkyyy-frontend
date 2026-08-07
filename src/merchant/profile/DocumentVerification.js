import React, { useState, useEffect } from "react";
import {
    UploadCloud,
    ShieldCheck,
    FileText,
    Eye,
    Trash2,
    RefreshCcw,
} from "lucide-react";
import merchantBusinessSetupService from "../../services/merchantService/merchantBusinessSetupService"


const uploadDocuments = [
    {
        key: "registration",
        title: "Business Registration",
        icon: <UploadCloud className="text-white w-8 h-8" />,
    },
    {
        key: "bank_statement",
        title: "Bank Statement",
        icon: <ShieldCheck className="text-white w-8 h-8" />,
    },
    {
        key: "identity_proof",
        title: "Identity Proof",
        icon: <FileText className="text-white w-8 h-8" />,
    },
];

const DocumentVerification = ({ onContinue, onBack }) => {

    const [files, setFiles] = useState({});
    const [loadingDoc, setLoadingDoc] = useState(null);
    // const [verificationLoading, setVerificationLoading] = useState(false);
    const [documents, setDocuments] = useState([]);
    const [loadingDocs, setLoadingDocs] = useState(false);

    const [progress, setProgress] = useState(75);
    const [progressMessage, setProgressMessage] = useState("");
    const [status, setStatus] = useState("");

    const businessId = Number(localStorage.getItem("businessId"));



    const handleUpload = async (docType) => {
        try {
            const file = files[docType];

            if (!file) {
                alert("Please select a file first");
                return;
            }

            setLoadingDoc(docType);

            await merchantBusinessSetupService.uploadDocument(
                businessId,
                docType,
                file
            );
            await fetchDocuments();
            await fetchProgress(); // refresh progress dynamically

            alert(`${docType} uploaded successfully!`);

            setFiles((prev) => ({
                ...prev,
                [docType]: null,
            }));

        } catch (err) {
            console.error("Upload failed", err);
            alert("Upload failed");
        } finally {
            setLoadingDoc(null);
        }
    };

    // ==========================================
    // 📊 GET Progress
    // ==========================================


    const fetchProgress = async () => {
        try {
            const res =
                await merchantBusinessSetupService.getBusinessProgress(businessId);

            setProgress(res?.onboarding_progress || 75);
            setProgressMessage(res?.progress_message || "");
            setStatus(res?.status || "");

        } catch (err) {
            console.error("Progress fetch failed");
        }
    };

    useEffect(() => {
        if (!businessId) return;
        fetchProgress();
    }, [businessId]);

    const fetchDocuments = async () => {
        try {
            if (!businessId) return;

            setLoadingDocs(true);

            const res =
                await merchantBusinessSetupService.getBusinessDocuments(
                    businessId
                );

            console.log("📄 Documents fetched:", res);

            setDocuments(res?.documents || res || []);

        } catch (err) {
            console.error("Failed to fetch documents", err);
        } finally {
            setLoadingDocs(false);
        }
    };
    useEffect(() => {
        fetchDocuments();
    }, [businessId]);

    // ==========================================
    // 🗑 Delete Document
    // ==========================================
    const handleDelete = async (documentId) => {
        try {
            if (!window.confirm("Are you sure you want to delete this document?"))
                return;

            await merchantBusinessSetupService.deleteDocument(
                businessId,
                documentId
            );

            await fetchDocuments(); // refresh documents
            alert("Document deleted successfully");

        } catch (err) {
            console.error("Delete failed", err);
            alert("Failed to delete document");
        }
    };

    return (
        <div className="flex justify-center w-full">
            <div className="w-full max-w-8xl px-8">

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
                            mb-10
                            "
                >
                    <div
                        className="
                            bg-white/95
                            backdrop-blur-xl
                            rounded-3xl
                            p-8
                            "
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                {/* Title */}
                                <h1 className="text-5xl font-bold text-[#1e1b4b] mb-2">
                                    Document Verification
                                </h1>

                                <p className="text-xl text-gray-600">
                                    Upload your business documents to complete merchant verification.
                                </p>
                            </div>
                            <div>
                                <p className="text-md font-medium text-pink-600">
                                    Step 3 of 4
                                </p>
                                <p className="text-sm font-semibold text-gray-600 ">
                                    {progress}% Complete
                                </p>
                            </div>
                        </div>
                        <div className="w-full bg-purple-100 rounded-full h-3">
                            <div
                                className="
                                bg-gradient-to-r
                                from-pink-500
                                via-purple-700
                                to-blue-600
                                h-3
                                rounded-full
                                transition-all
                                "
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>



                {/* Upload Cards */}
                {/* Upload Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12 pt-8">
                    {uploadDocuments.map((doc) => {
                        const uploadedDoc = documents.find(
                            (d) =>
                                d.doc_type === doc.key &&
                                ["uploaded", "approved", "processing", "pending"].includes(d.status)
                        );

                        const isUploaded = !!uploadedDoc;

                        return (
                            <div
                                key={doc.key}
                                className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 p-[1px] rounded-3xl shadow-xl"
                            >
                                <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 text-center h-full">
                                    {/* Icon */}
                                    <div className="flex justify-center mb-4">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 flex items-center justify-center shadow-lg">
                                            {doc.icon}
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-[#1e1b4b] mb-2">
                                        {doc.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 mb-6">
                                        Drag & drop or click to browse
                                        <br />
                                        PDF, JPG, PNG (Max 5MB)
                                    </p>

                                    {/* Hidden File Input */}
                                    <input
                                        type="file"
                                        hidden
                                        id={doc.key}
                                        disabled={isUploaded}
                                        onChange={(e) =>
                                            setFiles((prev) => ({
                                                ...prev,
                                                [doc.key]: e.target.files[0],
                                            }))
                                        }
                                    />

                                    {/* Buttons */}
                                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                                        {/* Select File */}
                                        <label
                                            htmlFor={!isUploaded ? doc.key : undefined}
                                            className={`px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all duration-300 ${isUploaded
                                                ? "bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none"
                                                : "bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white hover:scale-105 cursor-pointer"
                                                }`}
                                        >
                                            {isUploaded ? "Already Uploaded" : "Select File"}
                                        </label>

                                        {/* Upload Button */}
                                        {files[doc.key] && !isUploaded && (
                                            <button
                                                onClick={() => handleUpload(doc.key)}
                                                disabled={loadingDoc === doc.key}
                                                className="px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all duration-300 bg-gradient-to-r from-pink-500 via-purple-700 to-blue-600 text-white hover:scale-105"
                                            >
                                                {loadingDoc === doc.key ? "Uploading..." : "Upload"}
                                            </button>
                                        )}

                                        {/* Status */}
                                        {isUploaded && (
                                            <div className="w-full mt-3">
                                                <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                                                    ✓ Uploaded
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div
                    className="
                            bg-gradient-to-br
                            from-pink-500
                            via-purple-700
                            to-blue-600
                            p-[1px]
                            rounded-3xl
                            shadow-xl
                            "
                >
                    <div
                        className="
                            bg-white/95
                            backdrop-blur-xl
                            rounded-3xl
                            p-8
                            text-center
                            h-full
                            "
                    >
                        {/* Uploaded Documents */}
                        <h2 className="text-3xl font-bold text-[#1e1b4b] mb-6">
                            Uploaded Documents
                        </h2>

                        <div className="space-y-4 mb-12">

                            {/* Uploaded file */}
                            {loadingDocs && (
                                <p className="text-gray-500">Loading documents...</p>
                            )}

                            {!loadingDocs && documents.length === 0 && (
                                <div
                                    className="
                                    bg-gradient-to-r
                                    from-pink-50
                                    via-purple-50
                                    to-blue-50
                                    border
                                    border-purple-100
                                    rounded-3xl
                                    p-10
                                    text-center
                                    text-gray-500
                                    "
                                >
                                    No documents uploaded yet.
                                </div>
                            )}

                            {documents.map((doc) => (
                                <div
                                    key={doc.id}
                                    className={`flex items-center justify-between border border-gray-200 rounded-xl p-4  ${doc.status === "processing" ? "opacity-80" : ""
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${doc.status === "approved"
                                                ? "bg-green-100"
                                                : doc.status === "processing"
                                                    ? "bg-pink-100"
                                                    : "bg-gray-100"
                                                }`}
                                        >
                                            <FileText
                                                className={`w-5 h-5 ${doc.status === "approved"
                                                    ? "text-green-600"
                                                    : doc.status === "processing"
                                                        ? "text-pink-600"
                                                        : "bg-gradient-to-br from-yellow-400 to-orange-500"
                                                    }`}
                                            />
                                        </div>

                                        <div>
                                            <p className="font-medium text-[#093A66]">
                                                {doc.doc_type}
                                            </p>
                                            <p
                                                className={`text-sm ${doc.status === "pending"
                                                    ? "text-yellow-600"
                                                    : doc.status === "approved"
                                                        ? "text-green-600"
                                                        : "text-purple-600 font-semibold"
                                                    }`}
                                            >
                                                Status: {doc.status}
                                            </p>

                                        </div>
                                    </div>

                                    <div
                                        className="
                                            w-10
                                            h-10
                                            rounded-xl
                                            bg-purple-50
                                            flex
                                            items-center
                                            justify-center
                                            hover:bg-purple-100
                                            transition
                                            "
                                    >
                                        {doc.file_url && (
                                            <Eye
                                                className="w-5 h-5 text-gray-500 cursor-pointer hover:text-pink-600"
                                                onClick={() => window.open(doc.file_url, "_blank")}
                                            />
                                        )}

                                        <div
                                            className="
                                            w-10
                                            h-10
                                            rounded-xl
                                            bg-red-50
                                            flex
                                            items-center
                                            justify-center
                                            hover:bg-red-100
                                            transition
                                            "
                                        >
                                            <Trash2
                                                className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-600"
                                                onClick={() => handleDelete(doc.id)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>
                </div>
                {/* Actions */}
                <div className="flex justify-between pt-12 ">
                    <button
                        onClick={onBack}
                        className="
                                px-8
                                py-3
                                rounded-2xl
                                bg-white
                                border
                                border-purple-100
                                text-[#1e1b4b]
                                font-semibold
                                shadow-lg
                                hover:bg-purple-50
                                transition
                                "
                    >
                        Back
                    </button>

                    <button
                        onClick={onContinue}
                        className="
                                px-8
                                py-3
                                rounded-2xl
                                font-semibold
                                text-white
                                bg-gradient-to-r
                                from-pink-500
                                via-purple-700
                                to-blue-600
                                shadow-xl
                                hover:scale-105
                                transition-all
                                duration-300
                                "
                    >
                        Continue
                    </button>




                </div>

            </div>
        </div >
    );
};

export default DocumentVerification;
