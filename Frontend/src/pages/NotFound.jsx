import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "80vh",
      backgroundColor: "#222",
      color: "#fff",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "5rem", color: "#ff9800" }}>404</h1>
      <p style={{ fontSize: "1.5rem" }}>Page Not Found</p>
      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#ff9800",
          color: "#222",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "1rem"
        }}
      >
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
