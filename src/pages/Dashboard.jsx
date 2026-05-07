import { useEffect, useState } from "react";

export default function Dashboard() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("records")) || [];
    setRecords(data);
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/login";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#020617,#0f172a,#1d4ed8)",
        padding: "40px",
        color: "white",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        {/* ONLY ONE TITLE */}
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "700",
            color: "#22d3ee",
            margin: 0,
          }}
        >
          Security Compliance Dashboard
        </h1>

        {/* ONLY ONE LOGOUT BUTTON */}
        <button
          onClick={logout}
          style={{
            background: "#dc2626",
            border: "none",
            color: "white",
            padding: "10px 20px",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      </div>

      {/* MAIN CARD */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "24px",
          padding: "40px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        {/* TOTAL RECORDS */}
        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: "20px",
            padding: "25px",
            marginBottom: "35px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              marginBottom: "10px",
              color: "#ffffff",
            }}
          >
            Total Records
          </h2>

          {/* SMALL NUMBER */}
          <h1
            style={{
              fontSize: "18px",
              fontWeight: "500",
              color: "#38bdf8",
            }}
          >
            {records.length}
          </h1>
        </div>

        {/* RECENT RECORDS */}
        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: "20px",
            padding: "25px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              marginBottom: "20px",
              color: "#ffffff",
            }}
          >
            Recent Records
          </h2>

          {records.length === 0 ? (
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "18px",
              }}
            >
              No records found
            </p>
          ) : (
            records.slice(-5).map((item, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "500",
                  }}
                >
                  {item.name}
                </span>

                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "600",
                    background:
                      item.status === "Completed"
                        ? "#16a34a"
                        : item.status === "Pending"
                        ? "#f59e0b"
                        : "#dc2626",
                    color: "white",
                  }}
                >
                  {item.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}