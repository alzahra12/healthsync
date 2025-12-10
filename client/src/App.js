import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Welcome from "./components/Welcome"; // NEW
import Home from "./components/Home";
import Doctor from "./components/Doctor/Doctor";
import Patient from "./components/Patient/Patient";
import Login from "./components/Login";
import Register from "./components/Register";
import NotificationDetails from "./components/NotificationDetails";

function App() {
  // Global notifications
  const [doctorNotifications, setDoctorNotifications] = useState([]);
  const [patientNotifications, setPatientNotifications] = useState([]);

  return (
    <Router>
      <div className="app-layout">
        <Header />
        <div className="main-content">
          <Routes>

            {/* Welcome page */}
            <Route path="/" element={<Welcome />} />

            {/* Register page */}
            <Route path="/register" element={<Register />} />

            {/* Home page */}
            <Route path="/home" element={<Home />} />

            {/* Doctor pages */}
            <Route
              path="/doctor/*"
              element={
                <Doctor
                  doctorNotifications={doctorNotifications.filter(
                    (n) => n.from === "patient"
                  )}
                  setDoctorNotifications={setDoctorNotifications}
                  patientNotifications={patientNotifications}
                  setPatientNotifications={setPatientNotifications}
                />
              }
            />

            {/* Patient pages */}
            <Route
              path="/patient/*"
              element={
                <Patient
                  doctorNotifications={doctorNotifications}
                  setDoctorNotifications={setDoctorNotifications}
                  patientNotifications={patientNotifications.filter(
                    (n) => n.from === "doctor"
                  )}
                  setPatientNotifications={setPatientNotifications}
                />
              }
            />

            {/* Login page */}
            <Route path="/login" element={<Login />} />

            {/* Notifications */}
            <Route path="/notification-details" element={<NotificationDetails />} />
          </Routes>
        </div>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
