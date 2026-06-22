import api from "../utils/api";

/**
 * 🖥️ SYSTEM HEALTH API SERVICE
 * Covers system health, CPU, background jobs, incidents,
 * security events, SLA, DB latency, API latency
 */

const systemHealthService = {

    /* ======================================================
       🩺 SYSTEM HEALTH
    ====================================================== */

    // 📊 System health summary
    getSystemHealthSummary: async () => {
        try {
            console.log("📡 SystemHealth | Fetching summary");
            const res = await api.get("/api/v1/system_health/summary");
            console.log("✅ SystemHealth | Summary success", res);
            return res;
        } catch (error) {
            console.error("❌ SystemHealth | Summary failed", error);
            throw error;
        }
    },

    // 📋 All system health records
    getSystemHealthList: async () => {
        try {
            console.log("📡 SystemHealth | Fetching list");
            const res = await api.get("/api/v1/system_health");
            console.log("✅ SystemHealth | List success", res);
            return res;
        } catch (error) {
            console.error("❌ SystemHealth | List failed", error);
            throw error;
        }
    },

    // ➕ Create system health record
    createSystemHealth: async (payload) => {
        try {
            console.log("📡 SystemHealth | Creating record", payload);
            const res = await api.post("/api/v1/system_health", payload);
            console.log("✅ SystemHealth | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ SystemHealth | Create failed", error);
            throw error;
        }
    },

    // ✏️ Update system health
    updateSystemHealth: async (id, payload) => {
        try {
            console.log(`📡 SystemHealth | Updating ID ${id}`, payload);
            const res = await api.put(`/api/v1/system_health/${id}`, payload);
            console.log("✅ SystemHealth | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ SystemHealth | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    // 🗑 Delete system health
    deleteSystemHealth: async (id) => {
        try {
            console.log(`📡 SystemHealth | Deleting ID ${id}`);
            const res = await api.delete(`/api/v1/system_health/${id}`);
            console.log("✅ SystemHealth | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ SystemHealth | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /* ======================================================
       🧠 CPU METRICS
    ====================================================== */

    getCpuMetrics: async () => {
        try {
            console.log("📡 CPU | Fetching metrics");
            const res = await api.get("/api/v1/cpu_metrics");
            console.log("✅ CPU | Metrics success", res);
            return res;
        } catch (error) {
            console.error("❌ CPU | Metrics failed", error);
            throw error;
        }
    },

    createCpuMetric: async (payload) => {
        try {
            console.log("📡 CPU | Creating metric", payload);
            const res = await api.post("/api/v1/cpu_metrics", payload);
            console.log("✅ CPU | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ CPU | Create failed", error);
            throw error;
        }
    },

    updateCpuMetric: async (id, payload) => {
        try {
            console.log(`📡 CPU | Updating ID ${id}`, payload);
            const res = await api.put(`/api/v1/cpu_metrics/${id}`, payload);
            console.log("✅ CPU | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ CPU | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteCpuMetric: async (id) => {
        try {
            console.log(`📡 CPU | Deleting ID ${id}`);
            const res = await api.delete(`/api/v1/cpu_metrics/${id}`);
            console.log("✅ CPU | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ CPU | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /* ======================================================
   🌐 API LATENCY METRICS
====================================================== */

    getApiLatencyMetrics: async () => {
        try {
            console.log("📡 API Latency | Fetching metrics");
            const res = await api.get("/api/v1/api_latency_metrics");
            console.log("✅ API Latency | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ API Latency | Fetch failed", error);
            throw error;
        }
    },

    getApiLatencyMetric: async (id) => {
        try {
            console.log(`📡 API Latency | Fetching ID ${id}`);
            const res = await api.get(`/api/v1/api_latency_metrics/${id}`);
            console.log("✅ API Latency | Fetch success", res);
            return res;
        } catch (error) {
            console.error(`❌ API Latency | Fetch failed (ID ${id})`, error);
            throw error;
        }
    },

    createApiLatencyMetric: async (payload) => {
        try {
            console.log("📡 API Latency | Creating metric", payload);
            const res = await api.post("/api/v1/api_latency_metrics", payload);
            console.log("✅ API Latency | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ API Latency | Create failed", error);
            throw error;
        }
    },

    updateApiLatencyMetric: async (id, payload) => {
        try {
            console.log(`📡 API Latency | Updating ID ${id}`, payload);
            const res = await api.put(
                `/api/v1/api_latency_metrics/${id}`,
                payload
            );
            console.log("✅ API Latency | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ API Latency | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteApiLatencyMetric: async (id) => {
        try {
            console.log(`📡 API Latency | Deleting ID ${id}`);
            const res = await api.delete(
                `/api/v1/api_latency_metrics/${id}`
            );
            console.log("✅ API Latency | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ API Latency | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /* ======================================================
     🗄️ DATABASE LATENCY METRICS
  ====================================================== */

    getDatabaseLatencyMetrics: async () => {
        try {
            console.log("📡 DB Latency | Fetching metrics");
            const res = await api.get("/api/v1/database_latency_metrics");
            console.log("✅ DB Latency | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ DB Latency | Fetch failed", error);
            throw error;
        }
    },

    getDatabaseLatencyMetric: async (id) => {
        try {
            console.log(`📡 DB Latency | Fetching ID ${id}`);
            const res = await api.get(`/api/v1/database_latency_metrics/${id}`);
            console.log("✅ DB Latency | Fetch success", res);
            return res;
        } catch (error) {
            console.error(`❌ DB Latency | Fetch failed (ID ${id})`, error);
            throw error;
        }
    },

    createDatabaseLatencyMetric: async (payload) => {
        try {
            console.log("📡 DB Latency | Creating metric", payload);
            const res = await api.post("/api/v1/database_latency_metrics", payload);
            console.log("✅ DB Latency | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ DB Latency | Create failed", error);
            throw error;
        }
    },

    updateDatabaseLatencyMetric: async (id, payload) => {
        try {
            console.log(`📡 DB Latency | Updating ID ${id}`, payload);
            const res = await api.put(
                `/api/v1/database_latency_metrics/${id}`,
                payload
            );
            console.log("✅ DB Latency | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ DB Latency | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteDatabaseLatencyMetric: async (id) => {
        try {
            console.log(`📡 DB Latency | Deleting ID ${id}`);
            const res = await api.delete(
                `/api/v1/database_latency_metrics/${id}`
            );
            console.log("✅ DB Latency | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ DB Latency | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /**
     * 📊 SLA METRICS API SERVICE
     */

    // 📥 Get all SLA metrics
    getSlaMetrics: async () => {
        try {
            console.log("📊 SLA | Fetching SLA metrics");
            const res = await api.get("/api/v1/sla_metrics");
            console.log("✅ SLA | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ SLA | Fetch failed", error);
            throw error;
        }
    },

    // 🔍 Get single SLA metric
    getSlaMetric: async (id) => {
        try {
            console.log(`📊 SLA | Fetching SLA metric ID: ${id}`);
            const res = await api.get(`/api/v1/sla_metrics/${id}`);
            console.log("✅ SLA | Fetch single success", res);
            return res;
        } catch (error) {
            console.error(`❌ SLA | Fetch single failed (ID: ${id})`, error);
            throw error;
        }
    },

    // ➕ Create SLA metric
    createSlaMetric: async (payload) => {
        try {
            console.log("📊 SLA | Creating SLA metric", payload);
            const res = await api.post("/api/v1/sla_metrics", payload);
            console.log("✅ SLA | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ SLA | Create failed", error);
            throw error;
        }
    },

    // ✏️ Update SLA metric
    updateSlaMetric: async (id, payload) => {
        try {
            console.log(`📊 SLA | Updating SLA metric ID: ${id}`, payload);
            const res = await api.put(`/api/v1/sla_metrics/${id}`, payload);
            console.log("✅ SLA | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ SLA | Update failed (ID: ${id})`, error);
            throw error;
        }
    },

    // 🗑️ Delete SLA metric
    deleteSlaMetric: async (id) => {
        try {
            console.log(`📊 SLA | Deleting SLA metric ID: ${id}`);
            const res = await api.delete(`/api/v1/sla_metrics/${id}`);
            console.log("✅ SLA | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ SLA | Delete failed (ID: ${id})`, error);
            throw error;
        }
    },



    /* ======================================================
       ⚙️ BACKGROUND JOBS
    ====================================================== */

    getBackgroundJobs: async () => {
        try {
            console.log("📡 Jobs | Fetching background jobs");
            const res = await api.get("/api/v1/background_jobs");
            console.log("✅ Jobs | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ Jobs | Fetch failed", error);
            throw error;
        }
    },

    createBackgroundJob: async (payload) => {
        try {
            console.log("📡 Jobs | Creating job", payload);
            const res = await api.post("/api/v1/background_jobs", payload);
            console.log("✅ Jobs | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ Jobs | Create failed", error);
            throw error;
        }
    },

    updateBackgroundJob: async (id, payload) => {
        try {
            console.log(`📡 Jobs | Updating ID ${id}`, payload);
            const res = await api.put(`/api/v1/background_jobs/${id}`, payload);
            console.log("✅ Jobs | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ Jobs | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteBackgroundJob: async (id) => {
        try {
            console.log(`📡 Jobs | Deleting ID ${id}`);
            const res = await api.delete(`/api/v1/background_jobs/${id}`);
            console.log("✅ Jobs | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ Jobs | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /* ======================================================
      🔐 SECURITY EVENTS
   ====================================================== */

    getSecurityEvents: async () => {
        try {
            console.log("📡 Security | Fetching events");
            const res = await api.get("/api/v1/security_events");
            console.log("✅ Security | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ Security | Fetch failed", error);
            throw error;
        }
    },

    getSecurityEvent: async (id) => {
        try {
            console.log(`📡 Security | Fetching ID ${id}`);
            const res = await api.get(`/api/v1/security_events/${id}`);
            console.log("✅ Security | Fetch success", res);
            return res;
        } catch (error) {
            console.error(`❌ Security | Fetch failed (ID ${id})`, error);
            throw error;
        }
    },

    createSecurityEvent: async (payload) => {
        try {
            console.log("📡 Security | Creating event", payload);
            const res = await api.post("/api/v1/security_events", payload);
            console.log("✅ Security | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ Security | Create failed", error);
            throw error;
        }
    },

    updateSecurityEvent: async (id, payload) => {
        try {
            console.log(`📡 Security | Updating ID ${id}`, payload);
            const res = await api.put(`/api/v1/security_events/${id}`, payload);
            console.log("✅ Security | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ Security | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteSecurityEvent: async (id) => {
        try {
            console.log(`📡 Security | Deleting ID ${id}`);
            const res = await api.delete(`/api/v1/security_events/${id}`);
            console.log("✅ Security | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ Security | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

    /* ======================================================
       🚨 INCIDENTS
    ====================================================== */

    getIncidents: async () => {
        try {
            console.log("📡 Incident | Fetching incidents");
            const res = await api.get("/api/v1/incidents");
            console.log("✅ Incident | Fetch success", res);
            return res;
        } catch (error) {
            console.error("❌ Incident | Fetch failed", error);
            throw error;
        }
    },

    createIncident: async (payload) => {
        try {
            console.log("📡 Incident | Creating incident", payload);
            const res = await api.post("/api/v1/incidents", payload);
            console.log("✅ Incident | Create success", res);
            return res;
        } catch (error) {
            console.error("❌ Incident | Create failed", error);
            throw error;
        }
    },

    updateIncident: async (id, payload) => {
        try {
            console.log(`📡 Incident | Updating ID ${id}`, payload);
            const res = await api.put(`/api/v1/incidents/${id}`, payload);
            console.log("✅ Incident | Update success", res);
            return res;
        } catch (error) {
            console.error(`❌ Incident | Update failed (ID ${id})`, error);
            throw error;
        }
    },

    deleteIncident: async (id) => {
        try {
            console.log(`📡 Incident | Deleting ID ${id}`);
            const res = await api.delete(`/api/v1/incidents/${id}`);
            console.log("✅ Incident | Delete success", res);
            return res;
        } catch (error) {
            console.error(`❌ Incident | Delete failed (ID ${id})`, error);
            throw error;
        }
    },

};

export default systemHealthService;
