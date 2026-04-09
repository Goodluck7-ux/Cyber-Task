"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
} from "recharts";

export default function Chart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/scans");
      const json = await res.json();
      setData(json.chartData);
    }

    fetchData();

    // 🔁 Auto refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>Response Time (24H)</h3>

      {data.length === 0 ? (
        <p style={{ color: "#6b7280" }}>Loading chart...</p>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#1f2a44" strokeDasharray="3 3" />

            <defs>
              <linearGradient id="colorResponse" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />

            <Tooltip contentStyle={tooltipStyle} />

            <Area
              type="monotone"
              dataKey="response"
              fill="url(#colorResponse)"
              stroke="none"
            />

            <Line type="monotone" dataKey="response" stroke="#22c55e" dot={false} />
            <Line type="monotone" dataKey="latency" stroke="#3b82f6" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

const cardStyle = {
  width: "100%",
  height: 320,
  background: "#0B1220",
  padding: 20,
  borderRadius: 16,
};

const titleStyle = {
  color: "white",
  marginBottom: 10,
};

const tooltipStyle = {
  backgroundColor: "#111827",
  border: "none",
  borderRadius: "8px",
  color: "white",
};