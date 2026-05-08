import React from "react";
import logo from "../assets/images/paak-man-logo1.png";
import bg from "../assets/images/paak-man-logo.png";
import "./Registration.css";
export default function Registration() {
  return (
    <div
      className="pm-register-page"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="pm-register-overlay">
        <img src={logo} alt="Paak Man" className="pm-logo" />

        <h2>Registration</h2>

        <form className="pm-form">
          <input type="text" placeholder="Full Name" />
          <input type="tel" placeholder="Mobile No." />

          <h3>Are you above 18?</h3>

          <div className="pm-age-btns">
            <button type="button">Yes</button>
            <button type="button">No</button>
          </div>

          <label className="pm-checkbox">
            <input type="checkbox" />
            <span>I accept all terms and conditions</span>
          </label>

          <button type="submit" className="pm-submit-btn">
            GET CODE
          </button>
        </form>
      </div>
    </div>
  );
}
