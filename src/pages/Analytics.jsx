import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie, Bar, Line } from "react-chartjs-2";
import { useState } from "react";

ChartJS.register(
  ArcElement,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function Analytics() {
  const records =
    JSON.parse(localStorage.getItem("records")) || [];

  const [period, setPeriod] = useState(6);

  // COUNTS
  const active = records.filter(
    (r) => r.status === "Active"
  ).length;

  const pending = records.filter(
    (r) => r.status === "Pending"
  ).length;

  const completed = records.filter(
    (r) => r.status === "Completed"
  ).length;

  // BAR CHART
  const barData = {
    labels: ["Active", "Pending", "Completed"],
    datasets: [
      {
        label: "Records",
        data: [active, pending, completed],
        backgroundColor: [
          "#38bdf8",
          "#facc15",
          "#22c55e",
        ],
        borderRadius: 10,
      },
    ],
  };

  // PIE CHART
  const pieData = {
    labels: ["Active", "Pending", "Completed"],
    datasets: [
      {
        data: [active, pending, completed],
        backgroundColor: [
          "#38bdf8",
          "#facc15",
          "#22c55e",
        ],
        borderColor: "#0f172a",
        borderWidth: 2,
      },
    ],
  };

  // LINE CHART
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
  ];

  const lineData = {
    labels: months.slice(0, period),
    datasets: [
      {
        label: "Records Growth",
        data: months
          .slice(0, period)
          .map(() => Math.floor(Math.random() * 10) + 1),

        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.2)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#ffffff",
        pointBorderColor: "#38bdf8",
        pointRadius: 5,
      },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1d4ed8)",
        padding: "40px",
        color: "white",
      }}
    >
      {/* MAIN CONTAINER */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* TITLE */}
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "700",
            color: "#38bdf8",
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          Analytics Dashboard
        </h1>

        {/* FILTER */}
        <div
          style={{
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          <select
            value={period}
            onChange={(e) =>
              setPeriod(Number(e.target.value))
            }
            style={{
              padding: "12px 18px",
              borderRadius: "12px",
              border: "none",
              fontSize: "15px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <option value={3}>
              Last 3 Months
            </option>

            <option value={6}>
              Last 6 Months
            </option>
          </select>
        </div>

        {/* BAR CHART */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            padding: "25px",
            borderRadius: "24px",
            marginBottom: "30px",
            backdropFilter: "blur(12px)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#ffffff",
              fontSize: "24px",
            }}
          >
            Status Overview
          </h2>

          <Bar data={barData} />
        </div>

        {/* LINE CHART */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            padding: "25px",
            borderRadius: "24px",
            marginBottom: "30px",
            backdropFilter: "blur(12px)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#ffffff",
              fontSize: "24px",
            }}
          >
            Records Growth Trend
          </h2>

          <Line data={lineData} />
        </div>

        {/* PIE CHART */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            padding: "25px",
            borderRadius: "24px",
            backdropFilter: "blur(12px)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.4)",
            width: "500px",
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#ffffff",
              fontSize: "24px",
              textAlign: "center",
            }}
          >
            Records Distribution
          </h2>

          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}