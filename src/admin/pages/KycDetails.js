import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Clock,
  FileText,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import adminKycService from "../../services/adminKycService";


const formatDate = (d) =>
  new Date(d).toLocaleString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const KycDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [kyc, setKyc] = useState(null);
  const [detailRiskLevel, setDetailRiskLevel] = useState("");
  const [detailNotes, setDetailNotes] = useState("");
  const [docPreview, setDocPreview] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState(null);


  useEffect(() => {
    const loadKyc = async () => {
      try {
        const data = await adminKycService.getKycReview(id);

        setKyc({
          id: data.business_id,

          // ================= MERCHANT =================
          businessName: data.merchant_information?.name || "-",
          legalEntityName: data.merchant_information?.legal_entity || "-",
          registrationNumber: data.merchant_information?.registration_no || "-",
          taxId: data.merchant_information?.gstin || "-",
          businessType: data.merchant_information?.industry_option || "-",

          ownerName: data.merchant_information?.owner_name || "-",
          email: data.merchant_information?.email || "-",
          phone: data.merchant_information?.phone || "-",
          address: data.merchant_information?.address || "-",
          country: data.merchant_information?.country || "-",
          currency: data.merchant_information?.currency || "-",
          website: data.merchant_information?.website || "-",
          gstin: data.merchant_information?.gstin || "-",

          branches: data.merchant_information?.branches ?? "-",
          yearsInBusiness: data.merchant_information?.years_in_business ?? "-",

          createdAt: data.merchant_information?.created_at,
          updatedAt: data.merchant_information?.updated_at,

          pointsPerReferral: data.merchant_information?.points_per_referral ?? 0,
          totalPoints: data.merchant_information?.total_points ?? 0,

          // ================= FINANCIALS =================
          estimatedMonthlyRevenue: data.business_financials?.expected_revenue || "-",
          avgTransactionValue: data.business_financials?.average_txn_value || "-",
          expectedMonthlyVolume: data.business_financials?.expected_monthly_volume || "-",

          // ================= METADATA =================
          status: data.verification_metadata?.status || "pending",
          reviewer: data.verification_metadata?.reviewer || "-",
          verificationMode: data.merchant_information?.verification_mode || "Manual",
          lastActionAt: data.verification_metadata?.last_action_at,
          lastActionIp: data.verification_metadata?.last_action_ip || "-",
          device: data.verification_metadata?.device || "-",

          // ================= DOCUMENTS =================
          documents: data.documents_submitted || [],

          // ================= TIMELINE =================
          history: data.verification_timeline || [],

          // ================= RISK =================
          riskIndicators: data.risk_indicators || [],
          riskLevel: data.risk_indicators?.length ? "high" : "low",

          // ================= OCR =================
          ocr: data.ocr_extracted_information || {},

          // ================= FACE MATCH =================
          faceMatch: data.face_match_verification || {},
        });

      } catch (error) {
        console.error("❌ Failed to load KYC details", error);
      }
    };

    loadKyc();
  }, [id]);


  if (!kyc) return <div className="p-6">Loading...</div>;


  // const openPdfPreview = async () => {
  //   const pdf = new jsPDF("p", "mm", "a4");

  //   const page = document.getElementById("kyc-report-container");
  //   if (!page) return alert("Error: Report container not found!");

  //   const canvas = await html2canvas(page, {
  //     scale: 2,
  //     useCORS: true,
  //   });

  //   const imgData = canvas.toDataURL("image/png");
  //   const pdfWidth = pdf.internal.pageSize.getWidth();
  //   const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  //   // Add main content
  //   pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

  //   // ===== WATERMARK =====
  //   pdf.setTextColor(180, 180, 180);
  //   pdf.setFont("helvetica", "bold");
  //   pdf.setFontSize(52);

  //   pdf.setGState(pdf.GState({ opacity: 0.15 }));

  //   pdf.text(
  //     "PERKYYY VERIFIED",
  //     pdfWidth / 2,
  //     pdfHeight / 2,
  //     { align: "center", angle: -45 }
  //   );

  //   // Reset opacity
  //   pdf.setGState(pdf.GState({ opacity: 1 }));

  //   // ===== DIGITAL SIGNATURE =====
  //   const signatureY = pdfHeight - 40;
  //   pdf.setFontSize(12);
  //   pdf.setTextColor(40, 40, 40);

  //   pdf.text("Digitally Signed By:", 10, signatureY);

  //   try {
  //     pdf.addImage("/signature.png", "PNG", 10, signatureY + 3, 40, 15);
  //   } catch (error) {
  //     pdf.text("[Signature Missing]", 10, signatureY + 10);
  //   }

  //   pdf.text(`Reviewer: ${kyc.reviewer}`, 60, signatureY + 10);
  //   pdf.text(`Date: ${new Date().toLocaleString()}`, 60, signatureY + 18);

  //   // Convert to preview
  //   const pdfBlob = pdf.output("blob");
  //   const url = URL.createObjectURL(pdfBlob);

  //   setPdfPreviewUrl(url);
  //   setShowPreviewModal(true);
  // };

const openPdfPreview = async () => {
  try {
    const element = document.getElementById("kyc-report-container");

    if (!element) {
      alert("Report container not found");
      return;
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      scrollY: -window.scrollY, // ✅ capture full page
      windowHeight: document.body.scrollHeight, // ✅ full height
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Additional pages
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    const blob = pdf.output("blob");
    const url = URL.createObjectURL(blob);

    setPdfPreviewUrl(url);
    setShowPreviewModal(true);

  } catch (err) {
    console.error("❌ PDF generation failed", err);
    alert("PDF generation failed");
  }
};

  const confirmDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = pdfPreviewUrl;
    link.download = `KYC_Report_${kyc.businessName}.pdf`;
    link.click();
  };


  const confirmSendPDF = async () => {
    if (!pdfPreviewUrl) return;

    const pdfBlob = await fetch(pdfPreviewUrl).then(res => res.blob());

    const file = new File([pdfBlob], `KYC_Report_${kyc.businessName}.pdf`, {
      type: "application/pdf",
    });

    const formData = new FormData();
    formData.append("file", file);
    formData.append("merchant_email", kyc.email);

    try {
      await fetch("https://yourbackend.com/api/send-kyc-report", {
        method: "POST",
        body: formData,
      });

      alert("PDF sent successfully!");
    } catch (error) {
      alert("PDF sending failed.");
      console.error(error);
    }
  };


  return (
    <div className="p-6">
      <div id="kyc-report-container">

        {/* Back + Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/admin/kyc")}
            className="p-2 rounded-full border hover:bg-gray-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <h2 className="text-2xl font-semibold">
              KYC Review — {kyc.businessName}
            </h2>
            <p className="text-sm text-gray-500">
              Merchant #{kyc.id} &nbsp;|&nbsp; {kyc.legalEntityName}
            </p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT COLUMN */}
          <div className="bg-white border rounded-xl shadow p-5 space-y-6 h-fit">

            {/* Status */}
            <div className="flex justify-between">
              <span className={`px-3 py-1.5 text-xs rounded-full font-semibold ${kyc.status}`}>
                Status: {kyc.status}
              </span>
              <span className={`px-3 py-1.5 text-xs rounded-full font-semibold ${kyc.riskLevel}`}>
                Risk: {kyc.riskLevel}
              </span>
            </div>

            {/* Merchant Info */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Merchant Information</h3>
              <div className="space-y-1 text-sm text-gray-700">
                <p><strong>Business Name:</strong> {kyc.businessName}</p>
                <p><strong>Legal Entity:</strong> {kyc.legalEntityName}</p>
                <p><strong>Type:</strong> {kyc.businessType}</p>
                <p><strong>Registration No:</strong> {kyc.registrationNumber}</p>
                <p><strong>GST ID:</strong> {kyc.taxId}</p>
                <p><strong>Website:</strong> <a className="text-indigo-600" href={kyc.website}>{kyc.website}</a></p>
                <p><strong>Branches:</strong> {kyc.branches}</p>
                <p><strong>Years in Business:</strong> {kyc.yearsInBusiness} years</p>
              </div>

            </div>
            <div>
              <h3 className="text-sm font-semibold mb-3">Contact Information</h3>
              <div className="space-y-1 text-sm text-gray-700">
                <p><strong>Owner:</strong> {kyc.ownerName}</p>
                <p><strong>Email:</strong> {kyc.email}</p>
                <p><strong>Phone:</strong> {kyc.phone}</p>
                <p><strong>Address:</strong> {kyc.address}</p>
                <p><strong>Country:</strong> {kyc.country}</p>
                <p><strong>Timezone:</strong> {kyc.timeZone}</p>
              </div>
            </div>

            {/* Financial Info */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Business Financials</h3>
              <div className="space-y-1 text-sm text-gray-700">
                <p><strong>Est. Monthly Revenue:</strong> {kyc.estimatedMonthlyRevenue}</p>
                <p><strong>Average Txn Value:</strong> {kyc.avgTransactionValue}</p>
                <p><strong>Expected Monthly Volume:</strong> {kyc.expectedMonthlyVolume}</p>
              </div>
            </div>


            {/* Reviewer Info */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Verification Metadata</h3>
              <div className="text-sm space-y-1 text-gray-700">
                <p><strong>Verification Mode:</strong> {kyc.verificationMode}</p>
                <p><strong>Reviewer:</strong> {kyc.reviewer}</p>
                <p><strong>Last Action:</strong> {kyc.lastAction}</p>
                <p><strong>Last Action At:</strong> {formatDate(kyc.lastActionAt)}</p>
                <p><strong>IP:</strong> {kyc.lastActionIp}</p>
                <p><strong>Device:</strong> {kyc.device}</p>
              </div>
            </div>

            {/* Risk & Notes */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Internal Notes</h3>
              <select
                className="w-full border rounded px-2 py-1 text-sm mb-2"
                value={detailRiskLevel || kyc.riskLevel}
                onChange={(e) => setDetailRiskLevel(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <textarea
                className="w-full border rounded p-2 text-sm"
                placeholder="Internal notes..."
                rows={3}
                value={detailNotes}
                onChange={(e) => setDetailNotes(e.target.value)}
              />
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <button
                onClick={async () => {
                  await adminKycService.approveKyc(id, {
                    reviewer: "admin@system.com",
                    note: detailNotes || "Approved",
                  });
                  alert("KYC Approved");
                }}
                className="w-full py-2 bg-emerald-600 text-white rounded-lg"
              >
                Approve
              </button>

              <button
                onClick={async () => {
                  await adminKycService.requestMoreInfo(id, {
                    reviewer: "admin@system.com",
                    note: detailNotes || "More info required",
                  });
                  alert("Requested more info");
                }}
                className="w-full py-2 bg-amber-500 text-white rounded-lg"
              >
                Request More Info
              </button>

              <button
                onClick={async () => {
                  await adminKycService.rejectKyc(id, {
                    reviewer: "admin@system.com",
                    note: detailNotes || "Rejected",
                  });
                  alert("KYC Rejected");
                }}
                className="w-full py-2 bg-red-600 text-white rounded-lg"
              >
                Reject
              </button>

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-6">

            {/* DOCUMENTS */}
            <div className="bg-white border rounded-xl shadow p-5">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" /> Documents Submitted

              </h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {kyc.documents.length === 0 ? (
                  <p className="text-sm text-gray-500">No documents uploaded</p>
                ) : (
                  kyc.documents.map((doc, idx) => (
                    <div key={idx} className="bg-gray-50 border rounded-xl p-4 shadow-sm">
                      <p className="font-medium">{doc.doc_type}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Uploaded: {formatDate(doc.uploaded_at)}
                      </p>
                      {/* <p className="text-xs text-gray-500">Size: {doc.size}</p> */}

                      {doc.reviewedBy && (
                        <p className="text-xs text-gray-500">
                          Reviewed by: {doc.reviewedBy}
                          <br />
                          On: {formatDate(doc.reviewedAt)}
                        </p>
                      )}

                      {doc.validUntil && (
                        <p className="text-xs text-gray-500">
                          Valid Until: {formatDate(doc.validUntil)}
                        </p>
                      )}

                      <span className="mt-3 inline-block px-2 py-0.5 text-xs rounded bg-emerald-100 text-emerald-700">
                        {doc.status}
                      </span>

                      <button
                        onClick={() => setDocPreview(doc)}
                        className="mt-3 w-full text-xs py-1 border rounded hover:bg-white"
                      >
                        View Document
                      </button>
                    </div>
                  ))
                )}


              </div>
            </div>

            {/* TIMELINE */}
            <div className="bg-white border rounded-xl shadow p-5">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" /> Verification Timeline
              </h3>

              <div className="space-y-4 text-sm">
                {kyc.history.map((ev, idx) => (
                  <div key={idx} className="bg-gray-50 border rounded-lg p-4">
                    <p><strong>Action:</strong> {ev.action.toUpperCase()}</p>
                    <p><strong>By:</strong> {ev.by}</p>
                    <p><strong>Timestamp:</strong> {formatDate(ev.ts)}</p>
                    <p><strong>IP:</strong> {ev.ip}</p>
                    <p><strong>Device:</strong> {ev.device}</p>
                    {ev.note && <p><strong>Note:</strong> {ev.note}</p>}
                  </div>
                ))}
              </div>
            </div>
            {/* RISK TAGS */}
            <div className="bg-white border rounded-xl shadow p-5">
              <h3 className="font-semibold text-lg mb-3">Risk Indicators</h3>
              {kyc.riskIndicators.length === 0 ? (
                <p className="text-sm text-gray-500">No risk indicators</p>
              ) : (
                kyc.riskIndicators.map((risk, i) => (
                  <span key={i} className="px-3 py-2 text-xs rounded-full bg-red-100 text-red-700">
                    {risk}
                  </span>
                ))
              )}

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-2 text-xs rounded-full bg-red-100 text-red-700">
                  High-Risk Location
                </span>
                <span className="px-3 py-2 text-xs rounded-full bg-amber-100 text-amber-700">
                  Suspicious Monthly Volume
                </span>
                <span className="px-3 py-2 text-xs rounded-full bg-blue-100 text-blue-700">
                  Unverified Document History
                </span>
              </div>
            </div>

            {/* OCR EXTRACTED INFORMATION */}
            <div className="bg-white border rounded-xl shadow p-5">
              <h3 className="font-semibold text-lg mb-4">OCR Extracted Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3 border rounded bg-gray-50">
                  <p><strong>Name (OCR):</strong> </p>
                  <p className="text-gray-700">{kyc.ocr?.name || "-"}</p>
                </div>

                <div className="p-3 border rounded bg-gray-50">
                  <p><strong>Address:</strong> </p>
                  <p className="text-gray-700">{kyc.ocr?.address || "-"}</p>

                </div>

                <div className="p-3 border rounded bg-gray-50">
                  <p><strong>ID Number (OCR):</strong> </p>

                  <p className="text-gray-700"> {kyc.ocr?.id_number || "-"}</p>
                </div>

                <div className="p-3 border rounded bg-gray-50">
                  <p><strong>Expiration Date (OCR):</strong> </p>
                  <p className="text-gray-700">{kyc.ocr?.expires_at ? formatDate(kyc.ocr.expires_at) : "-"}</p>

                </div>
              </div>
            </div>

            {/* FACE MATCH UI */}
            <div className="bg-white border rounded-xl shadow p-5">
              <h3 className="font-semibold text-lg mb-4">Face Match Verification</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Selfie */}
                <div className="border rounded-lg p-3 bg-gray-50">
                  <p className="text-sm font-medium mb-2">Selfie Image</p>
                  <div className="h-40 bg-white rounded flex items-center justify-center text-gray-400">
                    (Selfie Preview)
                  </div>
                </div>

                {/* ID Photo */}
                <div className="border rounded-lg p-3 bg-gray-50">
                  <p className="text-sm font-medium mb-2">ID Photo</p>
                  <div className="h-40 bg-white rounded flex items-center justify-center text-gray-400">
                    (ID Photo Preview)
                  </div>
                </div>
              </div>

              {/* Match Score */}
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-700">
                  Face Match Score: {kyc.faceMatch?.similarity_score ?? "N/A"}%
                </p>

                <p className="text-xs text-green-600">
                  High similarity detected between ID and selfie.
                </p>
              </div>
            </div>




          </div>
        </div>
        {/* ⭐ DOCUMENT PREVIEW MODAL ⭐ */}
        {docPreview && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full p-5">

              {/* Close Button */}
              <button
                className="absolute top-3 right-3 p-2 rounded hover:bg-gray-100"
                onClick={() => setDocPreview(null)}
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-semibold mb-2">{docPreview.doc_type} Preview</h3>

              {/* Document Area */}
              {docPreview.file_url ? (
                <iframe
                  src={docPreview.file_url}
                  title="Document"
                  className="w-full h-96 border rounded-lg"
                ></iframe>
              ) : (
                <div className="h-96 border rounded-lg bg-gray-50 flex items-center justify-center text-gray-500">
                  No preview available — file not uploaded.
                </div>
              )}

              <p className="text-xs text-gray-500 mt-2">
                Uploaded: {formatDate(docPreview.uploaded_at)}
              </p>
            </div>
          </div>
        )}
        {/* DOWNLOAD KYC PDF */}
        <div className="bg-white border rounded-xl shadow p-5 mt-4">
          <h3 className="font-semibold text-lg mb-3">Generate KYC Report</h3>

          {/* <div className="mt-6 flex gap-3">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Download KYC PDF
            </button>

            <button
              onClick={handleSendPDF}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
            >
              Send PDF to Merchant
            </button>


          </div> */}
          <div className="mt-6 flex gap-3">
            <button
              onClick={openPdfPreview}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Preview PDF
            </button>
          </div>


          <p className="text-xs text-gray-500 mt-2">
            A printable PDF report will be generated automatically.
          </p>
        </div>
        {showPreviewModal && pdfPreviewUrl && (
          <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-6">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">

              {/* HEADER */}
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="text-lg font-semibold">PDF Preview</h3>
                <button
                  onClick={() => setPdfPreviewUrl(null)}
                  className="p-2 rounded hover:bg-gray-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* PDF Viewer */}
              <iframe
                src={pdfPreviewUrl}
                className="flex-1 w-full border-none"
              ></iframe>

              {/* ACTIONS */}
              <div className="p-4 border-t flex justify-between">
                <button
                  onClick={confirmDownloadPDF}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Download PDF
                </button>

                {/* <button
                  onClick={confirmSendPDF}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
                >
                  Send to Merchant
                </button> */}

                <button
                  onClick={() => setPdfPreviewUrl(null)}
                  className="px-4 py-2 bg-gray-300 rounded-lg"
                >
                  Close Preview
                </button>
              </div>

            </div>
          </div>
        )}


      </div>
    </div>
  );
};

export default KycDetails;
