import api from "../utils/api";

/**
 * 🛠️ JOB MONITORING SERVICE
 * Centralized API layer for system jobs, workers & analytics
 */

const jobMonitorService = {

  /* ============================
     📊 SYSTEM ANALYTICS
  ============================ */

  getSystemAnalytics: async () => {
    console.log("📡 [getSystemAnalytics] Request started");
    try {
      const res = await api.get("/api/v1/system_analytics");
      console.log("✅ [getSystemAnalytics] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getSystemAnalytics] Failed", err?.response || err);
      throw err;
    }
  },

  /* ============================
     ⚙️ SYSTEM JOBS
  ============================ */

  getJobs: async (params = {}) => {
    console.log("📡 [getJobs] Request started", params);
    try {
      const res = await api.get("/api/v1/system_jobs", { params });
      console.log("✅ [getJobs] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getJobs] Failed", { params, error: err?.response || err });
      throw err;
    }
  },

  getJobById: async (id) => {
    console.log(`📡 [getJobById] Request started | id=${id}`);
    try {
      const res = await api.get(`/api/v1/system_jobs/${id}`);
      console.log("✅ [getJobById] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getJobById] Failed", err?.response || err);
      throw err;
    }
  },

  updateJob: async (id, payload) => {
    console.log("📡 [updateJob] Request started", { id, payload });
    try {
      const res = await api.put(`/api/v1/system_jobs/${id}`, payload);
      console.log("✅ [updateJob] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [updateJob] Failed", err?.response || err);
      throw err;
    }
  },

  createJob: async (payload) => {
    console.log("📡 [createJob] Request started", payload);
    try {
      const res = await api.post("/api/v1/system_jobs", payload);
      console.log("✅ [createJob] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [createJob] Failed", err?.response || err);
      throw err;
    }
  },

  /* ============================
     🖥️ WORKERS
  ============================ */

  getWorkers: async () => {
    console.log("📡 [getWorkers] Request started");
    try {
      const res = await api.get("/api/v1/workers");
      console.log("✅ [getWorkers] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getWorkers] Failed", err?.response || err);
      throw err;
    }
  },

  getWorkerById: async (id) => {
    console.log(`📡 [getWorkerById] Request started | id=${id}`);
    try {
      const res = await api.get(`/api/v1/workers/${id}`);
      console.log("✅ [getWorkerById] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getWorkerById] Failed", err?.response || err);
      throw err;
    }
  },

  createWorker: async (payload) => {
    console.log("📡 [createWorker] Request started", payload);
    try {
      const res = await api.post("/api/v1/workers", payload);
      console.log("✅ [createWorker] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [createWorker] Failed", err?.response || err);
      throw err;
    }
  },

  /* ============================
     📈 METRICS & RETRIES
  ============================ */

  getJobMetrics: async () => {
    console.log("📡 [getJobMetrics] Request started");
    try {
      const res = await api.get("/api/v1/job_metrics");
      console.log("✅ [getJobMetrics] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getJobMetrics] Failed", err?.response || err);
      throw err;
    }
  },

  getJobRetries: async () => {
    console.log("📡 [getJobRetries] Request started");
    try {
      const res = await api.get("/api/v1/job_retries");
      console.log("✅ [getJobRetries] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getJobRetries] Failed", err?.response || err);
      throw err;
    }
  },

  /* ============================
     🧾 LOGS
  ============================ */

  getLogs: async (params = {}) => {
    console.log("📡 [getLogs] Request started", params);
    try {
      const res = await api.get("/api/v1/logs", { params });
      console.log("✅ [getLogs] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getLogs] Failed", err?.response || err);
      throw err;
    }
  },

  getLogById: async (id) => {
    console.log(`📡 [getLogById] Request started | id=${id}`);
    try {
      const res = await api.get(`/api/v1/logs/${id}`);
      console.log("✅ [getLogById] Success", res);
      return res;
    } catch (err) {
      console.error("❌ [getLogById] Failed", err?.response || err);
      throw err;
    }
  },
};

export default jobMonitorService;
