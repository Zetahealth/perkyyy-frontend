import React from "react";

export default function ConfirmDeleteModal({ open, data, onConfirm, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-lg shadow-lg p-6 w-[420px] z-10">
        <h3 className="text-lg font-semibold">{data.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{data.message}</p>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-md border"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(data.id)}
            className="px-4 py-1.5 rounded-md bg-red-600 text-white"
          >
            {data.confirmText || "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
