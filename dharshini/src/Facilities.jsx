import React from 'react'
import "./Facilities.css";
import wifiImg from "./assets/wifi.jpg";
import security from "./assets/security.jpg";
import food from "./assets/food.jpg";
import laundry from "./assets/laundry.jpg";
import power from "./assets/power.jpg";
import water from "./assets/water.jpg";

function Facilities() {
  return (
    <div className="facilities-page">
      <div className="facilities-grid">
       <div className="facility-card active">
        <img src={wifiImg} alt="Wifi Router" />
          <h3>Free Wifi</h3>
          <p className="sub-title">High Speed Internet</p>
          
          <p className="desc">
            Unlimited high-speed WiFi available for all students with 24/7 connectivity.
          </p>
        </div>
      <div className="facility-card">
          <img src={security} alt="Security" />
          <h3>24/7 Security</h3>
          <p className="sub-title">CCTV & Guard</p>
        </div>
   <div className="facility-card">
          <img src={food} alt="Healthy Food" />
          <h3>Healthy Food</h3>
          <p className="sub-title">Hygienic & Tasty</p>
        </div>
     <div className="facility-card">
          <img src={laundry} alt="Laundry" />
          <h3>Laundry</h3>
          <p className="sub-title">Wash & Fold</p>
        </div>
    <div className="facility-card">
          <img src={power} alt="Power Backup" />
          <h3>Power Backup</h3>
          <p className="sub-title">24/7 Electricity</p>
        </div>
     <div className="facility-card">
          <img src={water} alt="RO Water" />
          <h3>RO Water</h3>
          <p className="sub-title">RO drinking water</p>
        </div>

      </div>
    </div>
  );
}

export default Facilities;