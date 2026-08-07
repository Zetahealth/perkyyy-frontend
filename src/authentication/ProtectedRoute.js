import React from "react";
import { Navigate, Outlet } from "react-router-dom";


/**
* ProtectedRoute
* Props:
* - role: string or array of allowed roles (e.g. "admin" or ["merchant","admin"]) (optional)
* - redirectTo: path to redirect when not authenticated (default: '/login')
*/
const ProtectedRoute = ({ role, redirectTo = "/login" }) => {
const stored = localStorage.getItem("currentUser");


// Not authenticated
if (!stored) return <Navigate to={redirectTo} replace />;


try {
const currentUser = JSON.parse(stored);


// Support different possible role fields used across codebases
const userRole = currentUser?.role || currentUser?.user_role || currentUser?.userType || null;

console.log("Current User:", currentUser);
console.log("User Role:", userRole);
console.log("Required Role:", role);
// If no role restriction, let any authenticated user pass
if (!role) return <Outlet />;


const allowed = Array.isArray(role) ? role : [role];
if (allowed.includes(userRole)) return <Outlet />;


// Authenticated but not authorized
// Optionally, you could redirect to a 403 page or the home dashboard
return <Navigate to="/" replace />;
} catch (err) {
console.error("ProtectedRoute parse error", err);
return <Navigate to={redirectTo} replace />;
}
};


export default ProtectedRoute;