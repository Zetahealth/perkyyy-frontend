
import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Plus,
  UserSquare,
  Users,
  Save,
  X,
  Trash,
  Edit3,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import manageRolesService from '../../services/manageRolesService';
import adminService from '../../services/adminService';

const screenshotUrl = "/mnt/data/cc632638-7f95-435f-9024-ade9ec1e08cc.png";

/* ======================================================
   TOGGLE
====================================================== */
function Toggle({ checked, onChange, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex items-center w-10 h-5 rounded-full transition
        ${checked ? 'bg-blue-600' : 'bg-gray-200'}
        ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
    >
      <span
        className={`absolute w-4 h-4 bg-white rounded-full transition
          ${checked ? 'translate-x-5' : 'translate-x-1'}`}
      />
    </button>
  );
}


/* ======================================================
   PERMISSION ROW
====================================================== */
function PermissionRow({
  label,
  item,
  onToggleRead,
  onToggleEdit,
  onToggleGive,
  onRemove,
  readDisabled,
  editDisabled,
  giveDisabled,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b">
      <div className="flex items-center gap-3">
        <div className="px-4 py-2 bg-gray-50 rounded text-sm font-medium">
          {label}
        </div>
        <button onClick={onRemove} className="text-gray-400 hover:text-red-600">
          <Trash className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <Toggle checked={!!item.permissions?.read} onChange={onToggleRead} disabled={readDisabled} />
          <span className="text-xs">Read</span>
        </div>

        <div className="flex items-center gap-2">
         <Toggle checked={!!item.permissions?.edit} onChange={onToggleEdit} disabled={editDisabled} />
          <span className="text-xs">Edit</span>
        </div>

        <div className="flex items-center gap-2">
         <Toggle checked={!!item.permissions?.give} onChange={onToggleGive} disabled={giveDisabled} />
          <span className="text-xs">Give</span>
        </div>
      </div>
    </div>
  );
}

/* ======================================================
   MAIN COMPONENT
====================================================== */
export default function RolesManager() {
  // ❌ REMOVED makeRoles()
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);

  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [editingRole, setEditingRole] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  // const [assignModal, setAssignModal] = useState(null);
  const [assignModal, setAssignModal] = useState(null); // role object
  const [users, setUsers] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);



  const [page, setPage] = useState(1);
  const pageSize = 10;

  const currentUser = useMemo(
    () => JSON.parse(localStorage.getItem("currentUser") || "{}"),
    []
  );

  const hasPermission = (resourceName, action) => {
    return permissions.some(
      p => p.resource === resourceName && p.action === action
    );
  };

  /* ======================================================
     FETCH ROLES
  ====================================================== */
  useEffect(() => {
    if (!currentUser.id) return;

    manageRolesService
      .getRoles({ user_id: currentUser.id })
      .then(res => setRoles(res || []))
      .catch(err => console.error("❌ roles load failed", err));
  }, [currentUser.id]);

  /* ======================================================
     FETCH PERMISSIONS
  ====================================================== */
  useEffect(() => {
    if (!currentUser.id) return;

    manageRolesService
      .getPermissions({ user_id: currentUser.id })
      .then(res => setPermissions(res || []))
      .catch(err => console.error("❌ permissions load failed", err));
  }, [currentUser.id]);

  function openEdit(role) {
    // Deep copy so edits don't mutate the table row
    setEditingRole({
      ...role,
      resources: (role.resources || []).map(res => ({
        ...res,
        permissions: { ...res.permissions },
      })),
    });

    // Optional UX scroll (you already rely on this)
    setTimeout(() => {
      window.scrollTo({ top: 700, behavior: 'smooth' });
    }, 150);
  }

  useEffect(() => {
    if (!currentUser.id) return;

    const fetchUsers = async () => {
      try {
        const res = await adminService.getAllUsers({
          user_id: currentUser.id,
        });
        setUsers(res || []);
      } catch (err) {
        console.error("❌ Failed to load users", err);
      }
    };

    fetchUsers();
  }, [currentUser.id]);
  useEffect(() => {
    if (!currentUser.id) return;

    adminService
      .getAllUsers({ user_id: currentUser.id })
      .then(setUsers)
      .catch(err => console.error("❌ users load failed", err));
  }, [currentUser.id]);


  function addResourceToEditing(name = '') {
    setEditingRole(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        resources: [
          ...(prev.resources || []),
          {
            name: name || 'New resource',
            permissions: {
              read: true,
              edit: false,
              give: false,
            },
          },
        ],
      };
    });
  }

  const removePermission = async (role_permission_id) => {
    if (!role_permission_id) return;

    try {
      await manageRolesService.removePermissionFromRole({
        role_permission_id,
        user_id: currentUser.id,
      });
    } catch (err) {
      console.error("❌ Remove permission failed", err);
    }
  };

  const rolePermissionMap = useMemo(() => {
    const map = {};
    roles.forEach(role => {
      role.resources?.forEach(res => {
        res.role_permissions?.forEach(rp => {
          map[`${role.id}:${rp.permission_id}`] = rp.id;
        });
      });
    });
    return map;
  }, [roles]);


  const handlePermissionToggle = async (type, res, index) => {
    const perm = permissions.find(
      p => p.name === `${res.name}:${type}`
    );
    if (!perm) return;

    const key = `${editingRole.id}:${perm.id}`;
    const rolePermissionId = rolePermissionMap[key];
    const enabled = !res.permissions[type];

    setEditingRole(prev => {
      const copy = { ...prev, resources: [...prev.resources] };
      copy.resources[index].permissions[type] = enabled;
      return copy;
    });

    try {
      if (enabled) {
        await assignPermission(editingRole.id, perm.id);
      } else {
        await removePermission(rolePermissionId);
      }
    } catch {
      setEditingRole(prev => {
        const copy = { ...prev, resources: [...prev.resources] };
        copy.resources[index].permissions[type] = !enabled;
        return copy;
      });
    }
  };

  const handleAssignRole = async () => {
    if (!selectedUser || !assignModal) return;

    await manageRolesService.assignRoleToUser({
      user_id: currentUser.id,
      user_role: {
        user_id: selectedUser.id,
        role_id: assignModal.id,
      },
    });


    setAssignModal(null);
    setSelectedUser(null);
    setUserSearch('');
  };

  const handleRemoveRole = async (user_role_id) => {
    await removeRoleFromUser(user_role_id);
  };
  function removeResourceFromEditing(index) {
    setEditingRole(prev => {
      if (!prev) return prev;

      const copy = {
        ...prev,
        resources: [...(prev.resources || [])],
      };

      copy.resources.splice(index, 1);
      return copy;
    });
  }



  const clearSelection = () => setSelectedIds(new Set());

  /* ======================================================
     FILTER / PAGINATION (UNCHANGED)
  ====================================================== */
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return roles.filter(
      r =>
        r.name.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q)
    );
  }, [roles, query]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.toLowerCase();
    return users.filter(
      u =>
        u.full_name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const pageRows = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  // const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const isAllPageSelected =
    pageRows.length > 0 &&
    pageRows.every(r => selectedIds.has(r.id));


  /* ======================================================
     🔥 PERMISSION TOGGLE — FIXED FOR ALL 3
  ====================================================== */
  const togglePermission = async (resourceIndex, action) => {
    const role = editingRole;
    const resource = role.resources[resourceIndex];

    const permission = permissions.find(
      p => p.resource === resource.name && p.action === action
    );
    if (!permission) return;

    const key = `${role.id}:${permission.id}`;
    const rolePermissionId = rolePermissionMap[key];
    const enabled = !resource.permissions[action];

    // optimistic update
    setEditingRole(prev => {
      const copy = structuredClone(prev);
      copy.resources[resourceIndex].permissions[action] = enabled;
      return copy;
    });

    try {
      if (enabled) {
        await manageRolesService.assignPermissionToRole({
          user_id: currentUser.id,
          role_permission: {
            role_id: role.id,
            permission_id: permission.id,
          },
        });
      } else {
        if (!rolePermissionId) throw new Error("role_permission_id missing");

        await manageRolesService.removePermissionFromRole({
          user_id: currentUser.id,
          role_permission_id: rolePermissionId,
        });
      }
    } catch (err) {
      console.error("❌ Permission toggle failed", err);

      // rollback
      setEditingRole(prev => {
        const copy = structuredClone(prev);
        copy.resources[resourceIndex].permissions[action] = !enabled;
        return copy;
      });
    }
  };


  /* ======================================================
     SAVE ROLE
  ====================================================== */
  async function saveRole(role) {
    try {
      if (!role.id) {
        await manageRolesService.createRole({
          user_id: currentUser.id,
          role: {
            name: role.name,
            description: role.description,
          },
        });
      } else {
        await manageRolesService.updateRole({
          user_id: currentUser.id,
          role_id: role.id,
          role: {
            name: role.name,
            description: role.description,
          },
        });
      }

      setEditingRole(null);
      const refreshed = await manageRolesService.getRoles({
        user_id: currentUser.id,
      });
      setRoles(refreshed || []);
    } catch (err) {
      console.error("❌ save role failed", err);
    }
  }

  /* ======================================================
     DELETE ROLE
  ====================================================== */
  async function deleteRole(id) {
    try {
      await manageRolesService.deleteRole({
        role_id: id,
        user_id: currentUser.id,
      });
      setRoles(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      console.error("❌ delete role failed", err);
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold">Roles Management</h1>
            <div className="text-sm text-gray-500 mt-1">Roles — manage user permissions and resource access</div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-white border rounded px-3 py-1">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." className="outline-none text-sm" />
            </div>

            <button onClick={() => setShowNewModal(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded shadow">
              <Plus className="w-4 h-4" /> Define new role
            </button>
          </div>
        </div>

        {/* <div className="mt-4 bg-white rounded-xl p-3">
          <nav className="flex gap-6 items-center text-sm">
            <button onClick={() => setActiveTab('users')} className={`px-2 py-2 rounded ${activeTab === 'users' ? 'text-gray-800' : 'text-gray-400'}`}>
              <UserSquare className="w-4 h-4 inline mr-2" /> Users
            </button>

            <button onClick={() => setActiveTab('roles')} className={`px-2 py-2 rounded ${activeTab === 'roles' ? 'text-blue-600 border-b-4 border-blue-600' : 'text-gray-400'}`}>
              <Users className="w-4 h-4 inline mr-2" /> Roles
            </button>

            <button onClick={() => setActiveTab('resources')} className={`px-2 py-2 rounded ${activeTab === 'resources' ? 'text-gray-800' : 'text-gray-400'}`}>
              <Users className="w-4 h-4 inline mr-2" /> Resources
            </button>

            <button onClick={() => setActiveTab('permissions')} className={`px-2 py-2 rounded ${activeTab === 'permissions' ? 'text-gray-800' : 'text-gray-400'}`}>
              <Users className="w-4 h-4 inline mr-2" /> Permissions
            </button>
          </nav>
        </div> */}
      </div>

      <div className="grid grid-cols-1  gap-6">
        <div className="lg:col-span-8">
          {/* large rounded table card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">Search</div>
              <div className="flex items-center gap-3">
                <div className="text-xs text-gray-500">Rows</div>
                <select className="px-3 py-2 border rounded text-sm">
                  <option>10</option>
                  <option>25</option>
                </select>
              </div>
            </div>

            <div className="overflow-auto">
              <table className="w-full table-auto min-w-[720px]">
                <thead>
                  <tr className="text-left text-sm text-gray-500">
                    <th className="p-3">
                      <input
                        type="checkbox"
                        checked={isAllPageSelected}
                        onChange={(e) => {
                          if (e.target.checked) selectAllPage();
                          else clearSelection();
                        }}
                      />
                    </th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Nb of users</th>
                    <th className="p-3">Description</th>
                    <th className="p-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((r) => (
                    <tr key={r.id} className="border-t last:border-b hover:bg-gray-50">
                      <td className="p-3">
                        <input type="checkbox" checked={selectedIds.has(r.id)} onChange={() => toggleSelect(r.id)} />
                      </td>
                      <td className="p-3 font-medium">{r.name}</td>
                      <td className="p-3">{r.users}</td>
                      <td className="p-3 text-gray-600">{r.description}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button onClick={() => openEdit(r)} className="px-2 py-1 border rounded text-sm"><Edit3 className="w-4 h-4" /></button>
                          {/* ✅ Assign Role to User */}
                          <button
                            onClick={() => setAssignModal(r)}
                            className="px-2 py-1 border rounded text-sm"
                            title="Assign role to user"
                          >
                            <UserSquare className="w-4 h-4" />
                          </button>
                          <button onClick={() => setEditingRole(r)} className="px-2 py-1 border rounded text-sm"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => deleteRole(r.id)} className="px-2 py-1 border rounded text-sm text-red-600"><Trash className="w-4 h-4" /></button>

                        </div>
                      </td>
                    </tr>
                  ))}

                  {pageRows.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-gray-500">No roles found</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-500">Rows</div>
              <div className="flex items-center gap-3">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} className="p-3 rounded border"><ChevronLeft className="w-4 h-4" /></button>
                <div className="px-4 py-2 border rounded text-sm">{(page - 1) * pageSize + 1}-{Math.min(page * pageSize, filtered.length)} of {filtered.length}</div>
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="p-3 rounded border"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {/* editor card below */}
          <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Edit3 className="w-5 h-5 text-blue-600" />
                <div className="text-sm text-blue-600 font-medium">Edit role</div>
              </div>

              <div>
                <select className="px-3 py-2 border rounded text-sm" value={editingRole?.name || ''} onChange={(e) => setEditingRole(prev => ({ ...(prev || {}), name: e.target.value }))}>
                  <option>{editingRole?.name || 'Owner'}</option>
                </select>
              </div>
            </div>

            {/* Name & Description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-gray-500">Name</label>
                <input value={editingRole?.name || ''} onChange={e => setEditingRole(prev => ({ ...(prev || {}), name: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded" placeholder="Fill in name" />
              </div>

              <div>
                <label className="text-xs text-gray-500">Description</label>
                <textarea value={editingRole?.description || ''} onChange={e => setEditingRole(prev => ({ ...(prev || {}), description: e.target.value }))} className="w-full mt-1 px-3 py-2 border rounded h-24" placeholder="Gives permission to resources and manages roles." />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Resource Access */}
              <div>
                <div className="text-sm font-medium mb-3">Resource Access</div>
                <div className="space-y-3">
                  {(editingRole?.resources && editingRole.resources.length > 0) ? editingRole.resources.map((res, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                      <div className="text-sm">{res.name}</div>
                      <button onClick={() => removeResourceFromEditing(idx)} className="text-gray-400 hover:text-red-600"><Trash className="w-4 h-4" /></button>
                    </div>
                  )) : (
                    <div className="text-sm text-gray-400">No resources added</div>
                  )}

                  <button onClick={() => addResourceToEditing()} className="mt-2 inline-flex items-center gap-2 px-3 py-2 border rounded text-sm">
                    <Plus className="w-4 h-4" /> Add resource
                  </button>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <div className="text-sm font-medium mb-3">Permissions</div>
                <div className="border rounded">
                  {(editingRole?.resources && editingRole.resources.length > 0) ? (
                    editingRole.resources.map((res, i) => (
                      <PermissionRow
                        key={`${editingRole.id}-${res.name}`}
                        label={res.name}
                        item={res}

                        onToggleRead={() => togglePermission(i, "read")}
                        onToggleEdit={() => togglePermission(i, "edit")}
                        onToggleGive={() => togglePermission(i, "give")}

                        onRemove={() => removeResourceFromEditing(i)}

                        readDisabled={!hasPermission(res.name, "read")}
                        editDisabled={!hasPermission(res.name, "edit")}
                        giveDisabled={!hasPermission(res.name, "give")}
                      />



                    ))
                  ) : (
                    <div className="p-4 text-sm text-gray-500">No specific resources — use global permissions</div>
                  )}
                </div>
              </div>
            </div>

            {/* actions */}
            <div className="mt-6 flex items-center justify-end gap-4">
              <button onClick={() => { setEditingRole(null); }} className="px-6 py-3 bg-gray-200 rounded">Discard</button>
              <button onClick={() => saveRole(editingRole || { name: 'New Role', description: '', users: 0, resources: [], permissions: {} })} className="px-6 py-3 bg-blue-600 text-white rounded inline-flex items-center gap-2">
                <Save className="w-4 h-4" /> Save changes
              </button>
            </div>
          </div>
        </div>

        {/* right column */}
        {/* <div className="lg:col-span-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-medium">Preview</div>
              <div className="text-xs text-gray-500">Screenshot</div>
            </div>

            <div className="h-44 bg-gray-50 rounded flex items-center justify-center overflow-hidden">
              <img src={screenshotUrl} alt="preview" className="max-h-full object-contain" />
            </div>

            <div className="mt-4 text-sm text-gray-600">Select a role from the table to edit its resources and permissions.</div>
          </div>
        </div> */}
      </div>

      {/* New role modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Define new role</h3>
              <button onClick={() => setShowNewModal(false)} className="p-2 rounded text-gray-600 hover:bg-gray-100"><X className="w-4 h-4" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="text-xs text-gray-500">Name</label>
                <input className="w-full mt-1 px-3 py-2 border rounded" placeholder="Role name" value={editingRole?.name || ''} onChange={e => setEditingRole(prev => ({ ...(prev || {}), name: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs text-gray-500">Description</label>
                <input className="w-full mt-1 px-3 py-2 border rounded" placeholder="Description" value={editingRole?.description || ''} onChange={e => setEditingRole(prev => ({ ...(prev || {}), description: e.target.value }))} />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button onClick={() => setShowNewModal(false)} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={() => {
                const newRole = editingRole || { name: 'New Role', description: '', users: 0, resources: [], permissions: {} };
                saveRole(newRole);
                setShowNewModal(false);
              }} className="px-4 py-2 bg-blue-600 text-white rounded">Create role</button>
            </div>
          </div>
        </div>
      )}
      {assignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                Assign "{assignModal.name}" role
              </h3>
              <button
                onClick={() => setAssignModal(null)}
                className="p-2 rounded hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search */}
            <input
              type="text"
              placeholder="Search user by name or email"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              className="w-full mb-3 px-3 py-2 border rounded"
            />

            {/* User List */}
            <div className="max-h-64 overflow-auto border rounded">
              {filteredUsers.map(u => (
                <div
                  key={u.id}
                  onClick={() => setSelectedUser(u)}
                  className={`px-4 py-2 cursor-pointer flex justify-between items-center
              ${selectedUser?.id === u.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                >
                  <div>
                    <div className="text-sm font-medium">{u.full_name}</div>
                    <div className="text-xs text-gray-500">{u.email}</div>
                  </div>
                </div>
              ))}

              {filteredUsers.length === 0 && (
                <div className="p-4 text-sm text-gray-500 text-center">
                  No users found
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 flex justify-end gap-3">
              <button
                onClick={() => setAssignModal(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                disabled={!selectedUser}
                onClick={handleAssignRole}
                className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
              >
                Assign Role
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
