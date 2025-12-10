import React, { useState } from "react";
import DoctorSidebar from "./DoctorSidebar";
import AddPatient from "./AddPatient";
import PatientTable from "./PatientTable";

function Doctor({ patientNotifications, setPatientNotifications }) {
  const [page, setPage] = useState("add"); // add / table

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <DoctorSidebar
        setPage={setPage}
        currentPage={page}
        patientNotifications={patientNotifications}
        setPatientNotifications={setPatientNotifications}
      />

      <div style={{ flex: 1, overflowY: "auto" }}>
        {page === "add" && <AddPatient />}
        {page === "table" && (
          <PatientTable
            patients={[]} // pass real patients here if needed
            setPage={setPage}
            currentPage={page}
          />
        )}
      </div>
    </div>
  );
}

export default Doctor;
