import React, { useState, useEffect } from "react";
import { Undo2, Download, CheckCircle2 } from "lucide-react";

const MerchantBulkTransfer = () => {
  const [selectedProgram, setSelectedProgram] = useState("Rewards Program");
  const [users, setUsers] = useState([
    { id: "user123", points: "", status: "" },
    { id: "user789", points: "", status: "" },
  ]);
  const [status, setStatus] = useState("Idle");
  const [undoTimer, setUndoTimer] = useState(60);
  const [isUndoActive, setIsUndoActive] = useState(false);

  useEffect(() => {
    let timer;
    if (isUndoActive && undoTimer > 0) {
      timer = setTimeout(() => setUndoTimer((t) => t - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [isUndoActive, undoTimer]);

  const handlePointsChange = (index, value) => {
    const updated = [...users];
    updated[index].points = value;
    setUsers(updated);
  };

  const handleApplyPoints = (points) => {
    const updated = users.map((u) => ({ ...u, points }));
    setUsers(updated);
  };

  const handleBulkTransfer = () => {
    setStatus("Processing");
    setTimeout(() => {
      setStatus("Completed");
      const updated = users.map((u) => ({ ...u, status: "Transferred" }));
      setUsers(updated);
      setIsUndoActive(true);
      setUndoTimer(45);
    }, 1500);
  };

  const handleUndo = () => {
    setUsers(users.map((u) => ({ ...u, status: "", points: "" })));
    setStatus("Undone");
    setIsUndoActive(false);
  };

  const totalPoints = users.reduce(
    (sum, u) => sum + (parseInt(u.points) || 0),
    0
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Program-Specific Bulk Transfer
        </h2>
        <p className="text-gray-500 mb-8">
          Select a loyalty program to transfer points to eligible users.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side */}
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Select Loyalty Program
            </h3>
            <input
              type="text"
              placeholder="Search for a loyalty program..."
              className="w-full mb-4 border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex flex-wrap gap-3 mb-6">
              {["Rewards Program", "Cashback Program", "Referral Program", "Tiered Program"].map(
                (program) => (
                  <button
                    key={program}
                    onClick={() => setSelectedProgram(program)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                      selectedProgram === program
                        ? "bg-blue-50 text-blue-600 border-blue-500"
                        : "text-gray-600 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {program}
                  </button>
                )
              )}
            </div>

            <h3 className="text-gray-800 font-medium mb-3">
              Eligible Users ({selectedProgram})
            </h3>
            <div className="border rounded-xl">
              <div className="grid grid-cols-2 bg-gray-50 px-4 py-2 text-gray-600 text-sm font-medium border-b">
                <span>USER</span>
                <span>POINTS</span>
              </div>
              {users.map((user, i) => (
                <div
                  key={user.id}
                  className="grid grid-cols-2 items-center px-4 py-3 border-b last:border-none"
                >
                  <span className="text-gray-800">{user.id}</span>
                  <input
                    type="number"
                    placeholder="e.g., 50¢"
                    value={user.points}
                    onChange={(e) => handlePointsChange(i, e.target.value)}
                    className="border rounded-lg px-3 py-1.5 text-sm w-32"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              <input
                type="number"
                placeholder="Points for all selected users"
                id="pointsRule"
                className="border rounded-lg px-4 py-2 w-full text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleApplyPoints(e.target.value);
                }}
              />
              <button
                onClick={() =>
                  handleApplyPoints(
                    document.getElementById("pointsRule").value || ""
                  )
                }
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 rounded-lg"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-3">
              Transfer Progress
            </h3>
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-700 font-medium">Status:</span>
                <span
                  className={`font-semibold ${
                    status === "Completed"
                      ? "text-green-600"
                      : status === "Processing"
                      ? "text-blue-500"
                      : status === "Undone"
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  {status === "Completed" ? (
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Completed
                    </span>
                  ) : (
                    status
                  )}
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
                <div
                  className={`h-2.5 rounded-full ${
                    status === "Completed"
                      ? "bg-green-500 w-full"
                      : status === "Processing"
                      ? "bg-blue-400 w-2/3"
                      : "bg-gray-300 w-0"
                  }`}
                ></div>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Total Users: {users.length}</span>
                <span>Total Points: {totalPoints}</span>
              </div>

              {isUndoActive && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">
                      Undo Transfer <br />
                      <span className="text-xs text-gray-500">
                        Time remaining:{" "}
                        <span className="font-semibold text-gray-800">
                          00:{undoTimer < 10 ? `0${undoTimer}` : undoTimer}
                        </span>
                      </span>
                    </span>
                    <button
                      onClick={handleUndo}
                      className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-md hover:bg-yellow-200"
                    >
                      <Undo2 size={14} /> Undo
                    </button>
                  </div>
                </div>
              )}

              <div className="border-t pt-3">
                <table className="w-full text-sm text-gray-700">
                  <thead>
                    <tr className="text-gray-500">
                      <th className="text-left">USER ID</th>
                      <th className="text-right">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td className="text-right">
                          {u.status ? (
                            <span className="text-green-600">Transferred</span>
                          ) : (
                            "-"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button className="mt-4 flex items-center gap-2 text-gray-600 text-sm font-medium hover:text-blue-600">
                <Download size={16} /> Download Transfer Log
              </button>
            </div>

            <button
              onClick={handleBulkTransfer}
              disabled={status === "Processing"}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl w-full font-medium transition"
            >
              Initiate Bulk Transfer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantBulkTransfer;
