import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();

  const menu = [
    { name: "AI Panel", path: "/ai" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Create", path: "/create" },
    { name: "Records", path: "/list" },
    { name: "Analytics", path: "/analytics" },
  ];

  return (
    <div
      style={{
        width: "250px",
        background: "rgba(255,255,255,0.1)",
        color: "white",
        padding: "20px",
        backdropFilter: "blur(10px)",
      }}
    >
      <h1 style={{ marginBottom: "40px" }}>
        PCI Tracker
      </h1>

      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            display: "block",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "6px",
            textDecoration: "none",
            background:
              pathname === item.path
                ? "white"
                : "transparent",
            color:
              pathname === item.path
                ? "#1e3a8a"
                : "white",
            fontWeight: "bold",
          }}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}