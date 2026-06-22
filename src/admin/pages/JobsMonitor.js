import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Cpu,
  Server,
  Play,
  Pause,
  XCircle,
  CheckCircle2,
} from "lucide-react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HC_more from "highcharts/highcharts-more";
import HC_heatmap from "highcharts/modules/heatmap";
import HC_exporting from "highcharts/modules/exporting";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import jobMonitorService from "../../services/jobMonitorService";

if (typeof HC_more === "function") HC_more(Highcharts);
if (typeof HC_heatmap === "function") HC_heatmap(Highcharts);
if (typeof HC_exporting === "function") HC_exporting(Highcharts);

const SLA_LIMIT = 120;
const STORAGE_KEY = "jobs_monitor_state";

/* =========================
   UI HELPERS (UNCHANGED)
========================= */

const StatusBadge = ({ status }) => {
  const map = {
    queued: "bg-gray-100 text-gray-700",
    running: "bg-blue-100 text-blue-700",
    success: "bg-green-100 text-green-700",
    failed: "bg-red-100 text-red-700",
    cancelled: "bg-orange-100 text-orange-700",
  };
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${map[status]}`}>
      {status}
    </span>
  );
};

const TopCard = ({ title, value, subtitle, icon, gradient, spark }) => (
  <div className={`bg-gradient-to-br p-5 rounded-xl text-white shadow ${gradient}`}>
    <div className="flex justify-between">
      <div>
        <p className="text-sm text-white/90">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="p-3 bg-white/20 rounded-xl">{icon}</div>
    </div>
    <p className="text-xs mt-2">{subtitle}</p>
    {spark && (
      <div className="mt-3 h-[60px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={spark.map(v => ({ v }))}>
            <Area dataKey="v" stroke="#fff" fill="#ffffff40" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )}
  </div>
);

/* =========================
   MAIN PAGE
========================= */

export default function JobsMonitorHeavy() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState(saved.filters || { q: "", status: "", type: "" });
  const [page, setPage] = useState(saved.page || 1);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===== NEW STATE =====
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobLogs, setJobLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);

  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState(null);

  const [showCreateJob, setShowCreateJob] = useState(false);
  const [showCreateWorker, setShowCreateWorker] = useState(false);

  const [systemAnalytics, setSystemAnalytics] = useState(null);
  const [jobMetrics, setJobMetrics] = useState(null);
  const [jobRetries, setJobRetries] = useState(null);


  /* =========================
     FETCH + NORMALIZE JOBS
  ========================= */

  const fetchJobs = async () => {
    console.log("📡 fetchJobs called with filters:", filters);

    try {
      setLoading(true);

      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v)
      );

      console.log("➡️ fetchJobs params:", params);

      const res = await jobMonitorService.getJobs(params);

      console.log("✅ fetchJobs raw response:", res.data);

      const normalized = (res.data?.data || []).map(j => ({
        id: j.id,
        name: j.name,
        type: j.job_type,
        status: j.status,
        retries: j.retries ?? 0,
        retrySuccess: j.retry_success ?? false,
        startedAt: j.created_at,
        duration: j.duration_seconds,
        worker: j.worker_id,
        progress: j.progress ?? (j.status === "running" ? 10 : 100),
      }));

      console.log("🧩 fetchJobs normalized jobs:", normalized);

      setJobs(normalized);
    } catch (err) {
      console.error("❌ fetchJobs failed:", err);
    } finally {
      setLoading(false);
      console.log("🔚 fetchJobs finished");
    }
  };

  useEffect(() => {
    console.log("🔁 filters changed → refetch jobs", filters);
    fetchJobs();
  }, [filters]);


  // ===== ANALYTICS =====
useEffect(() => {
  console.log("📊 Analytics useEffect triggered");

  jobMonitorService.getSystemAnalytics()
    .then(res => {
      console.log("✅ systemAnalytics raw:", res);
      setSystemAnalytics(res.data); // ✅ correct
    })
    .catch(console.error);

  jobMonitorService.getJobMetrics()
    .then(res => {
      console.log("✅ jobMetrics raw:", res);
      setJobMetrics(res.data); // ✅ correct
    })
    .catch(console.error);

  jobMonitorService.getJobRetries()
    .then(res => {
      console.log("✅ jobRetries raw:", res);
      setJobRetries(res.data); // ✅ correct
    })
    .catch(console.error);

jobMonitorService.getWorkers()
  .then(res => {
    console.log("✅ workers raw:", res.data);
    setWorkers(Array.isArray(res) ? res: []);
  })
  .catch(err => {
    console.error("❌ getWorkers failed", err);
    setWorkers([]);
  });

}, []);

  useEffect(() => {
    console.log("⏱️ autoRefresh changed:", autoRefresh);

    if (!autoRefresh) return;

    const t = setInterval(() => {
      console.log("🔄 autoRefresh tick → fetchJobs()");
      fetchJobs();
    }, 5000);

    return () => {
      console.log("🛑 autoRefresh stopped");
      clearInterval(t);
    };
  }, [autoRefresh, filters]);


  /* =========================
     FILTERING (UNCHANGED)
  ========================= */
  const filtered = useMemo(() => {
    console.log("🔍 filtering jobs", { jobs, filters });

    const q = filters.q.toLowerCase();
    const result = jobs.filter(j => {
      if (filters.status && j.status !== filters.status) return false;
      if (filters.type && j.type !== filters.type) return false;
      if (q && !(j.id.toLowerCase().includes(q) || j.name.toLowerCase().includes(q))) return false;
      return true;
    });

    console.log("✅ filtered jobs:", result);
    return result;
  }, [jobs, filters]);


  /* =========================
     KPIs (UNCHANGED)
  ========================= */
  const sparkData = useMemo(() => ({
    total: Array.from({ length: 7 }).map(() => Math.random() * 100),
    running: Array.from({ length: 7 }).map(() => Math.random() * 20),
    failed: Array.from({ length: 7 }).map(() => Math.random() * 10),
    sla: Array.from({ length: 7 }).map(() => Math.random() * 6),
    retry: Array.from({ length: 7 }).map(() => Math.random() * 100),
  }), []);

  const kpis = useMemo(() => {
    const data = {
      total: systemAnalytics?.total_jobs ?? jobs.length,
      running: systemAnalytics?.running_jobs ?? jobs.filter(j => j.status === "running").length,
      failed: systemAnalytics?.failed_jobs ?? jobs.filter(j => j.status === "failed").length,
      retrySuccess: systemAnalytics?.retry_success ?? 0,
    };

    console.log("📊 KPI calculated:", data);
    return data;
  }, [jobs, systemAnalytics]);



  /* =========================
   CHART OPTIONS (RESTORED)
   UI ONLY – BACKEND SAFE
========================= */

  const throughputOpts = {
    chart: { type: "spline", height: 300 },
    title: { text: "Job Throughput (jobs/min)" },
    series: [{
      name: "Jobs",
      data: jobMetrics?.throughput ?? []
    }],
    credits: { enabled: false },
  };

  const latencyOpts = {
    chart: { type: "areaspline", height: 300 },
    title: { text: "Latency (avg vs p95)" },
    series: [
      { name: "Avg", data: jobMetrics?.avg_latency ?? [] },
      { name: "p95", data: jobMetrics?.p95_latency ?? [] }
    ],
    credits: { enabled: false },
  };

  const heatmapOpts = useMemo(() => {
    console.log("🔥 heatmapOpts recalculated, workers:", workers);

    if (!workers || workers.length === 0) {
      console.warn("⚠️ No workers → empty heatmap");
      return {
        chart: { type: "heatmap", height: 360 },
        title: { text: "Worker / Node Health" },
        series: [],
        credits: { enabled: false },
      };
    }

    const metrics = ["CPU", "Memory", "Queue", "Errors"];
    const data = [];

    workers.forEach((w, rowIndex) => {
      console.log("👷 worker metrics:", w);

      data.push([0, rowIndex, Math.min(w.cpu, 100)]);
      data.push([1, rowIndex, Math.min(w.memory, 100)]);
      data.push([2, rowIndex, Math.min(w.queue * 5, 100)]);
      data.push([3, rowIndex, Math.min(w.error_count * 25, 100)]);
    });

    console.log("🟦 heatmap data matrix:", data);

    return {
      chart: { type: "heatmap", height: 360 },
      title: { text: "Worker / Node Health" },
      xAxis: { categories: metrics },
      yAxis: { categories: workers.map(w => w.name), title: null },
      colorAxis: { min: 0, max: 100 },
      series: [{ name: "Utilization", data }],
      credits: { enabled: false },
    };
  }, [workers]);



  const jobTypePieOpts = {
    chart: { type: "pie", height: 360 },
    title: { text: "Job Type Distribution" },
    series: [
      {
        data: Object.entries(
          jobs.reduce((a, j) => {
            a[j.type] = (a[j.type] || 0) + 1;
            return a;
          }, {})
        ).map(([k, v]) => ({ name: k, y: v })),
      },
    ],
    credits: { enabled: false },
  };

  /* =========================
     BULK ACTIONS (API)
  ========================= */
  const bulkRetry = async () => {
    console.log("🔁 bulkRetry called:", selectedIds);

    await Promise.all(
      selectedIds.map(id => {
        console.log("↩️ retry job:", id);
        return jobMonitorService.updateJob(id, { status: "running", progress: 0 });
      })
    );

    setSelectedIds([]);
    fetchJobs();
  };

  const bulkCancel = async () => {
    console.log("⛔ bulkCancel called:", selectedIds);

    await Promise.all(
      selectedIds.map(id => {
        console.log("🚫 cancel job:", id);
        return jobMonitorService.updateJob(id, { status: "cancelled" });
      })
    );

    setSelectedIds([]);
    fetchJobs();
  };

  const openLogs = async (jobId) => {
    console.log("📜 openLogs for job:", jobId);

    const res = await jobMonitorService.getLogs({ system_job_id: jobId });

    console.log("✅ logs response:", res.data);

    setJobLogs(res.data.data);
  };


  /* =========================
     PAGINATION (UNCHANGED)
  ========================= */

  const perPage = 10;
  const pages = Math.ceil(filtered.length / perPage);
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  /* =========================
     RENDER (UNCHANGED UI)
  ========================= */

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold flex gap-2 items-center">
            <Activity className="text-indigo-600" /> Jobs Monitor — System Analytics
          </h2>
          <p className="text-sm text-gray-500">Throughput, latency, SLA, retries, workers.</p>
        </div>
        <button onClick={() => setAutoRefresh(a => !a)} className="px-3 py-2 border rounded flex gap-1">
          {autoRefresh ? <Pause size={14} /> : <Play size={14} />} Auto-refresh
        </button>
        <button onClick={() => setShowCreateJob(true)}>Create Job</button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TopCard title="Total Jobs" value={kpis.total} subtitle="All" icon={<Server />} gradient="from-[#6366F1] to-[#818CF8]" spark={sparkData.total} />
        <TopCard title="Running" value={kpis.running} subtitle="Active" icon={<Cpu />} gradient="from-[#0EA5E9] to-[#38BDF8]" spark={sparkData.running} />
        <TopCard title="Failures" value={kpis.failed} subtitle="Errors" icon={<XCircle />} gradient="from-[#EF4444] to-[#F87171]" spark={sparkData.failed} />
        {/* <TopCard title="SLA Breaches" value={kpis.slaBreaches} subtitle={`>${SLA_LIMIT}s`} icon={<AlertTriangle />} gradient="from-[#F59E0B] to-[#FBBF24]" spark={sparkData.sla} /> */}
        <TopCard title="Retry Success %" value={`${kpis.retrySuccess}%`} subtitle="Recovery" icon={<CheckCircle2 />} gradient="from-[#10B981] to-[#34D399]" spark={sparkData.retry} />
      </div>

      {/* ORIGINAL CHARTS (RESTORED) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow border">
          <HighchartsReact highcharts={Highcharts} options={throughputOpts} />
        </div>
        <div className="bg-white p-5 rounded-xl shadow border">
          <HighchartsReact highcharts={Highcharts} options={latencyOpts} />
        </div>
        <div className="bg-white p-5 rounded-xl shadow border">
          <HighchartsReact highcharts={Highcharts} options={heatmapOpts} />
        </div>

        {/* ADDED PIE */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <HighchartsReact highcharts={Highcharts} options={jobTypePieOpts} />
        </div>
      </div>



      {/* BULK ACTION BAR */}
      {selectedIds.length > 0 && (
        <div className="bg-indigo-50 p-3 rounded flex gap-2">
          <button onClick={bulkRetry} className="px-3 py-1 bg-green-600 text-white rounded">Retry Selected</button>
          <button onClick={bulkCancel} className="px-3 py-1 bg-red-600 text-white rounded">Cancel Selected</button>
          <span className="ml-auto text-sm text-gray-600">{selectedIds.length} selected</span>
        </div>
      )}

      <div className="bg-white p-4 rounded border">
        <h3 className="font-bold mb-2">Workers</h3>
        {workers.map(w => (
          <div
            key={w.id}
            className="cursor-pointer text-sm"
            onClick={async () => {
              const r = await jobMonitorService.getWorkerById(w.id);
              setSelectedWorker(r.data.data);
            }}
          >
            {w.name} — CPU {w.cpu}%
          </div>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-white border rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-xs uppercase">
            <tr>
              <th className="px-3">
                <input
                  type="checkbox"
                  onChange={e =>
                    setSelectedIds(e.target.checked ? slice.map(j => j.id) : [])
                  }
                />
              </th>
              <th className="px-4 py-3">Job</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Worker</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Progress</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {!loading && slice.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-10 text-gray-500">
                  No jobs found
                </td>
              </tr>
            )}

            {slice.map(j => (
              <tr key={j.id} className="border-t"
                onClick={() => {
                  jobMonitorService.getJobById(j.id)
                    .then(res => setSelectedJob(res.data.data));
                }}
              >
                <td className="px-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(j.id)}
                    onChange={() =>
                      setSelectedIds(s =>
                        s.includes(j.id)
                          ? s.filter(x => x !== j.id)
                          : [...s, j.id]
                      )
                    }
                  />
                </td>

                <td className="px-4 py-3">
                  <div className="font-medium">{j.name}</div>
                  <div className="text-xs text-gray-500">{j.id}</div>
                </td>

                <td className="px-4 py-3">{j.type}</td>
                <td className="px-4 py-3">{j.worker}</td>
                <td className="px-4 py-3"><StatusBadge status={j.status} /></td>

                <td className="px-4 py-3">
                  {j.status === "running" ? (
                    <div className="w-full bg-gray-200 rounded h-2">
                      <div className="bg-blue-600 h-2 rounded" style={{ width: `${j.progress}%` }} />
                    </div>
                  ) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center px-4 py-3 text-sm">
          <span>Page {page} of {pages}</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 border rounded disabled:opacity-40">Prev</button>
            <button disabled={page === pages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 border rounded disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-[500px]">
            <h3 className="text-lg font-bold">{selectedJob.name}</h3>
            <pre className="text-xs mt-2">{JSON.stringify(selectedJob, null, 2)}</pre>
            <button onClick={() => setSelectedJob(null)} className="mt-4 px-3 py-1 border">
              Close
            </button>
          </div>
        </div>
      )}

      {jobLogs.length > 0 && (
        <div className="bg-white border rounded p-4">
          <h3 className="font-bold mb-2">Logs</h3>
          {jobLogs.map(l => (
            <div
              key={l.id}
              onClick={async () => {
                const r = await jobMonitorService.getLogById(l.id);
                setSelectedLog(r.data.data);
              }}
              className="text-sm cursor-pointer border-b py-1"
            >
              {l.level} — {l.message}
            </div>
          ))}
        </div>
      )}

      {showCreateJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded">
            <button
              onClick={() => {
                jobMonitorService.createJob({
                  name: "Manual Job",
                  job_type: "manual",
                  status: "queued"
                }).then(fetchJobs);
                setShowCreateJob(false);
              }}
            >
              Create
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
