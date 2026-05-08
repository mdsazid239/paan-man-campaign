import React from "react";
import "./Win.css";
import logo from "../assets/Images/paan-man-chasma1.png";
import bg from "../assets/images/paak-man-logo.png";
import win from "../assets/images/win.png";
const Win = () => {
  return (
    <div
      className="pm-win-page"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="pm-win-container">
        <div className="pm-win-card">
          {/* PACMAN IMAGE */}
          <img
            src={logo}
            alt="pacman"
            className="pm-main-image"
          />
          {/* WIN IMAGE */}
          <img
            src={win}
            alt="win"
            className="pm-win-logo"
          />
          <p className="pm-win-text">
            Score Above 500 To
          </p>
          <p className="pm-reward-text">
            A Reward!
          </p>
          <button className="pm-play-btn">
            PLAY!
          </button>
        </div>
      </div>
    </div>
  );
};
export default Win;