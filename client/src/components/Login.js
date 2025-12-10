import React, { useState } from "react";
import "../App.css";
import login from "../Images/login.png";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const intendedRole = location.state?.intendedRole; // role clicked on Home page

  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        // Alert if clicked role does not match database role
        if (intendedRole && data.role !== intendedRole) {
          alert(`Role does not match. You are registered as a ${data.role}.`);
          return;
        }

        // Save user info to localStorage for sidebar usage
        localStorage.setItem("user", JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role,
        }));

        // Redirect automatically based on database role
        if (data.role === "doctor") navigate("/doctor");
        else if (data.role === "patient") navigate("/patient");
      } else {
        alert(data.message || "Login failed. Check credentials.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again later.");
    }
  };

  return (
    <div className="page-container">
      <div className="login-box-container">
        <div className="left-section">
          <img src={login} alt="Login Illustration" />
        </div>

        <div className="right-section">
          <form className="login-form" onSubmit={handleLogin}>
            <h2>Login Page</h2>

            <label>Email</label>
            <input id="email" type="text" onChange={handleChange} />

            <label>Password</label>
            <input id="password" type="password" onChange={handleChange} />

            <div className="options">
              <a onClick={() => navigate("/register")} className="register">
                Register
              </a>
            </div>

            <button className="login-btn">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
