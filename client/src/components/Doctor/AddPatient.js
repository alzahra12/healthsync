import React, { useState } from "react";
import "../../App.css";
import a3 from "../../Images/a3.jpg";

function AddPatient() {
  const [form, setForm] = useState({ name: "", phone: "", ageGender: "", notes: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    const patientData = {
      name: form.name || "No Name",
      phone: form.phone || "",
      ageGender: form.ageGender || "",
      notes: form.notes || "Low",
    };
    try {
      await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData),
      });
      setForm({ name: "", phone: "", ageGender: "", notes: "" });
      window.dispatchEvent(new Event("refreshPatients"));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="screen" style={{ backgroundImage: `url(${a3})`, backgroundSize: "cover", backgroundPosition: "center", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div className="form-panel" style={{ width: "600px", padding: "50px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.9)", boxShadow: "0 10px 30px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        <div className="page-title" style={{ textAlign: "center", fontSize: "28px", fontWeight: "bold", color: "#0f2150" }}>Add Patient Information</div>
        {["name","phone","ageGender","notes"].map(field => (
          <input key={field} name={field} value={form[field]} onChange={handleChange} className="input" placeholder={field === "ageGender" ? "Age / Gender" : field === "notes" ? "Notes (High/Medium/Low)" : field.charAt(0).toUpperCase()+field.slice(1)} />
        ))}
        <button className="save" onClick={handleSave} style={{ marginTop: "15px", padding: "15px 50px", fontSize: "18px" }}>Save</button>
      </div>
    </section>
  );
}

export default AddPatient;
