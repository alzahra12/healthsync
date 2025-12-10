import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function NotificationDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get notification data passed from sidebar
  const notification = location.state?.notification;

  if (!notification) {
    return (
      <div style={{ padding: "20px" }}>
        <h3>No notification selected!</h3>
        <button
          onClick={() => navigate(-1)}
          style={styles.backButton}
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Notification Details</h2>
      <p><strong>From:</strong> {notification.from}</p>
      <p><strong>Type:</strong> {notification.type}</p>
      <p><strong>Date:</strong> {notification.date}</p>
      <p><strong>Time:</strong> {notification.time}</p>
      <p><strong>Purpose:</strong> {notification.purpose}</p>

      <button
        style={styles.backButton}
        onClick={() => navigate(-1)}
      >
        Back
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "600px",
    margin: "30px auto",
    backgroundColor: "#f0f0f0",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  backButton: {
    padding: "10px 20px",
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "20px",
  },
};

export default NotificationDetails;
