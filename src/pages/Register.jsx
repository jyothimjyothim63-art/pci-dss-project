import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: email.trim(),
        password: password.trim(),
      })
    );

    alert("Registered successfully ✅");
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #1e3a8a, #0f172a)",
      }}
    >
      <div
        style={{
          width: "320px",
          padding: "30px",
          borderRadius: "12px",
          background: "white",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        {/* TITLE */}
        <h2
          style={{
            marginBottom: "5px",
            color: "#1e40af",
            fontWeight: "bold",
          }}
        >
          Security Compliance System
        </h2>

        {/* SUBTITLE */}
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Create your account
        </p>

        {/* FORM */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />

          <input
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />

          <button
            onClick={register}
            style={{
              padding: "10px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </div>

        {/* LOGIN LINK */}
        <p
          style={{
            marginTop: "15px",
            fontSize: "14px",
            color: "#555",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#1d4ed8",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}