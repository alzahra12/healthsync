import React from "react";
import "../App.css";
import c1 from "../Images/c1.png";
import c2 from "../Images/c2.png";
import c3 from "../Images/c3.png";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  // Navigate to login page with intended role (for alert only)
  const handleRoleClick = (role) => {
    navigate("/login", { state: { intendedRole: role } });
  };

  return (
    <div className="home-container">

      {/* --- HERO SECTION --- */}
      <section className="hero">
        <div className="hero-content" style={{ textAlign: "center", paddingTop: "100px" }}>
          <h1>SMART HOSPITAL <span>PORTAL</span></h1>

          {/* --- Buttons under title --- */}
          <div style={{ marginTop: "40px", display: "flex", justifyContent: "center", gap: "50px" }}>
            <button
              style={{
                padding: "30px 60px",
                fontSize: "22px",
                background: "linear-gradient(90deg, #ff7e5f, #feb47b)",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
                boxShadow: "0 8px 15px rgba(0,0,0,0.3)",
                transition: "all 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(255, 126, 95, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.3)";
              }}
              onClick={() => handleRoleClick("doctor")}
            >
              Doctor
            </button>

            <button
              style={{
                padding: "30px 60px",
                fontSize: "22px",
                background: "linear-gradient(90deg, #6a11cb, #2575fc)",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
                boxShadow: "0 8px 15px rgba(0,0,0,0.3)",
                transition: "all 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(106, 17, 203, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.3)";
              }}
              onClick={() => handleRoleClick("patient")}
            >
              Patient
            </button>
          </div>
        </div>
      </section>

      {/* --- WHY US SECTION --- */}
      <section className="why-us">
        <h2>Your Health <span>Our Priority </span></h2>
        <p>Experience world-class healthcare tailored to your needs and comfort</p>
        <div className="stats">
          <div className="stat">
            <h3>74</h3>
            <p>Doctors</p>
          </div>
          <div className="stat">
            <h3>850</h3>
            <p>Patients</p>
          </div>
          <div className="stat">
            <h3>46</h3>
            <p>Departments</p>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="features">
        <div className="feature">
          <i className="icon">🩺</i>
          <h3>24/7 Medical Support</h3>
          <p>Get round-the-clock assistance from our dedicated healthcare team</p>
        </div>
        <div className="feature">
          <i className="icon">🏥</i>
          <h3>Expert Doctors</h3>
          <p>Consult with highly qualified specialists for accurate diagnosis</p>
        </div>
        <div className="feature">
          <i className="icon">💉</i>
          <h3>Modern Equipment</h3>
          <p>We use advanced technology to ensure precise treatment</p>
        </div>
        <div className="feature">
          <i className="icon">💊</i>
          <h3>Affordable Care</h3>
          <p>Quality healthcare at prices that fit your budget</p>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section className="testimonials">
        <div className="testimonial-card">
          <p className="quote">Providing compassionate care is at the heart of everything we do. Every patient deserves the best</p>
          <img src={c1} width={250} height={250}/> <br/>
        </div>

        <div className="testimonial-card">
          <p className="quote">Modern medicine is not just about technology, it's about listening and understanding each individual</p>
          <img src={c2} width={250} height={250}/> <br/>
        </div>

        <div className="testimonial-card">
          <p className="quote">Our mission is to combine expertise with empathy to ensure every patient feels valued and cared for</p>
          <img src={c3} width={250} height={250}/> <br/>
        </div>
      </section>

    </div>
  );
}

export default Home;
