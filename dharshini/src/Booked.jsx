import React from 'react'
import "./Booked.css";

function Booked() {
  return (
    <div className="success-container">
      <div className="success-box">
        
        <div className="success-icon">✓</div>

        <h1>Your booking has been Submitted</h1>
        
        <p>We will get back to you after checking the availabilities</p>

      </div>
    </div>
  );
}

export default Booked;