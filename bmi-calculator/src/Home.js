
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Welcome to the BMI Calculator</p>
      <p>Enter your height and weight to calculate BMI.</p>

      <button onClick={() => navigate("/bmi")}>
        Get Started
      </button>
    </div>
  );
}

export default Home;
