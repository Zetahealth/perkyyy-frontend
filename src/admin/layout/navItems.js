// src/admin/layout/navItems.js

// Group Icons (for collapsed mode)
import {
  LayoutDashboard,
  Users as UsersIcon,
  Building2,
  Shield,
  BadgeCheck,
  Wallet,
  Gift as GiftIcon,
  MessageSquare as MessageSquareIcon,
  Server,
  Database as DatabaseIcon,
  BarChart2 as BarChart2Icon,
  Settings as SettingsIcon
} from "lucide-react";

// Child Icons
import {
  Home,
  Users,
  Settings,
  CheckCircle2,
  CreditCard,
  BarChart2,
  PieChart,
  DollarSign,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Monitor,
  UserCheck,
  Ban,
  LifeBuoy,
  MessageSquare,
  MessageCircle,
  Bug,
  Download,
  Upload,
  Database,
  Activity,
  Clock,
  Megaphone,
  Gift,
  ClipboardList,
  Receipt
} from "lucide-react";

import { BsShop, BsBuilding } from "react-icons/bs";
import { LuSquareUser, LuTicket } from "react-icons/lu";

export const navItems = [
  // ========================
  // OVERVIEW
  // ========================
  {
    type: "section",
    label: "Overview",
    groupIcon: LayoutDashboard,
    children: [
      { to: "/admin", label: "Dashboard", Icon: Home, perm: "view_dashboard" }
    ]
  },

  // ========================
  // USER MANAGEMENT
  // ========================
  {
    type: "section",
    label: "User Management",
    groupIcon: UsersIcon,
    children: [
      { to: "/admin/users", label: "Users", Icon: Users, perm: "view_users" },
      { to: "/admin/cashiers", label: "Cashiers", Icon: Users, perm: "view_cashiers" }
    ]
  },

  // ========================
  // BUSINESS & MERCHANTS
  // ========================
  {
    type: "section",
    label: "Business & Merchants",
    groupIcon: Building2,
    children: [
      { to: "/admin/merchants", label: "Merchants", Icon: BsShop, perm: "view_merchants" },
      { to: "/admin/business", label: "Business", Icon: BsBuilding, perm: "view_business" },
    ]
  },

  // ========================
  // ROLES / SECURITY
  // ========================
  {
    type: "section",
    label: "Roles & Security",
    groupIcon: Shield,
    children: [
      { to: "/admin/roles", label: "Roles", Icon: LuSquareUser, perm: "manage_roles" },
      { to: "/admin/blacklist", label: "Blacklist", Icon: Ban, perm: "manage_blacklist" },
      { to: "/admin/sessions", label: "Sessions", Icon: Monitor, perm: "view_sessions" },
      // { to: "/admin/impersonation", label: "Impersonate User", Icon: UserCheck, perm: "impersonate_user" },
    ]
  },

  // ========================
  // APPROVALS / KYC
  // ========================
  {
    type: "section",
    label: "Approvals & Verification",
    groupIcon: BadgeCheck,
    children: [
      { to: "/admin/approvals", label: "Approvals", Icon: CheckCircle2, perm: "view_approvals" },
      { to: "/admin/kyc", label: "KYC Verification", Icon: ShieldCheck, perm: "manage_kyc" },
      { to: "/admin/documents", label: "Documents", Icon: FileText, perm: "view_documents" },
      // { to: "/admin/risk", label: "Risk Monitor", Icon: AlertTriangle, perm: "view_risk" },
    ]
  },

  // ========================
  // FINANCE
  // ========================
  {
    type: "section",
    label: "Finance",
    groupIcon: Wallet,
    children: [
      { to: "/admin/transactions", label: "Transactions", Icon: CreditCard, perm: "view_transactions" },
      { to: "/admin/payouts", label: "Payouts", Icon: DollarSign, perm: "view_payouts" },
      { to: "/admin/refunds", label: "Refunds & Disputes", Icon: RotateCcw, perm: "manage_refunds" },
      { to: "/admin/revenue", label: "Revenue Reports", Icon: PieChart, perm: "view_revenue" },
      { to: "/admin/subscription-builder", label: "Subscription Plans", Icon: ClipboardList, perm: "manage_subscription_plans" }
    ]
  },

  // ========================
  // MARKETING
  // ========================
  // {
  //   type: "section",
  //   label: "Marketing & Engagement",
  //   groupIcon: GiftIcon,
  //   children: [
  //     { to: "/admin/coupons", label: "Coupons", Icon: LuTicket, perm: "view_coupons" },
  //     { to: "/admin/campaigns", label: "Campaigns", Icon: Megaphone, perm: "manage_campaigns" },
  //     { to: "/admin/rewards", label: "Rewards", Icon: Gift, perm: "manage_rewards" },
  //     { to: "/admin/announcements", label: "Announcements", Icon: MessageSquare, perm: "manage_announcements" },
  //   ]
  // },

  // ========================
  // SUPPORT
  // ========================
  {
    type: "section",
    label: "Support",
    groupIcon: MessageSquareIcon,
    children: [
      { to: "/admin/support", label: "Support Tickets", Icon: LifeBuoy, perm: "view_support" },
      { to: "/admin/chat-monitoring", label: "Chat Monitor", Icon: MessageCircle, perm: "view_chat_monitoring" },
    ]
  },

  // ========================
  // SYSTEM MONITORING
  // ========================
  {
    type: "section",
    label: "System Monitoring",
    groupIcon: Server,
    children: [
      { to: "/admin/system-health", label: "System Health", Icon: Activity, perm: "view_health" },
      // { to: "/admin/jobs", label: "Jobs Monitor", Icon: Clock, perm: "view_jobs" },
      { to: "/admin/system-logs", label: "System Logs", Icon: Bug, perm: "view_system_logs" },
      {
        to: "/admin/global-tax-billing",
        label: "Global Tax & Billing",
        Icon: Settings,
        perm: "manage_tax_billing"
      }

    ]
  },

  // ========================
  // DATA TOOLS
  // ========================
  {
    type: "section",
    label: "Data Tools",
    groupIcon: DatabaseIcon,
    children: [
      { to: "/admin/export", label: "Data Export", Icon: Download, perm: "export_data" },
      { to: "/admin/import", label: "Data Import", Icon: Upload, perm: "import_data" },
      { to: "/admin/db-snapshots", label: "DB Snapshots", Icon: Database, perm: "view_db_snapshots" },
    ]
  },

  // ========================
  // REPORTS
  // ========================
  {
    type: "section",
    label: "Reports",
    groupIcon: BarChart2Icon,
    children: [
      { to: "/admin/analytics", label: "Analytics", Icon: BarChart2, perm: "view_analytics" },
      { to: "/admin/activity", label: "Activity Logs", Icon: ClipboardList, perm: "view_activity_logs" },
      { to: "/admin/audit-logs", label: "Audit Logs", Icon: Receipt, perm: "view_audit_logs" },
    ]
  },

  // ========================
  // SETTINGS
  // ========================
  {
    type: "section",
    label: "Settings",
    groupIcon: SettingsIcon,
    children: [
      { to: "/admin/profile", label: "My Profile", Icon: LuSquareUser, perm: "view_profile" },
      { to: "/admin/settings", label: "Settings", Icon: Settings, perm: "view_settings" },
    ]
  },
];
