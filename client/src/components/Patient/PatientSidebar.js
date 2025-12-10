import React, { useState, useEffect } from "react";
import { FaBars, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import MeetingForm from "../MeetingForm";

function PatientSidebar({ setPage, currentPage, doctorNotifications, setDoctorNotifications }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showNotification, setShowNotification] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleMeetingSubmit = (data) => {
    // Add notification to doctorNotifications ONLY (patient request goes to doctor)
    setDoctorNotifications(prev => [...prev, { ...data, from: "patient" }]);
  };

  const visibleNotifications = doctorNotifications.filter(n => n.from === "patient");
  const getInitials = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase();

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ fontSize: "30px", cursor: "pointer", padding: "20px", background: "#fff", display: "flex", alignItems: "flex-start", justifyContent: "center", borderRight: "1px solid #ddd" }} onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </div>

      <div style={{
        width: isOpen ? "240px" : "0px",
        background: "#F5F7FA",
        height: "95vh",
        overflow: "hidden",
        padding: isOpen ? "20px 10px" : "0px",
        transition: "0.35s",
        display: "flex",
        flexDirection: "column",
      }}>
        {isOpen && (
          <>
            {user && (
              <div style={{
                padding: "15px",
                marginBottom: "20px",
                borderRadius: "15px",
                background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                color: "#fff",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                position: "relative"
              }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  margin: "0 auto 10px",
                  borderRadius: "50%",
                  backgroundColor: "#fff",
                  color: "#2575fc",
                  fontWeight: "bold",
                  fontSize: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
                }}>
                  {getInitials(user.name)}
                </div>
                <div style={{ fontWeight: "600", fontSize: "16px" }}>{user.name}</div>
                <div style={{ fontSize: "12px", opacity: 0.85 }}>{user.email}</div>
                <div style={{ fontSize: "12px", fontStyle: "italic", opacity: 0.85 }}>{user.role}</div>
                <FaSignOutAlt onClick={handleLogout} style={{ position: "absolute", top: "10px", right: "10px", cursor: "pointer", fontSize: "18px", opacity: 0.9 }} />
              </div>
            )}

            <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
              <li style={styles.menuItem(currentPage === "entry")} onClick={() => setPage("entry")}>Enter Reads</li>
              <li style={styles.menuItem(currentPage === "info")} onClick={() => setPage("info")}>Info</li>
              <li style={styles.menuItem(false)} onClick={() => setShowForm(true)}>Request Meeting</li>

              <li style={{ marginTop: "20px", fontWeight: "bold" }}>
                Notifications ({visibleNotifications.length})
                <ul style={{ paddingLeft: "10px", marginTop: "5px" }}>
                  {visibleNotifications.map((n, i) => (
                    <li key={i} style={styles.notificationItem} onClick={() => setShowNotification(n)}>
                      {n.from} - {n.date} {n.time}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>

            <button style={styles.backButton} onClick={() => navigate("/")}>Back</button>
          </>
        )}
      </div>

      {showForm && (
        <MeetingForm
          type="patient"
          onSubmit={handleMeetingSubmit}
          onClose={() => setShowForm(false)}
          bookedTimes={doctorNotifications.map(n => n.time)}
        />
      )}

      {showNotification && (
        <div style={styles.overlay} onClick={() => setShowNotification(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <h3>Notification Details</h3>
            <p><strong>From:</strong> {showNotification.from}</p>
            <p><strong>Date:</strong> {showNotification.date}</p>
            <p><strong>Time:</strong> {showNotification.time}</p>
            <p><strong>Purpose:</strong> {showNotification.purpose}</p>
            <button onClick={() => setShowNotification(null)} style={styles.closeButton}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  menuItem: (active) => ({
    padding: "12px 10px",
    marginBottom: "10px",
    cursor: "pointer",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    textAlign: "center",
    backgroundColor: active ? "#e0f7fa" : "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    transition: "0.25s",
  }),
  notificationItem: { cursor: "pointer", fontSize: "14px", color: "#0f2150", textDecoration: "underline", marginBottom: "5px" },
  backButton: { marginTop: "auto", width: "100%", padding: "12px", borderRadius: "8px", border: "none", fontWeight: "600", cursor: "pointer", backgroundColor: "#f44336", color: "#fff" },
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  modal: { backgroundColor: "#fff", padding: "20px", borderRadius: "12px", width: "400px", maxWidth: "90%" },
  closeButton: { marginTop: "15px", padding: "10px 20px", border: "none", backgroundColor: "#f44336", color: "#fff", borderRadius: "8px", cursor: "pointer" }
};

export default PatientSidebar;
