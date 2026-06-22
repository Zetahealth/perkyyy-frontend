// src/services/payoutService.js
import api from "../utils/api";

/**
 * 💸 PAYOUT API SERVICE
 * Follows EXACT same conventions as adminService
 */

const payoutService = {

    /* =============================
       PAYOUT SETTINGS
       ============================= */

    /**
     * ⚙️ Get all payout settings
     */
    getPayoutSettings: async () => {
        try {
            console.log("📡 [payoutService] Fetching payout settings...");
            const res = await api.get("/api/v1/payout_settings");

            if (Array.isArray(res)) return res;
            if (Array.isArray(res?.data)) return res.data;

            console.warn("⚠️ Unexpected payout settings format:", res);
            return [];
        } catch (err) {
            console.error("❌ getPayoutSettings Error →", err);
            throw new Error("Failed to fetch payout settings");
        }
    },

    /**
     * ➕ Create payout settings
     */
    createPayoutSettings: async (payload) => {
        try {
            const res = await api.post("/api/v1/payout_settings", payload);
            return res;
        } catch (err) {
            console.error("❌ createPayoutSettings Error →", err);
            throw new Error("Failed to create payout settings");
        }
    },

    /**
     * ✏️ Update payout settings
     */
    updatePayoutSettings: async (id, payload) => {
        try {
            const res = await api.patch(`/api/v1/payout_settings/${id}`, payload);
            return res;
        } catch (err) {
            console.error("❌ updatePayoutSettings Error →", err);
            throw new Error("Failed to update payout settings");
        }
    },

    /**
     * 🗑 Delete payout settings
     */
    deletePayoutSettings: async (id) => {
        try {
            const res = await api.delete(`/api/v1/payout_settings/${id}`);
            return res;
        } catch (err) {
            console.error("❌ deletePayoutSettings Error →", err);
            throw new Error("Failed to delete payout settings");
        }
    },

    /* =============================
       PAYOUTS
       ============================= */

    /**
     * 📊 Get payout dashboard stats
     */
    getPayoutDashboard: async () => {
        try {
            console.log("📡 [payoutService] Fetching payout dashboard...");
            const res = await api.get("/api/v1/payouts/dashboard");
            return res;
        } catch (err) {
            console.error("❌ getPayoutDashboard Error →", err);
            throw new Error("Failed to fetch payout dashboard");
        }
    },

    /**
     * 📄 Get all payouts
     */
    getAllPayouts: async () => {
        try {
            console.log("📡 [payoutService] Fetching all payouts...");
            const res = await api.get("/api/v1/payouts");

            if (Array.isArray(res)) return res;
            if (Array.isArray(res?.data)) return res.data;

            console.warn("⚠️ Unexpected payouts response:", res);
            return [];
        } catch (err) {
            console.error("❌ getAllPayouts Error →", err);
            throw new Error("Failed to load payouts");
        }
    },

    /**
     * 🔍 Get payout by ID
     */
    getPayoutById: async (id) => {
        try {
            const res = await api.get(`/api/v1/payouts/${id}`);
            return res?.data || res;
        } catch (err) {
            console.error("❌ getPayoutById Error →", err);
            throw new Error("Failed to fetch payout details");
        }
    },

    /**
     * ➕ Create payout (Manual)
     */
    createPayout: async (payload) => {
        try {
            const res = await api.post("/api/v1/payouts", payload);
            return res;
        } catch (err) {
            console.error("❌ createPayout Error →", err);
            throw new Error("Failed to create payout");
        }
    },

    /**
     * ✅ Approve payout
     */
    approvePayout: async (id) => {
        try {
            const res = await api.post(`/api/v1/payouts/${id}/approve`);
            return res;
        } catch (err) {
            console.error("❌ approvePayout Error →", err);
            throw new Error("Failed to approve payout");
        }
    },

    /**
     * ❌ Reject payout
     */
    rejectPayout: async (id) => {
        try {
            const res = await api.post(`/api/v1/payouts/${id}/reject`);
            return res;
        } catch (err) {
            console.error("❌ rejectPayout Error →", err);
            throw new Error("Failed to reject payout");
        }
    },

    /**
     * ▶️ Run pending payouts
     */
    runPendingPayouts: async () => {
        try {
            const res = await api.post("/api/v1/payouts/run_pending");
            return res;
        } catch (err) {
            console.error("❌ runPendingPayouts Error →", err);
            throw new Error("Failed to run pending payouts");
        }
    },

    /**
     * 🔁 Rerun failed payouts
     */
    rerunFailedPayouts: async () => {
        try {
            const res = await api.post("/api/v1/payouts/rerun_failed");
            return res;
        } catch (err) {
            console.error("❌ rerunFailedPayouts Error →", err);
            throw new Error("Failed to rerun failed payouts");
        }
    },

    /**
     * 📥 Download settlement file
     */
    downloadSettlementFile: async () => {
        try {
            const res = await api.get("/api/v1/payouts/settlement/download", {
                responseType: "blob",
            });
            return res;
        } catch (err) {
            console.error("❌ downloadSettlementFile Error →", err);
            throw new Error("Failed to download settlement file");
        }
    },
    /**
   * 🔍 Get payout setting by ID
   */
    getPayoutSettingById: async (id) => {
        try {
            const res = await api.get(`/api/v1/payout_settings/${id}`);
            return res?.data || res;
        } catch (err) {
            console.error("❌ getPayoutSettingById Error →", err);
            throw new Error("Failed to fetch payout setting");
        }
    },

};


export default payoutService;
