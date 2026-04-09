import React from "react";

const severityColors = {
  low: "bg-green-500/10 text-green-400",
  medium: "bg-yellow-500/10 text-yellow-400",
  high: "bg-orange-500/10 text-orange-400",
  critical: "bg-red-500/10 text-red-400",
};

const statusDot = {
  open: "bg-red-500",
  mitigated: "bg-green-500",
  "false-positive": "bg-gray-400",
};

const VulnerabilitiesTable = ({ data, loading }) => {

  if (loading) {
    return (
      <div className="bg-[#0f172a] p-6 rounded-2xl text-gray-400">
        Loading vulnerabilities...
      </div>
    );
  }

  return (
    <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 ">

      <h2 className="text-gray-400 text-sm mb-4 uppercase">
        Vulnerabilities Found
      </h2>

      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b border-white/10">
          <tr>
            <th className="pb-3 text-left">Type</th>
            <th className="pb-3 text-left">Severity</th>
            <th className="pb-3 text-left">Description</th>
            <th className="pb-3 text-left">Location</th>
            <th className="pb-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-b border-white/5">

              <td className="py-4">{item.type}</td>

              <td>
                <span className={`px-3 py-1 rounded-full text-xs capitalize ${severityColors[item.severity]}`}>
                  {item.severity}
                </span>
              </td>

              <td className="text-gray-400">
                {item.description}
              </td>

              <td className="text-gray-500 font-mono text-xs">
                {item.location}
              </td>

              <td>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${statusDot[item.status]}`}></span>
                  <span className="text-xs capitalize">{item.status}</span>
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default VulnerabilitiesTable;