import React, { useRef } from "react";
import logo from "../assets/Images/paak-man-chasma.png";
import bg from "../assets/images/paak-man-logo.png";
import "./Verification.css";

export default function Verification() {
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");

    e.target.value = value;

    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !e.target.value &&
      index > 0
    ) {
      inputsRef.current[index - 1].focus();
    }
  };

  return (
    <div className="pm-verification-page">
      <img src={bg} alt="" className="pm-verification-bg" />

      <div className="pm-verification-overlay">
        <img src={logo} alt="Paak Man" className="pm-verification-logo" />

        <h2>Verification</h2>

        <div className="pm-otp-boxes">
          {[0, 1, 2, 3].map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              inputMode="numeric"
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <button className="pm-verify-btn">VERIFY CODE</button>
      </div>
    </div>
  );
}