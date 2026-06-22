import api from "../utils/api";

/**
 * 🧾 MANAGE CASHIERS SERVICE
 * All contextual values (user_id) are sent via QUERY PARAMS
 */

const manageCashiersService = {
  /* ======================================================
     👤 CASHIERS LIST & STATS
  ====================================================== */

  // GET - /api/v1/admin/cashiers?user_id=21
getCashiers: async ({ user_id, page = 1, limit = 10 }) => {
  if (!user_id) throw new Error("user_id is required");

  console.log("📡 [getCashiers]", { user_id, page, limit });

  return await api.get("/api/v1/admin/cashiers", {
    params: { user_id, page, limit },
  });
},

  // GET - /api/v1/admin/cashiers/stats?user_id=21
  getCashierStats: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getCashierStats]", { user_id });

    try {
      return await api.get("/api/v1/admin/cashiers/stats", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getCashierStats] failed", err);
      throw err;
    }
  },

  /* ======================================================
     ➕ CREATE CASHIER
  ====================================================== */

  // POST - /api/v1/admin/cashiers?user_id=21
  createCashier: async ({ user_id, cashier }) => {
    if (!user_id || !cashier) {
      throw new Error("user_id and cashier payload are required");
    }

    console.log("📡 [createCashier]", {
      user_id,
      cashier,
    });

    try {
      return await api.post(
        "/api/v1/admin/cashiers",
        { cashier },
        {
          params: { user_id },
        }
      );
    } catch (err) {
      console.error("❌ [createCashier] failed", err);
      throw err;
    }
  },

  /* ======================================================
     🚫 UPDATE CASHIER STATUS
  ====================================================== */

  // PUT - /api/v1/admin/cashiers/91?user_id=21
  updateCashierStatus: async ({ cashier_id, user_id, status }) => {
    if (!cashier_id || !user_id || !status) {
      throw new Error("cashier_id, user_id and status are required");
    }

    console.log("📡 [updateCashierStatus]", {
      cashier_id,
      user_id,
      status,
    });

    try {
      return await api.put(
        `/api/v1/admin/cashiers/${cashier_id}`,
        { status },
        {
          params: { user_id },
        }
      );
    } catch (err) {
      console.error("❌ [updateCashierStatus] failed", err);
      throw err;
    }
  },

  /* ======================================================
     📤 EXPORT
  ====================================================== */

  // GET - /api/v1/admin/cashiers/export_csv?user_id=21
  exportCashiersCSV: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [exportCashiersCSV]", { user_id });

    try {
      return await api.get("/api/v1/admin/cashiers/export_csv", {
        params: { user_id },
        responseType: "blob", // 👈 important for file downloads
      });
    } catch (err) {
      console.error("❌ [exportCashiersCSV] failed", err);
      throw err;
    }
  },
};

export default manageCashiersService;
