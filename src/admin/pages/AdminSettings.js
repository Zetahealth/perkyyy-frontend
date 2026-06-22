import React, { useState, useMemo, useEffect } from "react";

import {
  Settings,
  Shield,
  Gift,
  Clock,
  Users,
  AlertTriangle,
  Save,
  RefreshCcw,
  Eye,
  ToggleLeft,
  Bell,
  Layers,
  Lock
} from "lucide-react";
import adminService from "../../services/adminSettingsService";

/* ======================================================
   DEFAULT SETTINGS (API READY)
====================================================== */
// const DEFAULT_SETTINGS = {
//   platform: {
//     name: "Perkyyy",
//     currency: "USD",
//     timezone: "UTC",
//     pointsValueRatio: 0.01,
//     redemptionCooldownHours: 24,
//   },

//   loyalty: {
//     stampExpiryDays: 180,
//     maxStampsPerDay: 10,
//     allowPartialRedemption: true,
//   },
//   rewards: {
//     minRedemptionPoints: 50,
//     maxRedemptionPerTxn: 500,
//     allowMultipleRewards: false,
//   },
//   fraud: {
//     autoLockSeverity: "high",
//     maxHighRiskChats: 2,
//     suspendOnRepeat: true,
//   },
//   sla: {
//     chatResponseMinutes: 15,
//     ticketResolutionHours: 48,
//   },
//   roles: {
//     merchantCanEscalate: true,
//     cashierCanFlag: true,
//     userCanReport: true,
//   },
//   system: {
//     maintenanceMode: false,
//     auditLogsEnabled: true,
//     dataRetentionDays: 365,
//   },
// };

const EMPTY_SETTINGS = {
  platform: {},
  loyalty: {},
  rewards: {},
  fraud: {},
  fraudSeverity: {},
  sla: {},
  roles: {},
  system: {},
  featureFlags: {},
  notifications: {},
};

const PERMISSION_MATRIX = {
  ADMIN: ["ALL"],
  SUPPORT: ["view_users", "view_tickets"],
  MERCHANT_ADMIN: ["manage_rewards"],
};

const mapApiResponseToSettings = (apiResponse) => {
  const d = apiResponse?.data || {};

  return {
    platform: {
      name:
        d.platform?.name && d.platform.name.trim() !== ""
          ? d.platform.name
          : d.platform?.platform_name ?? "Perkyyy",

      currency: d.platform?.currency ?? "USD",
      timezone: d.platform?.timezone ?? "UTC",
      pointsValueRatio: d.platform?.pointsValueRatio ?? 0.01,
      redemptionCooldownHours:
        d.platform?.redemptionCooldownHours ??
        d.platform?.redemption_cooldown_hours ??
        24,
    },

    loyalty: {
      stampExpiryDays:
        d.loyalty?.stampExpiryDays ??
        d.loyalty?.stamp_expiry_days ??
        180,
      maxStampsPerDay:
        d.loyalty?.maxStampsPerDay ??
        d.loyalty?.max_stamps_per_day ??
        10,
      allowPartialRedemption:
        d.loyalty?.allowPartialRedemption ??
        d.loyalty?.allow_partial_redemption ??
        true,
    },

    rewards: {
      minRedemptionPoints:
        d.rewards?.minRedemptionPoints ?? 50,
      maxRedemptionPerTxn:
        d.rewards?.maxRedemptionPerTxn ?? 500,
      allowMultipleRewards:
        d.rewards?.allowMultipleRewards ?? false,
    },

    fraud: {
      autoLockSeverity:
        d.fraud?.autoLockSeverity ??
        d.fraud_trust?.auto_lock_severity?.toLowerCase() ??
        "high",
      maxHighRiskChats:
        d.fraud?.maxHighRiskChats ??
        d.fraud_trust?.high_risk_chats_before_suspension ??
        2,
      suspendOnRepeat:
        d.fraud?.suspendOnRepeat ??
        d.fraud_trust?.auto_suspend_on_repeated_fraud ??
        true,
    },

    fraudSeverity: {
      highSeverityThreshold:
        d.fraud_severity?.high_severity_threshold ?? 2,
      suspendOnRepeatedHighRisk:
        d.fraud_severity?.suspend_on_repeated_high_risk ?? true,
    },

    sla: {
      chatResponseMinutes:
        d.sla?.chatResponseMinutes ??
        d.sla?.chat_response_minutes ??
        15,
      ticketResolutionHours:
        d.sla?.ticketResolutionHours ??
        d.sla?.ticket_resolution_hours ??
        48,
    },

    roles: {
      merchantCanEscalate:
        d.role_policy_toggles?.merchants_can_escalate_chats ?? true,
      cashierCanFlag:
        d.role_policy_toggles?.cashiers_can_flag_fraud ?? true,
      userCanReport:
        d.role_policy_toggles?.users_can_report_abuse ?? true,
    },

    system: {
      maintenanceMode:
        d.system?.maintenanceMode ??
        d.system?.maintenance_mode ??
        false,
      auditLogsEnabled:
        d.system?.auditLogsEnabled ??
        d.system?.enable_audit_logs ??
        true,
      dataRetentionDays:
        d.system?.dataRetentionDays ??
        d.system?.data_retention_days ??
        365,
    },

    featureFlags: {
      enableChatAutoLock:
        d.feature_flags?.enable_chat_auto_lock ?? false,
      enableNewFraudEngine:
        d.feature_flags?.enable_new_fraud_engine ?? false,
      enablePartialRedemption:
        d.feature_flags?.enable_partial_redemption ?? true,
    },

    notifications: {
      emailAlertsForFraud:
        d.notifications?.email_alerts_for_fraud ?? true,
      slaBreachNotifications:
        d.notifications?.sla_breach_notifications ?? true,
      adminEscalationAlerts:
        d.notifications?.admin_escalation_alerts ?? false,
    },
  };
};


/* ======================================================
   SECTION WRAPPER
====================================================== */
const Section = ({ icon, title, children }) => (
  <div className="bg-white rounded-xl shadow border p-6 space-y-4">
    <h3 className="flex items-center gap-2 text-lg font-semibold">
      {icon} {title}
    </h3>
    {children}
  </div>
);

/* ======================================================
   🔐 ROLE & TENANT CONTEXT (ADDED)
====================================================== */
const CURRENT_ROLE = "ADMIN"; // ADMIN | SUPER_ADMIN
const CURRENT_TENANT = "GLOBAL"; // GLOBAL | TENANT_123

/* ======================================================
   🚩 FEATURE FLAGS (ADDED – SAFE ROLLOUT)
====================================================== */
// const FEATURE_FLAGS = {
//   enableNewFraudEngine: true,
//   enablePartialRedemption: true,
//   enableChatAutoLock: true,
// };
const LOCKED_FIELDS = {
  ADMIN: [],
  SUPER_ADMIN: [],
};

/* ======================================================
   MAIN COMPONENT
====================================================== */
export default function AdminSettings() {
  // ⬇️ KEEP YOUR EXISTING STATE

  // const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState(EMPTY_SETTINGS);
  const [savedSettings, setSavedSettings] = useState(EMPTY_SETTINGS);
  const [draftSettings, setDraftSettings] = useState(EMPTY_SETTINGS);

  const [loading, setLoading] = useState(true);

  const [showDiff, setShowDiff] = useState(false);
  // const [tenant, setTenant] = useState(CURRENT_TENANT);
  const [changeReason, setChangeReason] = useState("");
  const [tenant, setTenant] = useState("GLOBAL");

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser"));
    } catch (e) {
      console.error("❌ Failed to parse currentUser", e);
      return null;
    }
  }, []);

  const userId = currentUser?.id;
  if (!userId) {
    console.error("❌ AdminSettings: userId not found in localStorage");
  }


  const scope = useMemo(() => {
    return tenant === "GLOBAL" ? "global" : tenant.toLowerCase();
  }, [tenant]);

  console.log("🚨 FINAL PARAMS BEFORE API CALL", {
    scope,
    user_id: userId,
    typeofScope: typeof scope,
    typeofUserId: typeof userId,
  });

  useEffect(() => {
    if (!userId) return;
    fetchSettings();
  }, [scope, userId]);


  const fetchSettings = async () => {
    if (!userId) return;

    try {
      setLoading(true);

      console.log("📡 Fetching settings", { scope, userId });

      const apiResponse = await adminService.getSettings({
        scope,
        user_id: userId,
      });

      console.log("🧪 RAW API RESPONSE", apiResponse);

      const apiSettings = mapApiResponseToSettings(apiResponse);

      setSettings(apiSettings);
      setDraftSettings(apiSettings);
      setSavedSettings(apiSettings);

      console.log("✅ FINAL UI STATE (FROM API ONLY)", apiSettings);
    } catch (err) {
      console.error("❌ Failed to load settings", err);
    } finally {
      setLoading(false);
    }
  };




  /* ======================================================
   🔁 KEEP YOUR UPDATE FUNCTION (EXTENDED)
====================================================== */
  const update = (path, value) => {
    setDraftSettings(prev => {
      const copy = structuredClone(prev);
      const keys = path.split(".");
      let ref = copy;
      while (keys.length > 1) ref = ref[keys.shift()];
      ref[keys[0]] = value;
      return copy;
    });

    // Keep original behavior intact
    setSettings(prev => {
      const copy = structuredClone(prev);
      const keys = path.split(".");
      let ref = copy;
      while (keys.length > 1) ref = ref[keys.shift()];
      ref[keys[0]] = value;
      return copy;
    });
  };
  /* ======================================================
   🧾 AUDIT DIFF (ADDED)
====================================================== */
  const diffs = useMemo(() => {
    if (!savedSettings || !draftSettings) return [];

    const changes = [];

    const walk = (oldObj, newObj, path = "") => {
      if (!oldObj || !newObj) return;

      Object.keys(oldObj).forEach(key => {
        const fullPath = path ? `${path}.${key}` : key;

        if (
          typeof oldObj[key] === "object" &&
          oldObj[key] !== null
        ) {
          walk(oldObj[key], newObj[key], fullPath);
        } else if (oldObj[key] !== newObj[key]) {
          changes.push({
            field: fullPath,
            from: oldObj[key],
            to: newObj[key],
          });
        }
      });
    };

    walk(savedSettings, draftSettings);
    return changes;
  }, [savedSettings, draftSettings]);


  const isDirty = savedSettings && draftSettings && diffs.length > 0;


  /* ======================================================
     💾 SAVE (EXTENDED, NOT REPLACED)
  ====================================================== */
  const saveSettings = async () => {
    setSaving(true);

    if (
      diffs.some(d => d.field.includes("fraud") || d.field.includes("system")) &&
      !changeReason
    ) {
      alert("Reason required for critical changes");
      setSaving(false);
      return;
    }

    try {
      await adminService.updateSettings({
        scope,
        user_id: userId,
        data: {
          data: draftSettings,
        },
      });
      ;



      console.log("🧾 Audit Diff:", diffs);
      console.log("📝 Reason:", changeReason);

      await fetchSettings();
      alert("Settings saved successfully");
    } catch (err) {
      console.error("❌ Save failed", err);
      alert("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };


  /* ======================================================
     ♻️ RESET (UNCHANGED)
  ====================================================== */
  const resetSettings = async () => {
    if (!confirm("Reset all settings to defaults?")) return;

    try {
      await adminService.resetSettings({
        scope,
        user_id: userId,
      });
      ;

      await fetchSettings(); // reload fresh state
      alert("Settings reset to defaults");
    } catch (err) {
      console.error("❌ Reset failed", err);
      alert("Failed to reset settings");
    }
  };

  const fetchBackendDiff = async () => {
    const res = await adminService.getSettingsDiff({
      scope,
      user_id: userId,
    });
    console.log("🔍 Backend Diff", res.data);
  };


  /* ======================================================
   🔐 HELPERS
====================================================== */
  const isLocked = path =>
    LOCKED_FIELDS[CURRENT_ROLE]?.includes(path);
  /* ======================================================
     🧠 UI
  ====================================================== */
  if (loading) {
    return (
      <div className="p-6 text-gray-600 text-lg">
        Loading admin settings from API…
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="p-6 text-red-600">
        Failed to load settings
      </div>
    );
  }

  return (

    <div className="p-6 space-y-6">
      {/* <div className="bg-black text-green-400 text-xs p-3 rounded mt-6">
        <pre>{JSON.stringify(settings, null, 2)}</pre>
      </div> */}

      {/* STICKY HEADER */}
      <div className="sticky top-0 z-10 bg-gray-50 p-4 border rounded-xl flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="text-indigo-600" /> Admin Settings
        </h2>

        <div className="flex gap-2 items-center">
          <select
            value={tenant}
            onChange={e => setTenant(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="GLOBAL">Global</option>
            <option value="TENANT_123">Tenant: Merchant A</option>
          </select>

          <button
            onClick={() => setShowDiff(s => !s)}
            className="px-3 py-2 border rounded flex items-center gap-2"
          >
            <Eye size={16} /> Diff
          </button>

          <button
            onClick={resetSettings}
            className="px-4 py-2 border rounded flex items-center gap-2"
          >
            <RefreshCcw size={16} /> Reset
          </button>

          <button
            onClick={saveSettings}
            disabled={!isDirty || saving}
            className={`px-4 py-2 rounded flex items-center gap-2 ${isDirty
              ? "bg-indigo-600 text-white"
              : "bg-gray-300 text-gray-600"
              }`}
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
        <Section icon={<Settings />} title="Platform Configuration">
          <label className="flex justify-between">
            Platform Name
            <input
              value={settings.platform.name}
              onChange={e => update("platform.name", e.target.value)}
              className="border rounded px-2 w-48"
            />
          </label>

          <label className="flex justify-between">
            Currency
            <select
              value={settings.platform.currency}
              onChange={e => update("platform.currency", e.target.value)}
              className="border rounded px-2"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>INR</option>
            </select>
          </label>

          <label className="flex justify-between">
            Redemption Cooldown (hrs)
            <input
              type="number"
              value={settings.platform.redemptionCooldownHours}
              onChange={e =>
                update("platform.redemptionCooldownHours", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>
        </Section>


        {/* AUDIT DIFF PANEL */}
        {showDiff && (
          <div className="bg-white border rounded-xl p-4 space-y-2">
            <h4 className="font-semibold flex items-center gap-2">
              <Layers size={16} /> Pending Changes
            </h4>

            {diffs.length === 0 ? (
              <p className="text-sm text-gray-500">No changes</p>
            ) : (
              diffs.map((d, i) => (
                <div
                  key={i}
                  className="text-sm flex justify-between border-b py-1"
                >
                  <span className="font-mono">{d.field}</span>
                  <span className="text-red-600">{String(d.from)}</span>
                  <span>→</span>
                  <span className="text-green-600">{String(d.to)}</span>
                </div>
              ))
            )}
          </div>
        )}

        <Section icon={<ToggleLeft />} title="Feature Flags">
          {Object.entries(settings.featureFlags || {}).map(([key, val]) => (
            <label key={key} className="flex justify-between">
              {key}
              <input type="checkbox" checked={!!val} readOnly />
            </label>
          ))}
        </Section>


        {/* FEATURE FLAGS */}
        {/* <div className="bg-white rounded-xl border p-6">
          <h3 className="text-lg font-semibold flex gap-2 items-center">
            <ToggleLeft /> Feature Flags
          </h3>

          {Object.entries(FEATURE_FLAGS).map(([key, val]) => (
            <label key={key} className="flex justify-between gap-6 mt-2 text-lg">
              {key}
              <input type="checkbox" checked={val} readOnly />
            </label>
          ))}
        </div> */}
      </div>

      {/* 🔒 ROLE NOTICE */}
      <div className="text-xs text-gray-500 flex items-center gap-2">
        <Lock size={14} />
        Role: {CURRENT_ROLE} — Some fields may be locked
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
        {/* LOYALTY */}
        <Section icon={<Gift />} title="Loyalty & Rewards Rules">
          <label className="flex justify-between">
            Stamp Expiry (days)
            <input
              type="number"
              value={settings.loyalty.stampExpiryDays}
              onChange={e =>
                update("loyalty.stampExpiryDays", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>

          <label className="flex justify-between">
            Max Stamps / Day
            <input
              type="number"
              value={settings.loyalty.maxStampsPerDay}
              onChange={e =>
                update("loyalty.maxStampsPerDay", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.loyalty.allowPartialRedemption}
              onChange={e =>
                update("loyalty.allowPartialRedemption", e.target.checked)
              }
            />
            Allow partial redemption
          </label>
        </Section>

        <Section icon={<Users />} title="RBAC Permission Matrix">
          {Object.entries(PERMISSION_MATRIX).map(([role, perms]) => (
            <div key={role} className="flex justify-between text-sm">
              <span>{role}</span>
              <span className="font-mono">{perms.join(", ")}</span>
            </div>
          ))}
        </Section>

        <Section icon={<AlertTriangle />} title="Fraud Severity Rules">
          <label className="flex justify-between">
            High Severity Threshold
            <input
              type="number"
              value={settings.fraudSeverity?.highSeverityThreshold ?? 0}
              readOnly
              className="border px-2 w-24"
            />
          </label>

          <label className="flex justify-between">
            Suspend on repeated high risk
            <input
              type="checkbox"
              checked={!!settings.fraudSeverity?.suspendOnRepeatedHighRisk}
              readOnly
            />
          </label>
        </Section>


        <Section icon={<Bell />} title="Notifications">
          <label className="flex justify-between">
            Email alerts for fraud
            <input
              type="checkbox"
              checked={!!settings.notifications?.emailAlertsForFraud}
              readOnly
            />
          </label>

          <label className="flex justify-between">
            SLA breach notifications
            <input
              type="checkbox"
              checked={!!settings.notifications?.slaBreachNotifications}
              readOnly
            />
          </label>

          <label className="flex justify-between">
            Admin escalation alerts
            <input
              type="checkbox"
              checked={!!settings.notifications?.adminEscalationAlerts}
              readOnly
            />
          </label>
        </Section>

        <Section icon={<Bell />} title="Notifications">
          <label className="flex justify-between">
            Email alerts for fraud
            <input
              type="checkbox"
              checked={settings.notifications.emailAlertsForFraud}
              readOnly
            />
          </label>

          <label className="flex justify-between">
            SLA breach notifications
            <input
              type="checkbox"
              checked={settings.notifications.slaBreachNotifications}
              readOnly
            />
          </label>

          <label className="flex justify-between">
            Admin escalation alerts
            <input
              type="checkbox"
              checked={settings.notifications.adminEscalationAlerts}
              readOnly
            />
          </label>
        </Section>
        <Section icon={<AlertTriangle />} title="Fraud Severity Rules">
          <label className="flex justify-between">
            High Severity Threshold
            <input
              type="number"
              value={settings.fraudSeverity.highSeverityThreshold}
              readOnly
              className="border px-2 w-24"
            />
          </label>

          <label className="flex justify-between">
            Suspend on repeated high risk
            <input
              type="checkbox"
              checked={settings.fraudSeverity.suspendOnRepeatedHighRisk}
              readOnly
            />
          </label>
        </Section>


        {/* FRAUD */}
        <Section icon={<AlertTriangle />} title="Fraud & Trust Controls">
          <label className="flex justify-between">
            Auto-Lock Severity
            <select
              value={settings.fraud.autoLockSeverity}
              onChange={e =>
                update("fraud.autoLockSeverity", e.target.value)
              }
              className="border rounded px-2"
            >
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <label className="flex justify-between">
            High-Risk Chats Before Suspension
            <input
              type="number"
              value={settings.fraud.maxHighRiskChats}
              onChange={e =>
                update("fraud.maxHighRiskChats", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.fraud.suspendOnRepeat}
              onChange={e =>
                update("fraud.suspendOnRepeat", e.target.checked)
              }
            />
            Auto-suspend on repeated fraud
          </label>
        </Section>

        {/* SLA */}
        <Section icon={<Clock />} title="SLA Configuration">
          <label className="flex justify-between">
            Chat Response (minutes)
            <input
              type="number"
              value={settings.sla.chatResponseMinutes}
              onChange={e =>
                update("sla.chatResponseMinutes", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>

          <label className="flex justify-between">
            Ticket Resolution (hours)
            <input
              type="number"
              value={settings.sla.ticketResolutionHours}
              onChange={e =>
                update("sla.ticketResolutionHours", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>
        </Section>

        {/* ROLES */}
        <Section icon={<Users />} title="Role Permissions">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.roles.merchantCanEscalate}
              onChange={e =>
                update("roles.merchantCanEscalate", e.target.checked)
              }
            />
            Merchants can escalate chats
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.roles.cashierCanFlag}
              onChange={e =>
                update("roles.cashierCanFlag", e.target.checked)
              }
            />
            Cashiers can flag fraud
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.roles.userCanReport}
              onChange={e =>
                update("roles.userCanReport", e.target.checked)
              }
            />
            Users can report abuse
          </label>
        </Section>

        {/* SYSTEM */}
        <Section icon={<Shield />} title="System & Compliance">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.system.maintenanceMode}
              onChange={e =>
                update("system.maintenanceMode", e.target.checked)
              }
            />
            Maintenance Mode
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.system.auditLogsEnabled}
              onChange={e =>
                update("system.auditLogsEnabled", e.target.checked)
              }
            />
            Enable Audit Logs
          </label>

          <label className="flex justify-between">
            Data Retention (days)
            <input
              type="number"
              value={settings.system.dataRetentionDays}
              onChange={e =>
                update("system.dataRetentionDays", Number(e.target.value))
              }
              className="border rounded px-2 w-24"
            />
          </label>
        </Section>
        {isDirty && (
          <div className="bg-yellow-50 border rounded p-4">
            <label className="block text-sm font-medium">
              Reason for change (required for critical settings)
            </label>
            <textarea
              value={changeReason}
              onChange={e => setChangeReason(e.target.value)}
              className="w-full border rounded p-2 mt-1"
            />
          </div>
        )}
      </div>
    </div>
  );
}
