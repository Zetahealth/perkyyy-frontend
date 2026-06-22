import api from "../utils/api";

/**
 * ===============================
 * 🧾 ADMIN APPROVAL SERVICE
 * ===============================
 * Handles all Approval-related Admin APIs
 * All contextual values (user_id, status) are sent via QUERY PARAMS
 */

const adminApprovalService = {
  /* ======================================================
     📋 APPROVAL LIST
  ====================================================== */

  // GET - /api/v1/admin/approvals?status=pending&user_id=21
  getApprovals: async ({ status, user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getApprovals]", { status, user_id });

    try {
      return await api.get("/api/v1/admin/approvals", {
        params: {
          ...(status && { status }),
          user_id,
        },
      });
    } catch (err) {
      console.error("❌ [getApprovals] failed", err);
      throw err;
    }
  },

  /* ======================================================
     📈 APPROVAL ANALYTICS
  ====================================================== */

  // GET - /api/v1/admin/approvals/trend?user_id=21
  getApprovalTrend: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getApprovalTrend]", { user_id });

    try {
      return await api.get("/api/v1/admin/approvals/trend", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getApprovalTrend] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/approvals/summary?user_id=21
  getApprovalSummary: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getApprovalSummary]", { user_id });

    try {
      return await api.get("/api/v1/admin/approvals/summary", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getApprovalSummary] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/approvals/breakdown?user_id=21
  getApprovalBreakdown: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getApprovalBreakdown]", { user_id });

    try {
      return await api.get("/api/v1/admin/approvals/breakdown", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getApprovalBreakdown] failed", err);
      throw err;
    }
  },

  /* ======================================================
     ✅ APPROVAL ACTIONS
  ====================================================== */

  // POST - /api/v1/admin/approvals/:id/approve?user_id=21
  approveRequest: async ({ approval_id, user_id }) => {
    if (!approval_id || !user_id) {
      throw new Error("approval_id and user_id are required");
    }

    console.log("✅ [approveRequest]", { approval_id, user_id });

    try {
      return await api.post(
        `/api/v1/admin/approvals/${approval_id}/approve`,
        null,
        {
          params: { user_id },
        }
      );
    } catch (err) {
      console.error("❌ [approveRequest] failed", err);
      throw err;
    }
  },

  // POST - /api/v1/admin/approvals/:id/reject?user_id=21
  rejectRequest: async ({ approval_id, user_id }) => {
    if (!approval_id || !user_id) {
      throw new Error("approval_id and user_id are required");
    }

    console.log("🚫 [rejectRequest]", { approval_id, user_id });

    try {
      return await api.post(
        `/api/v1/admin/approvals/${approval_id}/reject`,
        null,
        {
          params: { user_id },
        }
      );
    } catch (err) {
      console.error("❌ [rejectRequest] failed", err);
      throw err;
    }
  },
};

export default adminApprovalService;
