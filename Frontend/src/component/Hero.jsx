import React from "react";
import { FaCircle } from "react-icons/fa";
import "./Hero.css";

function Hero({ heroData, heroCount, setHeroCount }) {
  return (
    <div className="hero-container">
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>

      <div className="hero-dots">
        {[0, 1, 2, 3].map((idx) => (
          <FaCircle
            key={idx}
            className={`dot ${heroCount === idx ? "active" : ""}`}
            onClick={() => setHeroCount(idx)}
          />
        ))}
      </div>
    </div>
  );
}

export default Hero;
