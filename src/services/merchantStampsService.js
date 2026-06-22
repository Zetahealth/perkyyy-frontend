import api from "../utils/api";

/**
 * 🟡 merchantStampsService — handles all API interactions
 * for Stamp Program Rules (Creation, Fetch, Update, Delete)
 */
const merchantStampsService = {
    /**
 * 🪙 Create Stamp Rule
 * POST → /api/v1/stamp_rules
 */
    createStampRule: async (ruleData) => {
        try {
            const payload = {
                loyalty_program_id: Number(ruleData.loyalty_program_id),
                user_id: Number(ruleData.user_id),
                stamp_rule: {
                    rule_name: ruleData.rule_name,
                    loyalty_program_type: ruleData.loyalty_program_type,
                    trigger_event: ruleData.trigger_event,
                    stamp_type: ruleData.stamp_type,
                    stamps_to_issue: Number(ruleData.stamps_to_issue),
                    program_usage_rules: ruleData.program_usage_rules || [],
                    redemption_rules: ruleData.redemption_rules || [],
                    condition_type: ruleData.condition_type || null,
                    condition_value: ruleData.condition_value
                        ? Number(ruleData.condition_value)
                        : null
                }
            };

            console.log("📤 Final Stamp Rule Payload →", payload);

            const response = await api.post(
                "/api/v1/stamp_rules",
                payload
            );

            console.log("📥 Stamp Rule Response →", response);

            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Stamp Rule creation failed";

            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },
    /**
 * ➕ Create Loyalty Program
 * POST → /api/v1/loyalty_programs
 */
    /**
     * ➕ Create Loyalty Program
     * POST → /api/v1/loyalty_programs
     */
    createLoyaltyProgram: async (payload) => {
        try {
            console.log("📤 [merchantStampsService] Creating loyalty program →", payload);

            // 🔥 DO NOT reshape payload
            const response = await api.post("/api/v1/loyalty_programs", payload);

            console.log("📥 [merchantStampsService] Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Failed to create loyalty program";

            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 📄 Get Loyalty Program By ID
     * GET → /api/v1/loyalty_programs
     */
    getLoyaltyPrograms: async () => {
        try {
            console.log("📡 [merchantStampsService] Fetching loyalty programs...");

            const response = await api.get("/api/v1/loyalty_programs");

            console.log("📥 [merchantStampsService] Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Failed to fetch loyalty programs";

            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },
    /**
     * 📄 Get Loyalty Program Full Config
     * GET → /api/v1/loyalty_programs/:id/full_config
     */
    getLoyaltyProgramFullConfig: async (id) => {
        try {
            console.log(`📡 Fetching Full Config for Program ID: ${id}`);

            const response = await api.get(
                `/api/v1/loyalty_programs/${id}/full_config`
            );

            console.log("📥 Full Config Response →", response);

            return response;
        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Failed to fetch loyalty program full config";

            console.error("❌ Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 📋 Get All Stamp Rules
     * GET → /api/v1/stamp_rules
     */
    getAllStampRules: async () => {
        try {
            console.log("📡 [merchantStampsService] Fetching all stamp rules...");
            const response = await api.get("/api/v1/stamp_rules");
            console.log("📥 [merchantStampsService] API Response →", response);
            return response;
        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Failed to load stamp rules";
            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 🧾 Get Single Stamp Rule by ID
     * GET → /api/v1/stamp_rules/:id
     */
    getStampRuleById: async (id) => {
        try {
            console.log(`📡 [merchantStampsService] Fetching stamp rule ID: ${id}`);
            const response = await api.get(`/api/v1/stamp_rules/${id}`);
            console.log("📥 [merchantStampsService] API Response →", response);
            return response;
        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to load stamp rule with ID ${id}`;
            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },

    /**
     * ✏️ Update Stamp Rule
     * PUT → /api/v1/stamp_rules/:id
     */
    updateStampRule: async (id, updatedData) => {
        try {
            console.log(`📤 [merchantStampsService] Updating rule ID: ${id}`);
            const payload = { stamp_rule: updatedData };
            const response = await api.put(`/api/v1/stamp_rules/${id}`, payload);
            console.log("📥 [merchantStampsService] API Response →", response);
            return response;
        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to update stamp rule with ID ${id}`;
            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 🗑️ Delete Stamp Rule
     * DELETE → /api/v1/stamp_rules/:id
     */
    deleteStampRule: async (id) => {
        try {
            console.log(`🗑️ [merchantStampsService] Deleting stamp rule ID: ${id}`);
            const response = await api.delete(`/api/v1/stamp_rules/${id}`);
            console.log("📥 [merchantStampsService] API Response →", response);
            return response;
        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to delete stamp rule with ID ${id}`;
            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },
    // 📊 Summary cards
    getRedeemSummary: async () => {
        try {
            return await api.get("/api/v1/redeem_dashboards/summary");
        } catch (error) {
            throw new Error(error?.response?.data?.message || "Failed to load summary");
        }
    },

    // 🧾 Recent redemptions
    getRecentRedemptions: async (page = 1, perPage = 6) => {
        try {
            return await api.get("/api/v1/redeem_dashboards/recent", {
                params: { page, per_page: perPage },
            });
        } catch (error) {
            throw new Error(error?.response?.data?.message || "Failed to load redemptions");
        }
    },

    // 📈 Graph data
    getRedeemGraph: async () => {
        try {
            return await api.get("/api/v1/redeem_dashboards/graph");
        } catch (error) {
            throw new Error(error?.response?.data?.message || "Failed to load graph");
        }
    },

    // 🔍 Filter by date
    filterRedemptions: async (startDate, endDate) => {
        try {
            return await api.post("/api/v1/redeem_dashboards/filter", {
                start_date: startDate,
                end_date: endDate,
            });
        } catch (error) {
            throw new Error(error?.response?.data?.message || "Filter failed");
        }
    },

    // 📥 Export CSV
    exportRedeemCSV: async () => {
        try {
            return await api.get("/api/v1/redeem_dashboards/export_csv", {
                responseType: "blob",
            });
        } catch (error) {
            throw new Error("CSV export failed");
        }
    },

    // ➕ Create redemption
    createRedemption: async (payload) => {
        try {
            return await api.post("/api/v1/redeem_dashboards/create", payload);
        } catch (error) {
            throw new Error(error?.response?.data?.message || "Creation failed");
        }
    },

    // ➕ Create Stamp
    createStamp: async (formData) => {
        try {
            const res = await api.post("/api/v1/stamps", formData);

            console.log("✅ POST Response:", res);

            return res;   // return data directly
        } catch (error) {
            throw new Error(
                error?.response?.message || "Failed to create stamp"
            );
        }
    },

    /**
 * ➕ Add Stamp Conditions (Points Rules)
 * POST → /api/v1/stamps/:id/add_conditions
 */
addStampConditions: async (stampId, conditions) => {
    try {
        const payload = {
            stamp_conditions: conditions,
        };

        console.log("📤 Add Conditions Payload →", payload);

        const response = await api.post(
            `/api/v1/stamps/${stampId}/add_conditions`,
            payload
        );

        console.log("📥 Conditions Response →", response);

        return response;
    } catch (error) {
        const message =
            error?.response?.data?.error ||
            error?.response?.data?.message ||
            error?.message ||
            "Failed to add stamp conditions";

        console.error("❌ Add Conditions Error →", message);
        throw new Error(message);
    }
},

    // 📥 Get All Stamps
    getStamps: async () => {
        try {
            console.log("📤 GET → /api/v1/stamps");

            const res = await api.get("/api/v1/stamps");

            console.log("📥 GET All Stamps Response →", res);

            return res;

        } catch (error) {
            console.error("❌ GET All Stamps Error →", error?.response || error);

            throw new Error(
                error?.response?.data?.message || "Failed to load stamps"
            );
        }
    },

    // 📥 Get Single Stamp
    getStampById: async (id) => {
        try {
            console.log(`📤 GET → /api/v1/stamps/${id}`);

            const res = await api.get(`/api/v1/stamps/${id}`);

            console.log("📥 GET Single Stamp Response →", res);

            return res;

        } catch (error) {
            console.error(`❌ GET Stamp ${id} Error →`, error?.response || error);

            throw new Error(
                error?.response?.data?.message || "Failed to load stamp"
            );
        }
    },

    // ✏ Update Stamp

    updateStamp: async (id, formData) => {
        try {
            console.log(`📤 PUT → /api/v1/stamps/${id}`);
            console.log("📦 FormData Payload →", formData);

            const res = await api.put(
                `/api/v1/stamps/${id}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log("📥 PUT Response →", res.data);

            return res.data;

        } catch (error) {
            console.error("❌ PUT Error →", error?.response || error);
            throw new Error(
                error?.response?.data?.message || "Failed to update stamp"
            );
        }
    },

    // 🗑 Delete Stamp
    deleteStamp: async (id) => {
        try {
            console.log(`📤 DELETE → /api/v1/stamps/${id}`);

            const res = await api.delete(`/api/v1/stamps/${id}`);

            console.log("📥 DELETE Response →", res);

            return res;

        } catch (error) {
            console.error(`❌ DELETE Stamp ${id} Error →`, error?.response || error);

            throw new Error(
                error?.response?.data?.message || "Failed to delete stamp"
            );
        }
    },

    // 🎁 Deliver Reward
    createReward: async (payload) => {
        try {
            const res = await api.post("/api/v1/rewards", payload);
            return res;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message || "Failed to deliver reward"
            );
        }
    },

    // 📥 Get Rewards
    getRewards: async () => {
        try {
            const res = await api.get("/api/v1/rewards");
            return res;
        } catch (error) {
            throw new Error(
                error?.response?.data?.message || "Failed to load rewards"
            );
        }
    },

    // GET templates
    getTemplates: async () => {
        const res = await api.get("/api/v1/templates");
        return res.data; // expected array
    },

    // CREATE template (form-data)
    createTemplate: async ({ name, category, icon }) => {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("category", category);
        formData.append("icon", icon);

        const res = await api.post("/api/v1/templates", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    },

    // UPDATE template (optional)
    updateTemplate: async (id, { name, category, icon }) => {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("category", category);
        if (icon) formData.append("icon", icon);

        const res = await api.put(`/api/v1/templates/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    },

    /**
 * 🎁 Create Voucher Rule
 * POST → /api/v1/loyalty_programs/:loyaltyProgramId/voucher_rules
 */
    createVoucherRule: async (loyaltyProgramId, voucherData) => {
        try {
            console.log(
                `📤 [merchantStampsService] Creating voucher for Program ID: ${loyaltyProgramId}`
            );

            const payload = {
                voucher_rule: {
                    voucher_name: voucherData.voucher_name,
                    description: voucherData.description,
                    discount_type: voucherData.discount_type,
                    value: Number(voucherData.value),
                    min_points_required: Number(voucherData.min_points_required),
                    applicable_on: voucherData.applicable_on,
                    expiration_date: voucherData.expiration_date,
                    max_usage_per_user: Number(voucherData.max_usage_per_user),
                },
            };

            console.log("📦 Voucher Payload →", payload);

            const response = await api.post(
                `/api/v1/loyalty_programs/${loyaltyProgramId}/voucher_rules`,
                payload
            );

            console.log("📥 Voucher Create Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Voucher Rule creation failed";

            console.error("❌ [merchantStampsService] Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 📋 Get All Voucher Rules (By Loyalty Program)
     * GET → /api/v1/loyalty_programs/:loyaltyProgramId/voucher_rules
     */
    getVoucherRules: async (loyaltyProgramId) => {
        try {
            console.log(
                `📡 Fetching voucher rules for Program ID: ${loyaltyProgramId}`
            );

            const response = await api.get(
                `/api/v1/loyalty_programs/${loyaltyProgramId}/voucher_rules`
            );

            console.log("📥 Voucher Rules Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Failed to fetch voucher rules";

            console.error("❌ Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 📄 Get Single Voucher Rule
     * GET → /api/v1/loyalty_programs/:loyaltyProgramId/voucher_rules/:id
     */
    getVoucherRuleById: async (loyaltyProgramId, id) => {
        try {
            console.log(
                `📡 Fetching voucher rule ID: ${id} for Program ID: ${loyaltyProgramId}`
            );

            const response = await api.get(
                `/api/v1/loyalty_programs/${loyaltyProgramId}/voucher_rules/${id}`
            );

            console.log("📥 Voucher Rule Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to fetch voucher rule ID ${id}`;

            console.error("❌ Error →", message);
            throw new Error(message);
        }
    },

    /**
     * ✏️ Update Voucher Rule
     * PATCH → /api/v1/loyalty_programs/:loyaltyProgramId/voucher_rules/:id
     */
    updateVoucherRule: async (loyaltyProgramId, id, voucherData) => {
        try {
            console.log(
                `📤 Updating voucher rule ID: ${id} for Program ID: ${loyaltyProgramId}`
            );

            const payload = {
                voucher_rule: {
                    voucher_name: voucherData.voucher_name,
                    description: voucherData.description,
                    discount_type: voucherData.discount_type,
                    value: Number(voucherData.value),
                    min_points_required: Number(voucherData.min_points_required),
                    applicable_on: voucherData.applicable_on,
                    expiration_date: voucherData.expiration_date,
                    max_usage_per_user: Number(voucherData.max_usage_per_user),
                },
            };

            console.log("📦 Update Voucher Payload →", payload);

            const response = await api.patch(
                `/api/v1/loyalty_programs/${loyaltyProgramId}/voucher_rules/${id}`,
                payload
            );

            console.log("📥 Voucher Update Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to update voucher rule ID ${id}`;

            console.error("❌ Error →", message);
            throw new Error(message);
        }
    },

    /**
     * 🗑️ Delete Voucher Rule
     * DELETE → /api/v1/loyalty_programs/:loyaltyProgramId/voucher_rules/:id
     */
    deleteVoucherRule: async (loyaltyProgramId, id) => {
        try {
            console.log(
                `🗑️ Deleting voucher rule ID: ${id} for Program ID: ${loyaltyProgramId}`
            );

            const response = await api.delete(
                `/api/v1/loyalty_programs/${loyaltyProgramId}/voucher_rules/${id}`
            );

            console.log("📥 Voucher Delete Response →", response);
            return response;

        } catch (error) {
            const message =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                `Failed to delete voucher rule ID ${id}`;

            console.error("❌ Error →", message);
            throw new Error(message);
        }
    },

};

export default merchantStampsService;
