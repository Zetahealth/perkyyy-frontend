// merchant/ApproveStamps.jsx
import React, { useState } from "react";

const ApproveStamps = () => {
  const [requests, setRequests] = useState([
    { id: 1, user: "alice@example.com", program: "Coffee Card", status: "PENDING" },
    { id: 2, user: "bob@example.com", program: "Bakery Card", status: "PENDING" },
  ]);

  const handleApprove = (id) => {
    const updated = requests.map((r) =>
      r.id === id ? { ...r, status: "APPROVED" } : r
    );
    setRequests(updated);
  };

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">Approve Stamp Requests</h1>
      <div className="space-y-4">
        {requests.map((r) => (
          <div
            key={r.id}
            className="flex justify-between items-center bg-white p-4 shadow rounded"
          >
            <div>
              <p className="font-semibold">{r.user}</p>
              <p className="text-sm text-gray-500">{r.program}</p>
              <p
                className={`text-xs ${
                  r.status === "APPROVED" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {r.status}
              </p>
            </div>
            {r.status === "PENDING" && (
              <button
                onClick={() => handleApprove(r.id)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Approve
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApproveStamps;
