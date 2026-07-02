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

  // WhatsApp & Call functions
  const handleWhatsApp = (roomName, price) => {
    const whatsappNumber = "916374959348"; // Change to your number
    const text = `Hi, I'm interested in ${roomName} at ₹${price}/month. Is it available?`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }

  const handleCall = () => {
    const phone = "+919876543210"; 
    window.location.href = `tel:${phone}`;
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

            {/* Enquiry buttons for this room */}
            <div className="enquiry-buttons">
              <button className="whatsapp-btn" onClick={() => handleWhatsApp("Single Room Non-AC", 8000)}>
                💬 WhatsApp
              </button>
              <button className="call-btn" onClick={handleCall}>
                📞 Call
              </button>
            </div>
          </div>
        </div>

        <div className="room-card">
          <img src={nonAcDouble} alt="Two Sharing Room" />
          <div className="room-info">
            <h3>Two Sharing Rooms</h3>
            <p>Price: ₹7000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>

            <div className="enquiry-buttons">
              <button className="whatsapp-btn" onClick={() => handleWhatsApp("Two Sharing Room Non-AC", 7000)}>
                💬 WhatsApp
              </button>
              <button className="call-btn" onClick={handleCall}>
                📞 Call
              </button>
            </div>
          </div>
        </div>

        <div className="room-card">
          <img src={nonAcFour} alt="Four Sharing Room" />
          <div className="room-info">
            <h3>Four Sharing Rooms</h3>
            <p>Price: ₹6000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>

            <div className="enquiry-buttons">
              <button className="whatsapp-btn" onClick={() => handleWhatsApp("Four Sharing Room Non-AC", 6000)}>
                💬 WhatsApp
              </button>
              <button className="call-btn" onClick={handleCall}>
                📞 Call
              </button>
            </div>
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

            <div className="enquiry-buttons">
              <button className="whatsapp-btn" onClick={() => handleWhatsApp("Single Room AC", 9000)}>
                💬 WhatsApp
              </button>
              <button className="call-btn" onClick={handleCall}>
                📞 Call
              </button>
            </div>
          </div>
        </div>

        <div className="room-card">
          <img src={acDouble} alt="Two Sharing AC Room" />
          <div className="room-info">
            <h3>Two Sharing AC Rooms</h3>
            <p>Price: ₹8000</p>
            <button className="book-btn" onClick={handleBookNow}>Book Now</button>

            <div className="enquiry-buttons">
              <button className="whatsapp-btn" onClick={() => handleWhatsApp("Two Sharing Room AC", 8000)}>
                💬 WhatsApp
              </button>
              <button className="call-btn" onClick={handleCall}>
                📞 Call
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Rooms;