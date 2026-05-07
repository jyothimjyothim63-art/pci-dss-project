import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Create from "./pages/Create";
import List from "./pages/List";
import Analytics from "./pages/Analytics";
import AI from "./pages/AI";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

/* LAYOUT */
const Layout = ({ children }) => (
  <div
    style={{
      display: "flex",
      height: "100vh",
      background: "linear-gradient(to right, #0f172a, #1e3a8a)",
    }}
  >
    <Sidebar />

    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          overflowY: "auto",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1000px",
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  </div>
);

/* PRIVATE ROUTE */
const PrivateRoute = ({ children }) => {
  return localStorage.getItem("loggedIn") === "true"
    ? children
    : <Navigate to="/login" />;
    
};

/* APP */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route path="/ai" element={
  <PrivateRoute>
    <Layout><AI /></Layout>
  </PrivateRoute>
}
/>
        <Route
          path="/create"
          element={
            <PrivateRoute>
              <Layout>
                <Create />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/list"
          element={
            <PrivateRoute>
              <Layout>
                <List />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <PrivateRoute>
              <Layout>
                <Analytics />
              </Layout>
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}