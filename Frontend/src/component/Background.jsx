import React from "react";
import back1 from "../assets/back1.jpg";
import back2 from "../assets/back2.jpg";
import back3 from "../assets/back3.jpg";
import back4 from "../assets/back4.jpg";
import "./Background.css";

function Background({ heroCount }) {
  let src;
  switch (heroCount) {
    case 0:
      src = back2;
      break;
    case 1:
      src = back1;
      break;
    case 2:
      src = back3;
      break;
    case 3:
      src = back4;
      break;
    default:
      src = back1;
  }

  return <img src={src} alt="Background" className="background-image" />;
}

export default Background;
