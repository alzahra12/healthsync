import React, { useState, useEffect } from "react";
import "../../App.css";
import a3 from "../../Images/a3.jpg";

function PatientTable() {
  const [patients, setPatients] = useState([]);
  const [tablePage, setTablePage] = useState("all");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  // Row CSS class
  const getRowClass = (status) => {
    const s = (status || "").toLowerCase();
    if (s.includes("high") || s.includes("emergency")) return "row-high";
    if (s.includes("medium")) return "row-medium";
    return "row-normal";
  };

  // Fetch patients
  const fetchPatients = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/patients");
      const data = await res.json();
      setPatients(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPatients();
    const refreshHandler = () => fetchPatients();
    window.addEventListener("refreshPatients", refreshHandler);
    return () => window.removeEventListener("refreshPatients", refreshHandler);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await fetch(`http://localhost:5000/api/patients/${id}`, { method: "DELETE" });
      fetchPatients();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (patient) => {
    setEditId(patient._id);
    setEditData({ ...patient });
  };

  const handleSaveEdit = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/patients/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      if (response.ok) {
        const updatedPatient = await response.json();
        setPatients(patients.map((p) => (p._id === id ? updatedPatient : p)));
        setEditId(null);
      } else {
        alert("Failed to update patient");
      }
    } catch (err) {
      console.error(err);
      alert("Server error during update");
    }
  };

  const cancelEdit = () => setEditId(null);

  // Strictly organize by High -> Medium -> Low
  const sortedPatients = [...patients].sort((a, b) => {
    const rank = (status) => {
      const s = (status || "").toLowerCase();
      if (s.includes("high") || s.includes("emergency")) return 3;
      if (s.includes("medium")) return 2;
      return 1; // low/normal
    };
    return rank(b.status) - rank(a.status);
  });

  // Filter if "Important" tab selected
  const filteredPatients =
    tablePage === "important"
      ? sortedPatients.filter((p) => ["high", "medium"].includes((p.status || "").toLowerCase()))
      : sortedPatients;

  const renderRows = (patientsArray) =>
    patientsArray.map((p) => (
      <div key={p._id} className={`row ${getRowClass(p.status)}`}>
        <div className="cell">
          {editId === p._id ? (
            <input
              className="edit-input"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            />
          ) : (
            p.name
          )}
        </div>
        <div className="cell">
          {editId === p._id ? (
            <input
              className="edit-input"
              value={editData.phone || editData.contact || ""}
              onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
            />
          ) : (
            p.phone || p.contact
          )}
        </div>
        <div className="cell">
          {editId === p._id ? (
            <input
              className="edit-input"
              value={editData.ageGender || editData.age || ""}
              onChange={(e) => setEditData({ ...editData, ageGender: e.target.value })}
            />
          ) : (
            p.ageGender || p.age
          )}
        </div>
        <div className="cell">
          {editId === p._id ? (
            <input
              className="edit-input"
              value={editData.notes || editData.status || ""}
              onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
            />
          ) : (
            p.notes || p.status
          )}
        </div>
        <div className="cell" style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          {editId === p._id ? (
            <>
              <button className="table-btn btn-save" onClick={() => handleSaveEdit(p._id)}>Save</button>
              <button className="table-btn btn-cancel" onClick={cancelEdit}>Cancel</button>
            </>
          ) : (
            <>
              <button className="table-btn btn-edit" onClick={() => handleEdit(p)}>Edit</button>
              <button className="table-btn btn-delete" onClick={() => handleDelete(p._id)}>Delete</button>
            </>
          )}
        </div>
      </div>
    ));

  return (
    <section
      className="screen patient-table-section"
      style={{
        backgroundImage: `url(${a3})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div className="overlay"></div>
      <div className="content" style={{ width: "90%", maxWidth: "1000px" }}>
        <div className="page-title">Patient Records</div>

        <div className="controls" style={{ marginBottom: "20px" }}>
          <button className={`btn ${tablePage === "all" ? "active-btn" : ""}`} onClick={() => setTablePage("all")}>All</button>
          <button className={`btn ${tablePage === "important" ? "active-btn" : ""}`} onClick={() => setTablePage("important")}>Important</button>
        </div>

        <div className="grid-wrap">
          <div className="grid">
            <div className="row header-row">
              <div className="cell header">Name</div>
              <div className="cell header">Phone/ID</div>
              <div className="cell header">Age/Gender</div>
              <div className="cell header">Notes/Status</div>
              <div className="cell header">Actions</div>
            </div>

            {filteredPatients.length === 0 ? (
              <div className="row no-data">
                <div className="cell">No patients yet.</div>
              </div>
            ) : (
              renderRows(filteredPatients)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PatientTable;
