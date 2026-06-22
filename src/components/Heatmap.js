import React, { useState } from "react";

export default function RevenueHeatmap({ series = [], onDaySelect }) {
  const [hoverData, setHoverData] = useState(null);

  const safeSeries = Array.isArray(series)
    ? series.map(d => ({
        date: d.date,
        revenue: Number(d.revenue ?? d.value ?? 0),
        users: Number(d.users ?? 0),
        merchants: Number(d.merchants ?? 0),
      }))
    : [];

  const weeks = [];
  for (let i = 0; i < safeSeries.length; i += 7) {
    weeks.push(safeSeries.slice(i, i + 7));
  }

  const maxRevenue = Math.max(1, ...safeSeries.map(s => s.revenue));

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm mb-6 relative">
      <h3 className="text-lg font-semibold mb-4">
        Daily Revenue Heatmap (Last 30 Days)
      </h3>

      <div className="grid grid-cols-7 mb-2 text-md pl-3 font-medium text-gray-500">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="space-y-3">
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-2 p-2 bg-gray-50 border">
            {week.map(day => {
              const ratio = day.revenue / maxRevenue;
              const alpha = (0.15 + ratio * 0.85).toFixed(2);

              const bgColor =
                day.revenue === 0
                  ? "bg-gray-200"
                  : `bg-[rgba(236,49,134,${alpha})]`;

              return (
                <div
                  key={day.date}
                  onMouseEnter={(e) =>
                    setHoverData({
                      x: e.clientX,
                      y: e.clientY,
                      ...day,
                    })
                  }
                  onMouseLeave={() => setHoverData(null)}
                  onClick={() => onDaySelect?.(day.date)}
                  className={`p-2 rounded text-xs cursor-pointer transition border
                    hover:scale-110 hover:ring-2 hover:ring-[#EC3186] ${bgColor}`}
                >
                  <div className="font-medium">{day.date}</div>
                  <div className="text-gray-800">
                    ₹{day.revenue.toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {hoverData && (
        <div
          className="fixed px-3 py-2 bg-black text-white text-xs rounded-lg z-50"
          style={{ top: hoverData.y + 12, left: hoverData.x + 12 }}
        >
          <div className="font-bold">{hoverData.date}</div>
          <div>
            Revenue: ₹{Number(hoverData.revenue).toLocaleString()}
          </div>
          <div>Users: {hoverData.users}</div>
          <div>Merchants: {hoverData.merchants}</div>
        </div>
      )}
    </div>
  );
}
