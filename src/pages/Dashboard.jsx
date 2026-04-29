import React from "react";
import "./Auth.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h1>Welcome to Dashboard 🎉</h1>
        <p>Login Successfully Completed</p>

        <div className="dashboard-box">
          <h3>Project Name</h3>
          <p>PCI DSS Security Compliance System</p>
        </div>

        <div className="dashboard-box">
          <h3>Status</h3>
          <p>Active</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;