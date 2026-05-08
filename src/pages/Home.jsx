import React, { useEffect, useState } from "react";
import popupLogo from "../assets/images/paak-man-logo1.png";
import background from "../assets/images/paak-man-logo.png";
const Home = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="pm-home-container"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="pm-overlay"></div>

      <div className="pm-content">
        {showPopup && (
          <div className="pm-popup-animation">
            <img
              src={popupLogo}
              alt="Paak Man"
              className="pm-popup-logo"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Home;