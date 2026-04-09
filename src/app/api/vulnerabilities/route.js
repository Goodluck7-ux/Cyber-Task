export async function GET() {
  // simulate delay (so you see loading UI)
  await new Promise((res) => setTimeout(res, 1500));

  const data = [
    {
      id: 1,
      type: "XSS",
      severity: "high",
      description: "Reflected XSS in search parameter",
      location: "/api/search?q=",
      status: "open",
    },
    {
      id: 2,
      type: "SQL Injection",
      severity: "critical",
      description: "Unparameterized query in login endpoint",
      location: "/api/auth/login",
      status: "open",
    },
    {
      id: 3,
      type: "Missing Headers",
      severity: "medium",
      description: "X-Content-Type-Options header not set",
      location: "Global",
      status: "open",
    },
    {
      id: 4,
      type: "Open Port",
      severity: "low",
      description: "Port 8080 exposed",
      location: "0.0.0.0:8080",
      status: "mitigated",
    },
  ];

  return Response.json(data);
}