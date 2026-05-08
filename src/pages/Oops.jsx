import React from "react";
import "./Oops.css";
import background from "../assets/images/paak-man-logo.png";
import buttonImg from "../assets/images/Button.png";
import oopsImg from "../assets/Images/oops.png";
const Oops = () => {
  const handleRetry = () => {
    alert("Try Again Clicked!");
  };
  return (
    <div
      className="pm-oops-page"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className="pm-oops-wrapper">
        <img
          src={oopsImg}
          alt="Oops"
          className="pm-oops-image"
        />
      </div>
      <button
        className="pm-try-btn"
        onClick={handleRetry}
      >
        <img
          src={buttonImg}
          alt="Button"
          className="pm-btn-bg"
        />
      </button>
    </div>
  );
};
export default Oops;