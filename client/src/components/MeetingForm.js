import React, { useState } from "react";
import a3 from "../Images/a3.jpg";

function MeetingForm({ type, onSubmit, onClose, bookedTimes = [] }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    purpose: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "This field is required.";
    if (!form.date) newErrors.date = "Please select a date.";
    if (!form.time) newErrors.time = "Please select a time.";
    if (!form.purpose.trim()) newErrors.purpose = "Purpose cannot be empty.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ ...form, type });
    onClose();
  };

  // Available times
  const allTimes = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
  ];
  const availableTimes = allTimes.filter(t => !bookedTimes.includes(t));

  return (
    <section
      className="screen"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        backgroundImage: `url(${a3})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
      }}
    >
      <div
        className="form-panel"
        style={{
          width: "600px",
          padding: "50px",
          borderRadius: "16px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div
          className="page-title"
          style={{ textAlign: "center", marginBottom: "10px", fontSize: "28px", fontWeight: "bold", color: "#0f2150" }}
        >
          {type === "doctor" ? "Doctor Meeting Form" : "Patient Meeting Form"}
        </div>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="input"
          placeholder={type === "doctor" ? "Patient Name" : "Doctor Name"}
          style={{ width: "80%", height: "50px", fontSize: "16px" }}
        />
        {errors.name && <div style={{ color: "red", fontSize: "14px" }}>{errors.name}</div>}

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="input"
          style={{ width: "80%", height: "50px", fontSize: "16px" }}
        />
        {errors.date && <div style={{ color: "red", fontSize: "14px" }}>{errors.date}</div>}

        <select
          name="time"
          value={form.time}
          onChange={handleChange}
          className="input"
          style={{ width: "80%", height: "50px", fontSize: "16px" }}
        >
          <option value="">Select a time</option>
          {availableTimes.length === 0 ? (
            <option disabled>No available times</option>
          ) : (
            availableTimes.map((t, i) => <option key={i} value={t}>{t}</option>)
          )}
        </select>
        {errors.time && <div style={{ color: "red", fontSize: "14px" }}>{errors.time}</div>}

        <textarea
          name="purpose"
          value={form.purpose}
          onChange={handleChange}
          placeholder="Purpose"
          className="input"
          style={{ width: "80%", height: "100px", fontSize: "16px", padding: "10px", resize: "none" }}
        />
        {errors.purpose && <div style={{ color: "red", fontSize: "14px" }}>{errors.purpose}</div>}

        <div style={{ display: "flex", gap: "20px", marginTop: "10px" }}>
          <button className="save" onClick={handleSubmit} style={{ padding: "15px 40px", fontSize: "18px" }}>Submit</button>
          <button onClick={onClose} style={{ padding: "15px 40px", fontSize: "18px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "10px", cursor: "pointer" }}>Cancel</button>
        </div>
      </div>
    </section>
  );
}

export default MeetingForm;
