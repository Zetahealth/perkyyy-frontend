// App.js
import React, { useState, useEffect } from "react";
import { useToast } from "./components/Toast/toastContext";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Layouts
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardLayout from "./merchant/layout/Layout";
import UserDashboardLayout from "./user/Layout";
import CashierLayout from "./cashier/layout/CashierLayout";

// Admin (new)
import AdminLayout from "./admin/layout/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";

// Pages
import LandingPage from "./pages/LandingPage";
import QRCodePage from "./components/QRCodepage";
import Register from "./authentication/Register";
import Login from "./authentication/Login";

// Merchant
import MerchantDashboard from "./merchant/MerchantDashboard";
import CreateProgram from "./merchant/loyalty/CreateProgram";
import ApproveStamps from "./merchant/loyalty/ApproveStamps";
import Dashboard from "./merchant/MerchantQRCode";
import StampTemplate from "./merchant/loyalty/StampTemplate";
import StampCard from "./merchant/loyalty/StampCard";
import Members from "./merchant/Members";
import Analytics from "./merchant/analytics/Analytics";
import MerchantSettings from "./merchant/settings/MerchantSettings";
import Notification from "./merchant/settings/Notification";
import MerchantTiers from "./merchant/MerchantTiers";
import CampaignAnalytics from "./merchant/CampaignAnalytics";
import ScanData from "./merchant/scan/ScanData";
import CreateRewards from "./merchant/CreateRewards";
import RedeemDashboard from "./merchant/RedeemDashboard";
import LoyaltyTransactionHistory from "./merchant/LoyaltyTransactionHistory";
import StampCardPublish from "./merchant/StampCardPublish";
import StampProgramRules from "./merchant/loyalty/StampProgramRules";

// User
import UserDashboard from "./user/UserDashboard";
import ExploreMerchants from "./user/ExploreMerchants";
import UserRewards from "./user/UserRewards";
import UserStampCards from "./user/UserStampCards";
import Notifications from "./user/ViewNotification";
import UserProfile from "./user/UserProfile";

// Cashier
import CashierDashboard from "./cashier/pages/CashierDashboard";
import CashierScan from "./cashier/pages/CashierScan";
import CashierRedeem from "./cashier/pages/CashierRedeem";
import CashierHistory from "./cashier/pages/CashierHistory";
import CashierProfile from "./cashier/pages/CashierProfile";
import CreateBusiness from "./merchant/CreateBusiness";
import ForgotPassword from "./authentication/ForgotPassword";
import MerchantBusinesses from "./merchant/MerchantBusinesses";
import GeneratedStampRules from "./merchant/GeneratedStampRules";
import StampRuleDetails from "./merchant/loyalty/StampRuleDetails";
import ManageUsers from "./admin/pages/ManageUsers";
import ManageMerchants from "./admin/pages/ManageMerchants";
import Approvals from "./admin/pages/Approvals";
import ManageCashiers from "./admin/pages/ManageCashiers";
import Transactions from "./admin/pages/Transactions";
import AnalyticsDashboard from "./admin/pages/AnalyticsDashboard";
import RolesManager from "./admin/pages/Roles";
import ManageCoupons from "./admin/pages/ManageCoupons";
import ManageBusinesses from "./admin/pages/BusinessManagement";
import Blacklist from "./admin/pages/Blacklist";
import AuditLogs from "./admin/pages/AuditLogs";
import ActiveLogs from "./admin/pages/ActiveLogs";
import Sessions from "./admin/pages/Sessions";
import Documents from "./admin/pages/Documents";
import KycVerification from "./admin/pages/KycVerification";
import KycDetails from "./admin/pages/KycDetails";
import Payouts from "./admin/pages/payouts";
import Refunds from "./admin/pages/Refunds";
import SystemHealth from "./admin/pages/SystemHealth";
import RiskMonitor from "./admin/pages/RiskMonitor";
import RevenueReports from "./admin/pages/RevenueReports";
import SystemLogs from "./admin/pages/SystemLogs";
import JobsMonitor from "./admin/pages/JobsMonitor";
import SupportTickets from "./admin/pages/SupportTickets";
import ChatMonitoring from "./admin/pages/ChatMonitoring";
import AdminSettings from "./admin/pages/AdminSettings";
import MerchantOnboarding from "./merchant/profile/MerchantOnboarding";
import UserNotifications from "./user/UserNotifications";
import ViewNotification from "./user/ViewNotification";
import AdminProfile from "./admin/pages/AdminProfile";
import SubscriptionPlanBuilder from "./admin/pages/SubscriptionPlanBuilder";
import GlobalTaxBilling from "./admin/pages/GlobalTaxBilling";
import MerchantDetail from "./user/MerchantDetail";
import ProgramDetails from "./user/ProgramDetails";
import CashierManagement from "./merchant/cashires/MerchantCashierManagement";
import CashierDetails from "./merchant/cashires/CashierDetails";
import MerchantRewards from "./merchant/loyalty/MerchantRewards";
import MerchantBusinessProfile from "./merchant/profile/MerchantBusinessProfile";
import HowItWorks from "./pages/HowItWorks";
import UserFeatures from "./pages/UserFeatures";
import BusinessFeatures from "./pages/BusinessFeatures";
import ForBusiness from "./pages/ForBusiness";
import Pricing from "./pages/Pricing";
import ContactUs from "./pages/ContactUs";

// ----------------- ProtectedRoute -----------------
const ProtectedRoute = ({ role }) => {
  const stored = localStorage.getItem("currentUser");
  const currentUser = stored ? JSON.parse(stored) : null;

  // ❌ Not logged in
  if (!currentUser) return <Navigate to="/login" replace />;

  // ❌ Role mismatch
  if (role && currentUser.role !== role) return <Navigate to="/" replace />;

  // 🚨 Inactive user → ONLY redirect (no toast here)
  if (currentUser.role === "user" && currentUser.active === false) {
    localStorage.setItem("inactiveUser", "true"); // flag only
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
// ----------------- PublicLayout -----------------
const PublicLayout = ({ children, currentUser, setCurrentUser, onLogout }) => (
  <div className="relative">
    <Navbar onLogout={onLogout} />
    {children}
    <Footer />
  </div>
);

// ----------------- App -----------------
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // ✅ Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
      }
    }
  }, []);

  // ✅ After login/register
  const handleLogin = (user) => {
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* ---------------- Auth Routes ---------------- */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegister={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ---------------- Public Routes ---------------- */}
        <Route
          path="/"
          element={
            <PublicLayout currentUser={currentUser} setCurrentUser={setCurrentUser} onLogout={handleLogout}>
              <LandingPage />
            </PublicLayout>
          }
        />
        <Route
          path="/how-it-works"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <HowItWorks />
            </PublicLayout>
          }
        />

        <Route
          path="/features"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <UserFeatures />
            </PublicLayout>
          }
        />

        <Route
          path="/business"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <ForBusiness />
            </PublicLayout>
          }
        />

        <Route
          path="/business-features"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <BusinessFeatures />
            </PublicLayout>
          }
        />

         <Route
          path="/pricing"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <Pricing />
            </PublicLayout>
          }
        />
         <Route
          path="/contact"
          element={
            <PublicLayout
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              onLogout={handleLogout}
            >
              <ContactUs />
            </PublicLayout>
          }
        />

        {/* ---------------- User QR Page ---------------- */}
        {/* <Route path="/qrcode" element={<ProtectedRoute role="user" />}>
          <Route
            index
            element={
              <PublicLayout currentUser={currentUser} setCurrentUser={setCurrentUser} onLogout={handleLogout}>
                <QRCodePage currentUser={currentUser} />
              </PublicLayout>
            }
          />
        </Route> */}

        {/* ---------------- Merchant Routes ---------------- */}
        <Route element={<ProtectedRoute role="merchant" />}>
          <Route path="/dashboard" element={<DashboardLayout><Dashboard currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/merchant-dashboard" element={<DashboardLayout><MerchantDashboard currentUser={currentUser} /></DashboardLayout>} />
          {/* <Route path="/merchant-business" element={<DashboardLayout><MerchantBusinesses currentUser={currentUser} /></DashboardLayout>} /> */}
          <Route path="/merchant-profile" element={<DashboardLayout><MerchantBusinessProfile currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/cashiers" element={<DashboardLayout><CashierManagement currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/merchant/cashiers/:id" element={<DashboardLayout> <CashierDetails /> </DashboardLayout>} />
          <Route path="/cards" element={<DashboardLayout><StampTemplate currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/create-business" element={<DashboardLayout><CreateBusiness currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/create-program" element={<DashboardLayout><CreateProgram currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/program-rules/:programId" element={<DashboardLayout><StampProgramRules /></DashboardLayout>} />
          <Route path="/stamp-program-rules/:id" element={<DashboardLayout><StampProgramRules /></DashboardLayout>} />
          <Route path="/stamp-rules" element={<DashboardLayout><GeneratedStampRules /></DashboardLayout>} />
          <Route path="/stamp-rules/:id" element={<DashboardLayout><StampRuleDetails /></DashboardLayout>} />
          <Route path="/Redeem-dashboard" element={<DashboardLayout><RedeemDashboard /></DashboardLayout>} />
          <Route path="/stamp-card/:programId" element={<DashboardLayout><StampCard currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/stamp-publish" element={<DashboardLayout><StampCardPublish currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/members" element={<DashboardLayout><Members currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/analytics" element={<DashboardLayout><Analytics currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><MerchantSettings currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/transactionhistory" element={<DashboardLayout><LoyaltyTransactionHistory currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/notifications" element={<DashboardLayout><Notification currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/tires" element={<DashboardLayout><MerchantTiers currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/campaignAnalytics" element={<DashboardLayout><CampaignAnalytics currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/scanData" element={<DashboardLayout><ScanData currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/create-rewards" element={<DashboardLayout><MerchantRewards currentUser={currentUser} /></DashboardLayout>} />
          <Route path="/business-profile" element={<DashboardLayout><MerchantOnboarding /></DashboardLayout>} />
          <Route path="/approve-stamps" element={<DashboardLayout><ApproveStamps /></DashboardLayout>} />
        </Route>

        {/* ---------------- User Routes ---------------- */}
        <Route element={<ProtectedRoute role="user" />}>
          <Route path="/user/*" element={<UserDashboardLayout />}>
            <Route path="qrcode" element={<QRCodePage />} />   {/* ✅ ADD HERE */}
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="merchant" element={<ExploreMerchants />} />
            <Route path="merchant/:merchantId" element={<MerchantDetail />} />
            <Route path="rewards" element={<UserRewards />} />
            <Route path="stamps" element={<UserStampCards />} />
            <Route path="program/:id" element={<ProgramDetails />} />
            <Route path="notifications" element={<UserNotifications />} />
            <Route path="notifications/:id" element={<ViewNotification />} />
            <Route path="profile" element={<UserProfile />} />
            <Route path="*" element={<Navigate to="dashboard" />} />
          </Route>
        </Route>

        {/* ---------------- Cashier Routes ---------------- */}
        <Route element={<ProtectedRoute role="cashier" />}>
          <Route path="/cashier/*" element={<CashierLayout />}>
            <Route path="dashboard" element={<CashierDashboard />} />
            <Route path="scan" element={<CashierScan />} />
            <Route path="redeem" element={<CashierRedeem />} />
            <Route path="history" element={<CashierHistory />} />
            <Route path="profile" element={<CashierProfile />} />
            <Route path="*" element={<Navigate to="dashboard" />} />
          </Route>
        </Route>

        {/* ---------------- Admin Routes ---------------- */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>

            {/* index -> GET /admin */}
            <Route index element={<AdminDashboard currentUser={currentUser} />} />

            {/* child routes */}
            <Route path="users" element={<ManageUsers currentUser={currentUser} />} />
            <Route path="merchants" element={<ManageMerchants currentUser={currentUser} />} />
            <Route path="approvals" element={<Approvals currentUser={currentUser} />} />
            <Route path="coupons" element={<ManageCoupons currentUser={currentUser} />} />
            <Route path="business" element={<ManageBusinesses currentUser={currentUser} />} />
            <Route path="create-business" element={<CreateBusiness currentUser={currentUser} />} />

            <Route path="cashiers" element={<ManageCashiers currentUser={currentUser} />} />
            <Route path="blacklist" element={<Blacklist currentUser={currentUser} />} />
            <Route path="sessions" element={<Sessions currentUser={currentUser} />} />
            <Route path="documents" element={<Documents currentUser={currentUser} />} />

            {/* KYC pages */}
            <Route path="kyc" element={<KycVerification currentUser={currentUser} />} />
            <Route path="kyc/:id" element={<KycDetails currentUser={currentUser} />} />

            <Route path="payouts" element={<Payouts currentUser={currentUser} />} />
            <Route path="refunds" element={<Refunds currentUser={currentUser} />} />
            <Route path="subscription-builder" element={<SubscriptionPlanBuilder currentUser={currentUser} />} />
            <Route path="global-tax-billing" element={<GlobalTaxBilling currentUser={currentUser} />} />
            <Route path="roles" element={<RolesManager currentUser={currentUser} />} />
            <Route path="audit-logs" element={<AuditLogs currentUser={currentUser} />} />
            <Route path="activity" element={<ActiveLogs currentUser={currentUser} />} />
            <Route path="transactions" element={<Transactions currentUser={currentUser} />} />
            <Route path="system-health" element={<SystemHealth currentUser={currentUser} />} />
            <Route path="risk" element={<RiskMonitor currentUser={currentUser} />} />
            <Route path="revenue" element={<RevenueReports currentUser={currentUser} />} />
            <Route path="system-logs" element={<SystemLogs currentUser={currentUser} />} />
            <Route path="jobs" element={<JobsMonitor currentUser={currentUser} />} />
            <Route path="support" element={<SupportTickets currentUser={currentUser} />} />
            <Route path="chat-monitoring" element={<ChatMonitoring currentUser={currentUser} />} />
            <Route path="settings" element={<AdminSettings currentUser={currentUser} />} />
            <Route path="profile" element={<AdminProfile currentUser={currentUser} />} />

            <Route path="analytics" element={<AnalyticsDashboard currentUser={currentUser} />} />
            <Route path="analytics" element={<div>Analytics (scaffold)</div>} />
            <Route path="settings" element={<div>Settings (scaffold)</div>} />

          </Route>
        </Route>



        {/* ---------------- Catch-all ---------------- */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router >
  );
}

export default App;
