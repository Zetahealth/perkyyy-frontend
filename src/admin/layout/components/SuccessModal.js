import React from "react";
import { FiCheckCircle } from "react-icons/fi";

export default function SuccessModal({ open, data, onClose }) {
   if (!open || !data || !data.user) return null;


    const user = data.user;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />

            <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-6 animate-fadeIn">

                <div className="flex flex-col items-center text-center">
                    <FiCheckCircle className="text-green-500" size={52} />
                    <h2 className="text-xl font-semibold mt-3">User Created Successfully</h2>
                    <p className="text-gray-600 mt-1">{data.message}</p>
                </div>

                <div className="mt-5 bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
                    <p><strong>ID:</strong> {user.id}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                    <p><strong>Status:</strong> {user.status}</p>
                    <p><strong>Created At:</strong> {new Date(user.created_at).toLocaleString()}</p>
                    <p><strong>Full Name:</strong> {user.full_name || "N/A"}</p>
                    <p><strong>Phone Number:</strong> {user.phone_number || "N/A"}</p>
                    <p><strong>Business ID:</strong> {user.business_id || "N/A"}</p>
                    <p><strong>Active:</strong> {user.active !== null ? user.active : "N/A"}</p>
                    <p><strong>Total Points:</strong> {user.total_points || "N/A"}</p>
                </div>

                <button
                    onClick={onClose}
                    className="w-full mt-5 py-2 bg-[#EC3186] text-white rounded-lg hover:opacity-90"
                >
                    Close
                </button>
            </div>

            {/* Fade In Animation */}
            <style>{`
              .animate-fadeIn {
                animation: fadeIn 0.3s ease-in-out;
              }
              @keyframes fadeIn {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
              }
            `}</style>
        </div>
    );
}
