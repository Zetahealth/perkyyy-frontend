import api from "../utils/api";

/**
 * 🧾 ROLE MANAGEMENT SERVICE
 * All contextual values (user_id) are sent via QUERY PARAMS
 */

const manageRolesService = {
  /* ======================================================
     👥 ROLES
  ====================================================== */

  // GET - /api/v1/admin/roles?user_id=21
  getRoles: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getRoles]", { user_id });

    try {
      return await api.get("/api/v1/admin/roles", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getRoles] failed", err);
      throw err;
    }
  },

  // POST - /api/v1/admin/roles?user_id=21
  createRole: async ({ user_id, role }) => {
    if (!user_id || !role) {
      throw new Error("user_id and role payload are required");
    }

    console.log("📡 [createRole]", { user_id, role });

    try {
      return await api.post(
        "/api/v1/admin/roles",
        { role },
        { params: { user_id } }
      );
    } catch (err) {
      console.error("❌ [createRole] failed", err);
      throw err;
    }
  },

  // PUT - /api/v1/admin/roles/2?user_id=21
  updateRole: async ({ role_id, user_id, role }) => {
    if (!role_id || !user_id || !role) {
      throw new Error("role_id, user_id and role payload are required");
    }

    console.log("📡 [updateRole]", { role_id, user_id, role });

    try {
      return await api.put(
        `/api/v1/admin/roles/${role_id}`,
        { role },
        { params: { user_id } }
      );
    } catch (err) {
      console.error("❌ [updateRole] failed", err);
      throw err;
    }
  },

  // DELETE - /api/v1/admin/roles/2?user_id=21
  deleteRole: async ({ role_id, user_id }) => {
    if (!role_id || !user_id) {
      throw new Error("role_id and user_id are required");
    }

    console.log("📡 [deleteRole]", { role_id, user_id });

    try {
      return await api.delete(
        `/api/v1/admin/roles/${role_id}${`?user_id=${user_id}`}`
      );
    } catch (err) {
      console.error("❌ [deleteRole] failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔐 PERMISSIONS
  ====================================================== */

  // GET - /api/v1/admin/permissions?user_id=21
  getPermissions: async ({ user_id }) => {
    if (!user_id) {
      throw new Error("user_id is required");
    }

    console.log("📡 [getPermissions]", { user_id });

    try {
      return await api.get("/api/v1/admin/permissions", {
        params: { user_id },
      });
    } catch (err) {
      console.error("❌ [getPermissions] failed", err);
      throw err;
    }
  },

  /* ======================================================
     🔗 ROLE ↔ PERMISSIONS
  ====================================================== */

  // POST - /api/v1/admin/role_permissions?user_id=21
  assignPermissionToRole: async ({ user_id, role_permission }) => {
    if (!user_id || !role_permission) {
      throw new Error("user_id and role_permission payload are required");
    }

    console.log("📡 [assignPermissionToRole]", {
      user_id,
      role_permission,
    });

    try {
      return await api.post(
        "/api/v1/admin/role_permissions",
        { role_permission },
        { params: { user_id } }
      );
    } catch (err) {
      console.error("❌ [assignPermissionToRole] failed", err);
      throw err;
    }
  },

  // DELETE - /api/v1/admin/role_permissions/1?user_id=21
  removePermissionFromRole: async ({ role_permission_id, user_id }) => {
    if (!role_permission_id || !user_id) {
      throw new Error("role_permission_id and user_id are required");
    }

    console.log("📡 [removePermissionFromRole]", {
      role_permission_id,
      user_id,
    });

    try {
      return await api.delete(
        `/api/v1/admin/role_permissions/${role_permission_id}?user_id=${user_id}`
      );
    } catch (err) {
      console.error("❌ [removePermissionFromRole] failed", err);
      throw err;
    }
  },

  /* ======================================================
     👤 USER ↔ ROLES
  ====================================================== */

  // POST - /api/v1/admin/user_roles?user_id=21
  assignRoleToUser: async ({ user_id, user_role }) => {
    if (!user_id || !user_role) {
      throw new Error("user_id and user_role payload are required");
    }

    console.log("📡 [assignRoleToUser]", {
      user_id,
      user_role,
    });

    try {
      return await api.post(
        "/api/v1/admin/user_roles",
        { user_role },
        { params: { user_id } }
      );
    } catch (err) {
      console.error("❌ [assignRoleToUser] failed", err);
      throw err;
    }
  },

  // DELETE - /api/v1/admin/user_roles/2?user_id=21
  removeRoleFromUser: async ({ user_role_id, user_id }) => {
    if (!user_role_id || !user_id) {
      throw new Error("user_role_id and user_id are required");
    }

    console.log("📡 [removeRoleFromUser]", {
      user_role_id,
      user_id,
    });

    try {
      return await api.delete(
        `/api/v1/admin/user_roles/${user_role_id}?user_id=${user_id}`
      );
    } catch (err) {
      console.error("❌ [removeRoleFromUser] failed", err);
      throw err;
    }
  },
};

export default manageRolesService;
