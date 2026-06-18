import React from 'react'
import "./Rooms.css";
import { useNavigate } from "react-router-dom";
import nonAcSingle from "./assets/nonac-single.jpg";
import nonAcDouble from "./assets/nonac-double.jpg";
import nonAcFour from "./assets/nonac-four.jpg";
import acSingle from "./assets/ac-single.jpg";
import acDouble from "./assets/ac-double.jpg";
import acFour from "./assets/ac-four.jpg";

function Rooms() {
  const navigate = useNavigate();
  
  const handleBookNow = () => {
    navigate('/BookNow');
  }

  return (
    <div className="rooms-page">
      <h1>Available Rooms</h1>
     <h2>Non-AC Rooms</h2>
      <div className="rooms-grid">
        
        <div className="room-card">
          <img src={nonAcSingle} alt="Single Room" />
          <div className="room-info">
            <h3>Single Rooms</h3>
            <p>Price: ₹8000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

        <div className="room-card">
          <img src={nonAcDouble} alt="Two Sharing Room" />
          <div className="room-info">
            <h3>Two Sharing Rooms</h3>
            <p>Price: ₹7000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

        <div className="room-card">
          <img src={nonAcFour} alt="Four Sharing Room" />
          <div className="room-info">
            <h3>Four Sharing Rooms</h3>
            <p>Price: ₹6000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

      </div>
 <h2>AC Rooms</h2>
      <div className="rooms-grid">
        
        <div className="room-card">
          <img src={acSingle} alt="Single AC Room" />
          <div className="room-info">
            <h3>Single AC Rooms</h3>
            <p>Price: ₹9000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

        <div className="room-card">
          <img src={acDouble} alt="Two Sharing AC Room" />
          <div className="room-info">
            <h3>Two Sharing AC Rooms</h3>
            <p>Price: ₹8000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

        <div className="room-card">
          <img src={acFour} alt="Four Sharing AC Room" />
          <div className="room-info">
            <h3>Four Sharing AC Rooms</h3>
            <p>Price: ₹7000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Rooms;