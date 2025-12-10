import React from "react";
import "../../App.css";
import a3 from "../../Images/a3.jpg"; // import background image

function PatientInfo() {
  return (
    <section
      className="screen"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        backgroundImage: `url(${a3})`, // page background
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.9)", // form-like background
          padding: "40px",
          borderRadius: "16px",
          width: "400px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          textAlign: "center",
          color: "#0f2150",
        }}
      >
        <div className="page-title">Patient Information</div>
        {/* Add more patient details here */}
      </div>
    </section>
  );
}

export default PatientInfo;
