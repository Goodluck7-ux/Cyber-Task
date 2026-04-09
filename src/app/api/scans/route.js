export async function GET() {
  const now = new Date();

  const scans = [
    {
      name: "api.acmecorp.io",
      date: now.toISOString(),
      type: "security",
      score: Math.floor(Math.random() * 100),
      issues: Math.floor(Math.random() * 6),
    },
    {
      name: "dashboard.acmecorp.io",
      date: now.toISOString(),
      type: "performance",
      score: Math.floor(Math.random() * 100),
      issues: Math.floor(Math.random() * 4),
    },
    {
      name: "postgres://prod-db",
      date: "2026-03-21 11:30",
      type: "database",
      score: Math.floor(Math.random() * 100),
      issues: Math.floor(Math.random() * 4),
    },
  ];

  const chartData = Array.from({ length: 12 }).map((_, i) => ({
    time: `${i * 2}:00`,
    response: Math.floor(Math.random() * 200),
    latency: Math.floor(Math.random() * 40),
  }));

  return Response.json({ scans, chartData });
}