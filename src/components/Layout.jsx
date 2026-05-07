import { useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
          PCI DSS
        </h2>

        <div>
          <button style={styles.navBtn} onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/create")}>
            Create
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/list")}>
            List
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div style={styles.content}>{children}</div>
    </div>
  );
}

export default Layout;

/* ---------- STYLES ---------- */
const styles = {
  container: {
    background: "#e6f7fb",
    minHeight: "100vh",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#007bff",
    color: "white",
  },

  navBtn: {
    marginLeft: "10px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    background: "white",
    cursor: "pointer",
  },

  content: {
    padding: "30px",
    textAlign: "center",
  },
};