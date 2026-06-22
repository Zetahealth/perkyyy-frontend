import React, { useState, useEffect } from "react";
import {
  MerchantRevenueModel,
  buildMerchantRevenuePayload,
} from "../models/revenueModels";

export default function MerchantFormModal({
  open,
  mode,
  initialData,
  onSubmit,
  onClose,
}) {
  const [form, setForm] = useState(MerchantRevenueModel);

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setForm({
        merchant_name: initialData.merchant_name || initialData.name,
        revenue: initialData.revenue,
        transactions: initialData.transactions || initialData.txns,
        avg_ticket: initialData.avg_ticket,
      });
    }
  }, [mode, initialData]);

  if (!open) return null;

  function handleSubmit() {
    onSubmit(buildMerchantRevenuePayload(form));
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-lg shadow-lg p-6 w-[480px] z-10">
        <h3 className="text-lg font-semibold mb-4">
          {mode === "create" ? "Add Merchant Revenue" : "Edit Merchant Revenue"}
        </h3>

        <div className="space-y-3">
          <input
            placeholder="Merchant Name"
            className="w-full border px-3 py-2 rounded"
            value={form.merchant_name}
            onChange={(e) =>
              setForm({ ...form, merchant_name: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Revenue"
            className="w-full border px-3 py-2 rounded"
            value={form.revenue}
            onChange={(e) => setForm({ ...form, revenue: e.target.value })}
          />

          <input
            type="number"
            placeholder="Transactions"
            className="w-full border px-3 py-2 rounded"
            value={form.transactions}
            onChange={(e) =>
              setForm({ ...form, transactions: e.target.value })
            }
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="border px-4 py-1.5 rounded">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white px-4 py-1.5 rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
