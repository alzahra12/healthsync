import React, { useState } from "react";
import PatientSidebar from "./PatientSidebar";
import DoctorSidebar from "./DoctorSidebar";

function Dashboard() {
  const [currentPage, setCurrentPage] = useState("entry");

  // Store all notifications in one array
  const [notifications, setNotifications] = useState([]);

  // Role selection for demo/testing
  const [role, setRole] = useState("patient"); // or "doctor"

  // Filter notifications for each sidebar
  const doctorNotifications = notifications.filter(n => n.recipient === "doctor");
  const patientNotifications = notifications.filter(n => n.recipient === "patient");

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {role === "patient" ? (
        <PatientSidebar
          currentPage={currentPage}
          setPage={setCurrentPage}
          notifications={patientNotifications}
          addNotification={(n) => setNotifications([...notifications, n])}
        />
      ) : (
        <DoctorSidebar
          currentPage={currentPage}
          setPage={setCurrentPage}
          notifications={doctorNotifications}
          addNotification={(n) => setNotifications([...notifications, n])}
        />
      )}

      {/* Main content */}
      <div style={{ flex: 1, background: "#f9f9f9", padding: "20px" }}>
        <h1>Dashboard Content</h1>
        <p>Current Role: {role}</p>
        <button
          onClick={() => setRole(role === "patient" ? "doctor" : "patient")}
          style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
        >
          Switch to {role === "patient" ? "Doctor" : "Patient"}
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
