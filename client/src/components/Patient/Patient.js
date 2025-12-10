import React, { useState } from "react";
import PatientSidebar from "./PatientSidebar";
import PatientEntry from "./PatientEntry";
import PatientInfo from "./PatientInfo";

function Patient({ doctorNotifications, setDoctorNotifications }) {
  const [page, setPage] = useState("entry");
  const [patients, setPatients] = useState([]);

  const addPatientHandler = (patient) => {
    setPatients([...patients, patient]);
    alert("Health info saved!");
  };

  const renderPage = () => {
    switch (page) {
      case "entry":
        return <PatientEntry addPatient={addPatientHandler} />;
      case "info":
        return <PatientInfo />;
      default:
        return <PatientEntry addPatient={addPatientHandler} />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <PatientSidebar
        setPage={setPage}
        currentPage={page}
        doctorNotifications={doctorNotifications}
        setDoctorNotifications={setDoctorNotifications}
      />
      <div style={{ flex: 1, overflowY: "auto" }}>{renderPage()}</div>
    </div>
  );
}

export default Patient;
