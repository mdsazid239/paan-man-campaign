import React, { useEffect, useState } from "react";
import "./Congratulations.css";
import background from "../assets/images/paak-man-logo.png";
import gubara from "../assets/Images/gubara.png";
const Congratulations = () => {
  const [explode, setExplode] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setExplode(true);
      setTimeout(() => {
        setExplode(false);
      }, 1200);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      className="pm-congrats-page"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className="pm-burst-container">
        <img
          src={gubara}
          alt="balloon"
          className={`pm-main-balloon ${
            explode ? "pm-hide-balloon" : ""
          }`}
        />
        {explode &&
          [...Array(30)].map((_, index) => (
            <span
              key={index}
              className="pm-blast-piece"
              style={{
                "--x": `${Math.random() * 500 - 250}px`,
                "--y": `${Math.random() * 500 - 250}px`,
                "--rotate": `${Math.random() * 720}deg`,
              }}
            ></span>
          ))}
      </div>
      <h1 className="pm-title">Congratulations!</h1>
      <button className="pm-btn">
        Collect Your Reward From
        <br />
        Our Representative
      </button>
    </div>
  );
};
export default Congratulations;