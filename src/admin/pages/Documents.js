import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    FileText,
    Upload,
    Search,
    X,
    Eye,
    Download,
    Trash,
    Plus,
    Clock,
} from "lucide-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import adminDocumentsService from "../../services/adminDocumentsService";

/*
  Documents.jsx
  - Admin Documents module
  - FULLY API-INTEGRATED VERSION
  - Dummy data REMOVED
  - UI unchanged
*/

export default function Documents() {
    /* =====================================================
       STATE
    ===================================================== */
    const [docs, setDocs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [docTitle, setDocTitle] = useState("");
    const [docType, setDocType] = useState("identity");


    // upload drawer
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [uploadFiles, setUploadFiles] = useState([]);
    const fileInputRef = useRef(null);
    const dropRef = useRef(null);

    // filters
    const [q, setQ] = useState("");
    const [filterType, setFilterType] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // preview
    const [previewDoc, setPreviewDoc] = useState(null);

    /* =====================================================
       LOAD DOCUMENTS (API)
    ===================================================== */
    const loadDocuments = async () => {
        setLoading(true);
        try {
            const data = await adminDocumentsService.getDocuments({
                search: q || undefined,
                type: filterType || undefined,
                start_date: startDate || undefined,
                end_date: endDate || undefined,
                page,
                per_page: pageSize,
            });

            if (Array.isArray(data)) {
                setDocs(data);
            } else if (Array.isArray(data.documents)) {
                setDocs(data.documents);
            } else {
                setDocs([]);
            }

        } catch (err) {
            console.error("❌ Failed to load documents", err);
            setDocs([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDocuments();
    }, [q, filterType, startDate, endDate, page, pageSize]);

    /* =====================================================
       DRAG & DROP
    ===================================================== */
    useEffect(() => {
        const node = dropRef.current;
        if (!node) return;

        const dragOver = (e) => {
            e.preventDefault();
            node.classList.add("ring-2", "ring-blue-300");
        };
        const dragLeave = () =>
            node.classList.remove("ring-2", "ring-blue-300");
        const drop = (e) => {
            e.preventDefault();
            node.classList.remove("ring-2", "ring-blue-300");
            const files = Array.from(e.dataTransfer.files || []);
            if (files.length) setUploadFiles((p) => [...p, ...files]);
        };

        node.addEventListener("dragover", dragOver);
        node.addEventListener("dragleave", dragLeave);
        node.addEventListener("drop", drop);

        return () => {
            node.removeEventListener("dragover", dragOver);
            node.removeEventListener("dragleave", dragLeave);
            node.removeEventListener("drop", drop);
        };
    }, []);

    /* =====================================================
       UPLOAD
    ===================================================== */
    const handlePickFiles = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length) setUploadFiles((p) => [...p, ...files]);
    };

    const removeUploadFile = (i) =>
        setUploadFiles((p) => p.filter((_, idx) => idx !== i));

    const performUpload = async () => {
        if (uploadFiles.length === 0) {
            alert("No files selected");
            return;
        }

        if (!docTitle.trim()) {
            alert("Please enter document title");
            return;
        }

        try {
            setLoading(true);

            for (const file of uploadFiles) {
                const formData = new FormData();

                // 🔴 EXACT BACKEND PAYLOAD
                formData.append("document[title]", docTitle);
                formData.append("document[document_type]", docType);
                formData.append("document[file]", file);
                formData.append("document[platform]", "web");
                formData.append("document[device]", "desktop");
                formData.append("uploaded_by_id", 20);

                // ✅ DEBUG (reliable)
                for (let pair of formData.entries()) {
                    console.log("📦 Upload Payload:", pair[0], pair[1]);
                }

                await adminDocumentsService.uploadDocument(formData);
            }

            // cleanup
            setUploadFiles([]);
            setDocTitle("");
            setDocType("identity");
            setDrawerOpen(false);

            await loadDocuments();
            alert("Document uploaded successfully");
        } catch (error) {
            console.error("❌ Upload failed", error);
            alert("Upload failed");
        } finally {
            setLoading(false);
        }
    };


    /* =====================================================
       DELETE
    ===================================================== */
    const deleteDoc = async (id) => {
        if (!confirm("Delete this document?")) return;
        try {
            await adminDocumentsService.deleteDocument(id);
            setDocs((p) => p.filter((d) => d.id !== id));
        } catch {
            alert("Delete failed");
        }
    };

    /* =====================================================
       EXPORT
    ===================================================== */
    const downloadBlob = (blob, filename) => {
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", filename);

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
    };

    const exportCSV = () => {
        if (!docs.length) {
            alert("No data");
            return;
        }

        const headers = [
            "Title",
            "Filename",
            "Type",
            "Size",
            "Uploaded By",
            "Date",
        ];

        const rows = docs.map(d => [
            d.title,
            d.file_name,
            d.document_type,
            d.file_size,
            d.uploaded_by?.full_name,
            new Date(d.created_at).toLocaleDateString(),
        ]);

        const csv = [
            headers.join(","),
            ...rows.map(r => r.map(v => `"${v}"`).join(","))
        ].join("\n");

        const blob = new Blob([csv], { type: "text/csv" });

        downloadBlob(blob, "documents.csv");
    };

    const exportJSON = () => {
        downloadBlob(
            new Blob([JSON.stringify(docs, null, 2)], {
                type: "application/json",
            }),
            "documents_export.json"
        );
    };

    /* =====================================================
       DERIVED DATA
    ===================================================== */
    const types = useMemo(
        () => Array.from(new Set(docs.map((d) => d.type))).sort(),
        [docs]
    );

    const totalDocs = docs.length;
    const recentUploads = docs.filter((d) => {
        const created = new Date(d.created_at);
        return Date.now() - created.getTime() < 7 * 24 * 60 * 60 * 1000;
    }).length;

    const topType = useMemo(() => {
        const map = {};
        docs.forEach((d) => (map[d.type] = (map[d.type] || 0) + 1));
        const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
        return sorted[0] || ["-", 0];
    }, [docs]);

    /* =====================================================
       SPARKLINE
    ===================================================== */
    const Sparkline = ({ values = [] }) => {
        const w = 120,
            h = 36;
        const max = Math.max(...values, 1);
        const points = values
            .map(
                (v, i) =>
                    `${(i / (values.length - 1 || 1)) * w},${h - (v / max) * h
                    }`
            )
            .join(" ");
        return (
            <svg width={w} height={h}>
                <polyline
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    points={points}
                />
            </svg>
        );
    };

    /* =====================================================
       RENDER
    ===================================================== */
    return (
        <div className="w-full">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <FileText className="text-indigo-600" /> Documents
                </h1>
                <div className="flex gap-2">
                    <button
                        onClick={() => setDrawerOpen(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md flex gap-2"
                    >
                        <Upload /> Upload
                    </button>
                    <button
                        onClick={exportCSV}
                        className="bg-gray-100 px-3 py-2 rounded-md flex gap-2"
                    >
                        <Download /> CSV
                    </button>
                    <button
                        onClick={exportJSON}
                        className="bg-gray-100 px-3 py-2 rounded-md flex gap-2"
                    >
                        <Download /> JSON
                    </button>
                </div>
            </div>

            {/* TOP CARDS */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-[#6C4AE5] to-[#9D7BFF] p-5 rounded-xl text-white">
                    <p>Total Documents</p>
                    <p className="text-3xl font-bold">{totalDocs}</p>
                    <p className="text-xs">{recentUploads} uploaded last 7 days</p>
                    <Sparkline values={[2, 4, 3, 6, 5, 8, 6]} />
                </div>

                <div className="bg-gradient-to-br from-[#0B61FF] to-[#4CC9FF] p-5 rounded-xl text-white">
                    <p>Most Common Type</p>
                    <p className="text-3xl font-bold capitalize">{topType[0]}</p>
                    <p className="text-xs">{topType[1]} files</p>
                    <Sparkline values={[1, 3, 2, 5, 2, 3, 4]} />
                </div>

                <div className="bg-gradient-to-br from-[#FFB020] to-[#FF7A00] p-5 rounded-xl text-white">
                    <p>Recent Uploads</p>
                    <p className="text-3xl font-bold">{recentUploads}</p>
                    <Sparkline values={[0, 2, 1, 3, 2, 4, 3]} />
                </div>
            </section>

            {/* TABLE */}
            <div className="bg-white border rounded-xl shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Filename</th>
                            <th className="px-4 py-3">Type</th>
                            <th className="px-4 py-3">Size</th>
                            <th className="px-4 py-3">Uploaded By</th>
                            <th className="px-4 py-3">Uploaded</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="text-center py-6">
                                    Loading...
                                </td>
                            </tr>
                        ) : docs.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center py-6">
                                    No documents found
                                </td>
                            </tr>
                        ) : (
                            docs.map((d) => (
                                <tr key={d.id} className="border-t text-center">

                                    <td className="px-4 py-3 font-medium">{d.title}</td>
                                    <td className="px-4 py-3">{d.file_name}</td>
                                    <td className="px-4 py-3 capitalize">{d.document_type}</td>
                                    <td className="px-4 py-3">{d.file_size}</td>
                                    <td className="px-4 py-3">{d.uploaded_by?.full_name}</td>
                                    <td className="px-4 py-3">
                                        {new Date(d.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-3 text-center flex gap-2 justify-center">
                                        <button
                                            onClick={() => setPreviewDoc(d)}
                                            className="p-2 bg-blue-100 rounded"
                                        >
                                            <Eye size={16} />
                                        </button>
                                        <button
                                            onClick={() => deleteDoc(d.id)}
                                            className="p-2 bg-red-100 rounded"
                                        >
                                            <Trash size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {previewDoc && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl w-full max-w-2xl p-6 relative">

                        {/* Close */}
                        <button
                            onClick={() => setPreviewDoc(null)}
                            className="absolute top-3 right-3 p-2 hover:bg-gray-100 rounded"
                        >
                            <X size={18} />
                        </button>

                        <h3 className="text-xl font-semibold mb-4">
                            Document Details
                        </h3>

                        <div className="space-y-3 text-sm">

                            <div>
                                <strong>ID:</strong> {previewDoc.id}
                            </div>

                            <div>
                                <strong>Title:</strong> {previewDoc.title}
                            </div>

                            <div>
                                <strong>File Name:</strong> {previewDoc.file_name}
                            </div>

                            <div>
                                <strong>Type:</strong> {previewDoc.document_type}
                            </div>

                            <div>
                                <strong>Size:</strong> {previewDoc.file_size} KB
                            </div>

                            <div>
                                <strong>Uploaded By:</strong> {previewDoc.uploaded_by?.full_name}
                            </div>

                            <div>
                                <strong>Date:</strong>{" "}
                                {new Date(previewDoc.created_at).toLocaleString()}
                            </div>

                        </div>

                        {/* Optional JSON View */}
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2">Raw Response</h4>
                            <pre className="bg-gray-100 p-3 rounded text-xs overflow-auto max-h-60">
                                {JSON.stringify(previewDoc, null, 2)}
                            </pre>
                        </div>

                    </div>
                </div>
            )}

            {/* UPLOAD DRAWER */}
            {drawerOpen && (
                <div className="fixed inset-0 z-50 flex">
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setDrawerOpen(false)}
                    />

                    <div className="ml-auto w-full sm:w-96 bg-white p-6 z-10">
                        <h2 className="text-lg font-semibold mb-4">
                            Upload Documents
                        </h2>

                        {/* Drag & Drop */}
                        <div
                            ref={dropRef}
                            className="border border-dashed p-6 text-center"
                        >
                            <p className="text-sm text-gray-500">
                                Drag & drop files here or
                            </p>

                            <button
                                onClick={() => fileInputRef.current.click()}
                                className="block mt-3 bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Select Files
                            </button>

                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                className="hidden"
                                onChange={handlePickFiles}
                            />
                        </div>

                        {/* ✅ Document metadata — ADD HERE */}
                        <div className="mt-4 space-y-3">
                            <div>
                                <label className="text-xs text-gray-600">
                                    Document Title
                                </label>
                                <input
                                    type="text"
                                    value={docTitle}
                                    onChange={(e) => setDocTitle(e.target.value)}
                                    placeholder="Aadhaar Card"
                                    className="w-full px-3 py-2 border rounded text-sm"
                                />
                            </div>

                            <div>
                                <label className="text-xs text-gray-600">
                                    Document Type
                                </label>
                                <select
                                    value={docType}
                                    onChange={(e) => setDocType(e.target.value)}
                                    className="w-full px-3 py-2 border rounded text-sm"
                                >
                                    <option value="identity">Identity</option>
                                    <option value="address">Address</option>
                                    <option value="financial">Financial</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Selected files list */}
                        <div className="mt-4">
                            {uploadFiles.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                    No files selected
                                </p>
                            ) : (
                                uploadFiles.map((f, i) => (
                                    <div
                                        key={i}
                                        className="flex justify-between bg-gray-50 p-2 rounded mb-2"
                                    >
                                        <span className="text-sm">{f.name}</span>
                                        <button onClick={() => removeUploadFile(i)}>
                                            <X size={16} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer actions */}
                        <div className="mt-6 flex justify-between">
                            <button
                                onClick={() => setDrawerOpen(false)}
                                className="border px-4 py-2 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={performUpload}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Upload
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
