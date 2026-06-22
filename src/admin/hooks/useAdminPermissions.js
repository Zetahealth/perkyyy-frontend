export default function useAdminPermissions() {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  const can = (permission) => {
    // If permissions are not provided → show all by default
    if (!user.permissions) return true;

    return user.permissions.includes(permission);
  };

  return { can };
}
