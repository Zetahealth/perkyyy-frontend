import { Area, ComposedChart, ResponsiveContainer } from "recharts";
 function TopCard({ title, value, subtitle, icon, sparkData, bgClass }) {
  return (
    <div className={`p-4 rounded-xl shadow-sm ${bgClass}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-2xl font-bold mt-1">{value}</div>
          <div className="text-xs text-gray-400 mt-1">{subtitle}</div>
        </div>
        <div className="p-3 rounded-lg bg-white/70">
          {icon}
        </div>
      </div>

      {sparkData && (
        <div className="mt-3 h-10">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={sparkData}>
              <Area dataKey="revenue" stroke="rgba(0,0,0,0.4)" fill="rgba(0,0,0,0.08)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
