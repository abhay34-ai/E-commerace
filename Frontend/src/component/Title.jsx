import React from "react";
import "./Title.css";

function Title({ text1, text2 }) {
  return (
    <div className="title-container">
      <h1 className="title-text">{text1}</h1>
      <h1 className="title-text">{text2}</h1>
    </div>
  );
}

export default Title;
