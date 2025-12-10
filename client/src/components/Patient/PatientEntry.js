import React, { useState } from "react";
import "../../App.css";
import a3 from "../../Images/a3.jpg";

function PatientEntry() {
  const [form, setForm] = useState({
    name: "",
    o2Level: "",
    temperature: "",
    bloodPressure: "",
    age: "",
    contact: "",
  });

  const [status, setStatus] = useState("Low");
  const [loading, setLoading] = useState(false);

  // تحليل الصحة لتحديد الحالة
  const determineStatus = (o2, temp, bp) => {
    if (o2 && temp && bp) {
      if (o2 < 90 || temp > 39 || bp < 90 || bp > 180) return "High";
      if ((o2 >= 90 && o2 <= 94) || (temp >= 37.5 && temp <= 39) || (bp >= 140 && bp <= 180)) return "Medium";
    }
    return "Low";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // تحديث الحالة تلقائيًا عند تغيير أي قراءة
    const o2 = name === "o2Level" ? Number(value) : Number(form.o2Level);
    const temp = name === "temperature" ? Number(value) : Number(form.temperature);
    const bp = name === "bloodPressure" ? Number(value) : Number(form.bloodPressure);
    setStatus(determineStatus(o2, temp, bp));
  };

  const handleSave = async () => {
    const patientData = {
      name: form.name || "No Name",
      ageGender: form.age || "",
      contact: form.contact || "",
      o2Level: form.o2Level || null,
      temperature: form.temperature || null,
      bloodPressure: form.bloodPressure || null,
      status: status,
    };

    setLoading(true);
    try {
      await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData),
      });

      // إعادة تعيين النموذج
      setForm({ name: "", o2Level: "", temperature: "", bloodPressure: "", age: "", contact: "" });
      setStatus("Low");

      // إعادة تحميل الجدول تلقائيًا
      window.dispatchEvent(new Event("refreshPatients"));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="screen"
      style={{
        backgroundImage: `url(${a3})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="form-panel" style={{ width: "500px", padding: "40px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.9)", boxShadow: "0 8px 20px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", gap: "15px" }}>
        <div className="page-title" style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold", color: "#0f2150" }}>
          Enter Your Health Readings
        </div>

        <div style={{ textAlign: "center", fontWeight: "bold", color: status === "High" ? "red" : status === "Medium" ? "orange" : "green" }}>
          Status: {status}
        </div>

        <input name="name" value={form.name} onChange={handleChange} className="input" placeholder="Name" />
        <input name="o2Level" value={form.o2Level} onChange={handleChange} className="input" placeholder="O₂ Level (%)" />
        <input name="temperature" value={form.temperature} onChange={handleChange} className="input" placeholder="Body Temperature (°C)" />
        <input name="bloodPressure" value={form.bloodPressure} onChange={handleChange} className="input" placeholder="Blood Pressure (mmHg)" />
        <input name="age" value={form.age} onChange={handleChange} className="input" placeholder="Age" />
        <input name="contact" value={form.contact} onChange={handleChange} className="input" placeholder="Contact" />

        <button className="save" onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </section>
  );
}

export default PatientEntry;
