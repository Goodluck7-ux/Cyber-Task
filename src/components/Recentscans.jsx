"use client";

import { useEffect, useState } from "react";

export default function RecentScans() {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/scans");
      const json = await res.json();
      setScans(json.scans);
    }

    fetchData();

    // 🔁 Auto refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>Recent Scans</h3>

      {scans.length === 0 ? (
        <Skeleton />
      ) : (
        scans.map((scan, i) => (
          <div key={i} style={itemStyle}>
            <div>
              <p style={{ color: "white" }}>{scan.name}</p>
              <p style={subText}>
                {scan.type}
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <p style={{ color: getColor(scan.score) }}>
                {scan.score}
              </p>
              <p style={subText}>{scan.issues} issues</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function getColor(score) {
  if (score > 85) return "#22c55e";
  if (score > 70) return "#facc15";
  return "#ef4444";
}

// 💎 Skeleton loader
function Skeleton() {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <div key={i} style={itemStyle}>
          <div>
            <div style={skeletonLine}></div>
            <div style={{ ...skeletonLine, width: "60%" }}></div>
          </div>
        </div>
      ))}
    </>
  );
}

const cardStyle = {
  background: "#0B1220",
  padding: 20,
  borderRadius: 16,
  height: 320,
};

const titleStyle = {
  color: "white",
  marginBottom: 20,
};

const itemStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: 12,
  marginBottom: 10,
  background: "#111827",
  borderRadius: 10,
};

const subText = {
  color: "#6b7280",
  fontSize: 12,
};

const skeletonLine = {
  width: "120px",
  height: "10px",
  background: "#1f2937",
  marginBottom: "6px",
  borderRadius: "4px",
};