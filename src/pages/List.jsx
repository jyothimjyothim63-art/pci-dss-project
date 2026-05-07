import { useState, useEffect } from "react";

export default function List() {
  const [records, setRecords] = useState([]);

  // EDIT STATES
  const [editIndex, setEditIndex] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState("");

  useEffect(() => {
    setRecords(JSON.parse(localStorage.getItem("records")) || []);
  }, []);

  // DELETE
  const del = (i) => {
    const data = [...records];

    data.splice(i, 1);

    localStorage.setItem("records", JSON.stringify(data));

    setRecords(data);

    alert("Record Deleted ❌");
  };

  // EDIT
  const edit = (i) => {
    setEditIndex(i);
    setEditName(records[i].name);
    setEditStatus(records[i].status);
  };

  // UPDATE
  const update = () => {
    const data = [...records];

    data[editIndex] = {
      name: editName,
      status: editStatus,
    };

    localStorage.setItem("records", JSON.stringify(data));

    setRecords(data);

    setEditIndex(null);

    alert("Record Updated ✅");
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
      {/* MAIN CARD */}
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
            fontSize: "36px",
            color: "#38bdf8",
            fontWeight: "700",
          }}
        >
          Records List
        </h1>

        {/* EMPTY MESSAGE */}
        {records.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#cbd5e1",
              fontSize: "18px",
            }}
          >
            No records available
          </p>
        ) : (
          records.map((r, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.08)",
                padding: "18px 20px",
                borderRadius: "16px",
                marginBottom: "16px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {/* EDIT MODE */}
              {editIndex === i ? (
                <>
                  <input
                    value={editName}
                    onChange={(e) =>
                      setEditName(e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      marginBottom: "12px",
                      borderRadius: "10px",
                      border: "none",
                      outline: "none",
                    }}
                  />

                  <select
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      marginBottom: "15px",
                      borderRadius: "10px",
                      border: "none",
                      outline: "none",
                    }}
                  >
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Completed</option>
                  </select>

                  {/* UPDATE BUTTON */}
                  <button
                    onClick={update}
                    style={{
                      background: "#16a34a",
                      border: "none",
                      color: "white",
                      padding: "10px 18px",
                      borderRadius: "10px",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    Update
                  </button>
                </>
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {/* LEFT SIDE */}
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "white",
                      }}
                    >
                      {r.name}
                    </p>

                    <small
                      style={{
                        color:
                          r.status === "Completed"
                            ? "#22c55e"
                            : r.status === "Pending"
                            ? "#facc15"
                            : "#38bdf8",
                        fontSize: "14px",
                        fontWeight: "600",
                      }}
                    >
                      {r.status}
                    </small>
                  </div>

                  {/* BUTTONS */}
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                    }}
                  >
                    {/* EDIT BUTTON */}
                    <button
                      onClick={() => edit(i)}
                      style={{
                        background: "#2563eb",
                        border: "none",
                        color: "white",
                        padding: "10px 18px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => del(i)}
                      style={{
                        background: "#dc2626",
                        border: "none",
                        color: "white",
                        padding: "10px 18px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}