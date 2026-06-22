import api from "../utils/api";

/* ======================================================
   ADMIN BLACKLIST SERVICE
====================================================== */

const adminBlacklistService = {
    // 📊 Get Blacklist Stats
    getStats: async () => {
        try {
            const res = await api.get("/api/v1/admin/blacklist/stats");
            return res.data;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message ||
                "Failed to load blacklist statistics"
            );
        }
    },

    // 📋 Get Blacklist Entries (by type: email / phone / ip etc.)
    getBlacklist: async (type) => {
        try {
            const url = type
                ? `/api/v1/admin/blacklist?type=${type}`
                : "/api/v1/admin/blacklist";

            const res = await api.get(url);
            return res;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message ||
                "Failed to load blacklist entries"
            );
        }
    },


    // ➕ Create Blacklist Entry
    createBlacklistEntry: async (payload) => {
        try {
            const res =api.post("/api/v1/admin/security_settings/blacklist", payload);
            return res.data;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message ||
                "Failed to add blacklist entry"
            );
        }
    },

    // ❌ Delete Blacklist Entry
    deleteBlacklistEntry: async (id) => {
        try {
            const res = await api.delete(
                `/api/v1/admin/blacklist/${id}`
            );
            return res.data;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message ||
                "Failed to remove blacklist entry"
            );
        }
    },
};

export default adminBlacklistService;
