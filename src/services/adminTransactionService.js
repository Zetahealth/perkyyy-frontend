import api from "../utils/api";

/**
 * ===============================
 * 💳 ADMIN TRANSACTIONS SERVICE
 * ===============================
 * Handles all Admin Transaction-related APIs
 * Uses query params for filters & pagination
 */

const adminTransactionService = {
  /* ======================================================
     📋 TRANSACTIONS LIST
  ====================================================== */

  // GET - /api/v1/admin/transactions?page=1&status=success&method=upi
  getTransactions: async ({ page = 1, status, method }) => {
    console.log("📡 [getTransactions]", { page, status, method });

    try {
      return await api.get("/api/v1/admin/transactions", {
        params: {
          page,
          ...(status && { status }),
          ...(method && { method }),
        },
      });
    } catch (err) {
      console.error("❌ [getTransactions] failed", err);
      throw err;
    }
  },

  /* ======================================================
     📊 TRANSACTION ANALYTICS
  ====================================================== */

  // GET - /api/v1/admin/transactions/summary
  getTransactionSummary: async () => {
    console.log("📡 [getTransactionSummary]");

    try {
      return await api.get("/api/v1/admin/transactions/summary");
    } catch (err) {
      console.error("❌ [getTransactionSummary] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/transactions/amount_trend
  getAmountTrend: async () => {
    console.log("📡 [getAmountTrend]");

    try {
      return await api.get("/api/v1/admin/transactions/amount_trend");
    } catch (err) {
      console.error("❌ [getAmountTrend] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/transactions/points_trend
  getPointsTrend: async () => {
    console.log("📡 [getPointsTrend]");

    try {
      return await api.get("/api/v1/admin/transactions/points_trend");
    } catch (err) {
      console.error("❌ [getPointsTrend] failed", err);
      throw err;
    }
  },

  /* ======================================================
     📤 EXPORT
  ====================================================== */

  // GET - /api/v1/admin/transactions/export
  exportTransactions: async () => {
    console.log("📡 [exportTransactions]");

    try {
      return await api.get("/api/v1/admin/transactions/export", {
        responseType: "blob",
      });
    } catch (err) {
      console.error("❌ [exportTransactions] failed", err);
      throw err;
    }
  },

  /* ======================================================
     ➕ CREATE TRANSACTION
  ====================================================== */

  // POST - /api/v1/admin/transactions
  createTransaction: async ({ transaction }) => {
    if (!transaction) {
      throw new Error("transaction payload is required");
    }

    console.log("➕ [createTransaction]", transaction);

    try {
      return await api.post("/api/v1/admin/transactions", {
        transaction,
      });
    } catch (err) {
      console.error("❌ [createTransaction] failed", err);
      throw err;
    }
  },
};

export default adminTransactionService;
