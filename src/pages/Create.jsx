import { useState } from "react";

export default function Create() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Active");

  const add = () => {
    if (!name.trim()) {
      alert("Enter record name");
      return;
    }

    const data = JSON.parse(localStorage.getItem("records")) || [];

    data.push({
      name,
      status,
    });

    localStorage.setItem("records", JSON.stringify(data));

    alert("Record Added Successfully ✅");

    setName("");
    setStatus("Active");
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
          width: "400px",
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
            fontSize: "34px",
            color: "#38bdf8",
            fontWeight: "700",
          }}
        >
          Create Record
        </h1>

        {/* NAME INPUT */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "15px",
              color: "#cbd5e1",
            }}
          >
            Record Name
          </label>

          <input
            value={name}
            placeholder="Enter record name"
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.08)",
              color: "white",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* STATUS */}
        <div style={{ marginBottom: "25px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "15px",
              color: "#cbd5e1",
            }}
          >
            Status
          </label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.08)",
              color: "white",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
            }}
          >
            <option
              style={{ color: "black" }}
            >
              Active
            </option>

            <option
              style={{ color: "black" }}
            >
              Pending
            </option>

            <option
              style={{ color: "black" }}
            >
              Completed
            </option>
          </select>
        </div>

        {/* BUTTON */}
        <button
          onClick={add}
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
          }}
        >
          Create Record
        </button>
      </div>
    </div>
  );
}