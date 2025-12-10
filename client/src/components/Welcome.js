import React from "react";
import { useNavigate } from "react-router-dom";
import bg from "../Images/a3.jpg"; // your background image

function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#021231ff",
        textAlign: "center",
        padding: "20px",
        position: "relative",
      }}
    >
     
      

      <h1
        style={{
          fontSize: "60px",
          fontWeight: "70",
          marginBottom: "0px",
          textShadow: "2px 2px 6px rgba(0,0,0,0.5)",
           backgroundColor: "rgba(255, 255, 255, 0.8)",
        }}
      >
        Welcome to 
      </h1>
      <p
        style={{
          fontSize: "55px",
          marginBottom: "40px",
          textShadow: "1px 1px 4px rgba(0,0,0,0.5)", backgroundColor: "rgba(255, 255, 255, 0.8)",
        }}
      >
        Smart Hospital Portal
      </p>
      <button
        onClick={() => navigate("/register")}
        style={{
          padding: "15px 40px",
          fontSize: "18px",
          fontWeight: "600",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          backgroundColor: "#00bfa6",
          color: "#fff",
          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#00d1b2")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#00bfa6")}
      >
        Start
      </button>
    </div>
  );
}

export default Welcome;
