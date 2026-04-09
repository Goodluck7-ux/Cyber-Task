"use client";
import React from "react";
import VulnerabilitiesTable from "./VulnerabilitiesTable";

const Dashboard = () => {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const [filter, setFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);

  const itemsPerPage = 3;

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/vulnerabilities");

        if (!res.ok) throw new Error("Failed to fetch");

        const result = await res.json();
        setData(result);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // FILTER
  const filteredData = data.filter((item) => {
    if (filter === "all") return true;
    return item.severity === filter || item.status === filter;
  });

  // PAGINATION
  const paginatedData = filteredData.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (error) {
    return <div className="text-red-400 p-6">Error: {error}</div>;
  }

  return (
    <div className="p-6 space-y-6 bg-[#0f172a] border border-white/10 rounded-2xl width-full">

      {/* FILTER BUTTONS */}
      <div className="flex gap-3">
        <button onClick={() => setFilter("all")} className="bg-gray-600 text-white p-2 border border-gray-100 rounded-md">All</button>
        <button onClick={() => setFilter("critical")} className="bg-gray-700 text-white p-2 border border-gray-100 rounded-md">Critical</button>
        <button onClick={() => setFilter("open")} className="bg-gray-800 text-white p-2 border border-gray-100 rounded-md">Open</button>
      </div>

      {/* TABLE */}
      <VulnerabilitiesTable data={paginatedData} loading={loading} />

      {/* PAGINATION */}
      <div className="flex gap-2">
        <button 
          onClick={() => setPage(page - 1)} 
          disabled={page === 1}
        className="bg-gray-700 text-white p-2 border border-gray-100 rounded-md">
          Prev
        </button>

        <button 
          onClick={() => setPage(page + 1)} 
          disabled={page * itemsPerPage >= filteredData.length}
        className="bg-gray-500 text-white p-2 border border-gray-100 rounded-md">
          Next
        </button>
      </div>

    </div>
  );
};

export default Dashboard;