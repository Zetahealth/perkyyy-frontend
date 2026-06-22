import React from "react";
import {
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";

/* ======================================================
   STATUS ICON MAP
====================================================== */
const STATUS_ICON = {
  success: {
    icon: CheckCircle,
    color: "text-green-500",
  },
  failed: {
    icon: XCircle,
    color: "text-red-500",
  },
  running: {
    icon: Loader2,
    color: "text-blue-500 animate-spin",
  },
  pending: {
    icon: Clock,
    color: "text-gray-400",
  },
};

/* ======================================================
   JOB EXECUTION TIMELINE
====================================================== */
export default function JobExecutionTimeline({ timeline = [] }) {
  if (!timeline.length) {
    return (
      <div className="text-sm text-gray-500">
        No execution timeline available
      </div>
    );
  }

  return (
    <div className="relative pl-6">
      {/* Vertical Line */}
      <div className="absolute left-2 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700" />

      <div className="space-y-6">
        {timeline.map((item, idx) => {
          const Icon =
            STATUS_ICON[item.status]?.icon || Clock;
          const color =
            STATUS_ICON[item.status]?.color ||
            "text-gray-400";

          return (
            <div
              key={idx}
              className="relative flex gap-4 items-start"
            >
              {/* Icon */}
              <div className="relative z-10 bg-white dark:bg-gray-900 rounded-full">
                <Icon
                  size={18}
                  className={color}
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h4 className="font-medium text-sm">
                    {item.step}
                  </h4>
                  {item.duration && (
                    <span className="text-xs text-gray-500">
                      ({item.duration})
                    </span>
                  )}
                </div>

                <div className="text-xs text-gray-500 mt-1">
                  {item.timestamp}
                </div>

                {item.error && (
                  <div className="mt-2 text-xs text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                    {item.error}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
