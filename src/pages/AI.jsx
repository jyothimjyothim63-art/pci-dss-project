import { useState } from "react";

export default function AI() {
  const [result, setResult] = useState("");

  const records =
    JSON.parse(localStorage.getItem("records")) || [];

  const detectRisk = () => {
    const active = records.filter(
      (r) => r.status === "Active"
    ).length;

    const pending = records.filter(
      (r) => r.status === "Pending"
    ).length;

    const completed = records.filter(
      (r) => r.status === "Completed"
    ).length;

    // RISK LOGIC
    if (pending >= 5) {
      setResult(
        "🔴 High Risk Detected: Too many pending compliance records."
      );
    } else if (pending >= 2) {
      setResult(
        "🟡 Medium Risk: Some records require attention."
      );
    } else if (completed > active) {
      setResult(
        "🟢 Low Risk: Compliance system is stable."
      );
    } else {
      setResult(
        "🟢 No major security risks detected."
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1d4ed8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "700px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "24px",
          padding: "35px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          color: "white",
        }}
      >
        {/* TITLE */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "38px",
            color: "#38bdf8",
            fontWeight: "700",
          }}
        >
          AI Risk Detection Panel
        </h1>

        {/* STATS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "30px",
            gap: "15px",
          }}
        >
          {/* ACTIVE */}
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#38bdf8" }}>
              Active
            </h2>

            <h1>
              {
                records.filter(
                  (r) => r.status === "Active"
                ).length
              }
            </h1>
          </div>

          {/* PENDING */}
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#facc15" }}>
              Pending
            </h2>

            <h1>
              {
                records.filter(
                  (r) => r.status === "Pending"
                ).length
              }
            </h1>
          </div>

          {/* COMPLETED */}
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#22c55e" }}>
              Completed
            </h2>

            <h1>
              {
                records.filter(
                  (r) => r.status === "Completed"
                ).length
              }
            </h1>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={detectRisk}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            marginBottom: "25px",
          }}
        >
          Run AI Risk Detection
        </button>

        {/* RESULT */}
        {result && (
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: "20px",
              borderRadius: "16px",
              border:
                "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <h2
              style={{
                marginBottom: "12px",
                color: "#22d3ee",
              }}
            >
              AI Analysis Result
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.7",
              }}
            >
              {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}