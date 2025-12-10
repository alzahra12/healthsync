import React, { useState } from "react";
import "../App.css";
import regist from "../Images/regist.png";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Simple frontend validation
    if (!form.name || !form.email || !form.password || !form.role) {
      alert("Please fill all fields and select a role.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        // After register, go to Home page to choose role and then login
        navigate("/home");
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">
        <div className="register-left">
          <img src={regist} alt="Register Img" />
        </div>

        <div className="register-right">
          <form className="register-form" onSubmit={handleRegister}>
            <h2>Register</h2>

            <input
              name="name"
              type="text"
              placeholder="Name"
              onChange={handleChange}
            />
            <input
              name="email"
              type="text"
              placeholder="Email"
              onChange={handleChange}
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
            />

            <select name="role" onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="doctor">Doctor</option>
              <option value="patient">Patient</option>
            </select>

            <button type="submit">Register</button>

            <a onClick={() => navigate("/login")}>Already have account?</a>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
