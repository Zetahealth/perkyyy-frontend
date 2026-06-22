import api from "../utils/api";

/**
 * ⚙️ ADMIN SETTINGS & RBAC SERVICE
 * All contextual values (scope, user_id) are sent via QUERY PARAMS
 */

const adminSettingsService = {
  /* ======================================================
     ⚙️ ADMIN SETTINGS
  ====================================================== */

  // GET - /api/v1/admin/settings?scope=global&user_id=21
  getSettings: async ({ scope, user_id }) => {
    if (!scope || !user_id) {
      throw new Error("scope and user_id are required");
    }

    console.log("📡 [getSettings]", { scope, user_id });

    try {
      return await api.get("/api/v1/admin/settings", {
        params: { scope, user_id },
      });
    } catch (err) {
      console.error("❌ [getSettings] failed", err);
      throw err;
    }
  },

  // PATCH - /api/v1/admin/settings?scope=global&user_id=21
updateSettings: async ({ scope, user_id, data }) => {
  if (!scope || !user_id) {
    throw new Error("scope and user_id are required");
  }

  const url = `/api/v1/admin/settings?scope=${scope}&user_id=${user_id}`;

  console.log("📡 [updateSettings]", { url, data });

  try {
    return await api.patch(url, data);
  } catch (err) {
    console.error("❌ [updateSettings] failed", err);
    throw err;
  }
},

  // POST - /api/v1/admin/settings/reset?scope=global&user_id=21
  resetSettings: async ({ scope, user_id }) => {
    if (!scope || !user_id) {
      throw new Error("scope and user_id are required");
    }

    console.log("📡 [resetSettings]", { scope, user_id });

    try {
      return await api.post(
        "/api/v1/admin/settings/reset",
        null,
        {
          params: { scope, user_id },
        }
      );
    } catch (err) {
      console.error("❌ [resetSettings] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/settings/diff?scope=global&user_id=21
  getSettingsDiff: async ({ scope, user_id }) => {
    if (!scope || !user_id) {
      throw new Error("scope and user_id are required");
    }

    console.log("📡 [getSettingsDiff]", { scope, user_id });

    try {
      return await api.get("/api/v1/admin/settings/diff", {
        params: { scope, user_id },
      });
    } catch (err) {
      console.error("❌ [getSettingsDiff] failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔐 RBAC (ROLES & PERMISSIONS)
  ====================================================== */

  // GET - /api/v1/admin/rbac/roles?user_id=21
  getRoles: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getRoles]", { user_id });

    try {
      return await api.get("/api/v1/admin/rbac/roles", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getRoles] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/rbac/permissions?user_id=21
  getPermissions: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getPermissions]", { user_id });

    try {
      return await api.get("/api/v1/admin/rbac/permissions", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getPermissions] failed", err);
      throw err;
    }
  },

  // GET - /api/v1/admin/rbac/matrix?user_id=21
  getRBACMatrix: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getRBACMatrix]", { user_id });

    try {
      return await api.get("/api/v1/admin/rbac/matrix", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getRBACMatrix] failed", err);
      throw err;
    }
  },

  // PATCH - /api/v1/admin/rbac/roles/2/permissions?user_id=21
  updateRolePermissions: async ({ role_id, permissions, user_id }) => {
    if (!role_id || !user_id) {
      throw new Error("role_id and user_id are required");
    }

    console.log("📡 [updateRolePermissions]", {
      role_id,
      permissions,
      user_id,
    });

    try {
      return await api.patch(
        `/api/v1/admin/rbac/roles/${role_id}/permissions`,
        { permissions },
        {
          params: { user_id },
        }
      );
    } catch (err) {
      console.error("❌ [updateRolePermissions] failed", err);
      throw err;
    }
  },
};

export default adminSettingsService;
