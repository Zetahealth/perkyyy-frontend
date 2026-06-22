// src/services/discoverMerchantService.js
import api from "../../utils/api";

/**
 * ==============================
 * DISCOVER MERCHANT PROGRAM SERVICE
 * ==============================
 * Handles Discover, Explore & Merchant Discovery APIs
 */

const MerchantProgramsService = {

    /* ==========================
       GET BUSINESS PUBLIC PROFILE (WITH USER)
       GET /api/v1/businesses/:id/public_profile?user_id=
    ========================== */
    getBusinessPublicProfileWithUser: async (businessId, userId) => {
        try {

            console.log("📡 Fetching business public profile:", businessId, "user:", userId);

            const data = await api.get(
                `/api/v1/businesses/${businessId}/public_profile?user_id=${userId}`
            );

            console.log("✅ getBusinessPublicProfileWithUser success:", data);

            return data ?? {};

        } catch (error) {

            console.error("❌ getBusinessPublicProfileWithUser error:", error);

            return {};
        }
    },

    /* ==========================
       JOIN LOYALTY PROGRAM
       POST /api/v1/join_loyalty_program
    ========================== */
    joinLoyaltyProgram: async ({ user_id, loyalty_program_id }) => {
        try {

            console.log("📡 Joining loyalty program:", {
                user_id,
                loyalty_program_id
            });

            const data = await api.post("/api/v1/join_loyalty_program", {
                user_id,
                loyalty_program_id,
            });

            console.log("✅ joinLoyaltyProgram success:", data);

            return data;

        } catch (error) {

            console.error("❌ joinLoyaltyProgram error:", error);

            throw error;
        }

    },

    /* ==========================
   JOIN STAMP CARD
   POST /api/v1/stamps/join
========================== */
    joinStampCard: async ({ user_id, stamp_id }) => {
        try {

            console.log("📡 Joining stamp card:", {
                user_id,
                stamp_id
            });

            const data = await api.post("/api/v1/stamps/join", {
                user_id,
                stamp_id,
            });

            console.log("✅ joinStampCard success:", data);

            return data;

        } catch (error) {

            console.error("❌ joinStampCard error:", error);

            throw error;
        }
    },

}
export default MerchantProgramsService;