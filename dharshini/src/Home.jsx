import React from 'react'
import "./Home.css";
import {Link} from "react-router-dom";
import roomImage from "./assets/room.jpg";
function Home() {
  return (
    <div className="home-page">
    <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">⌂</span>
          <h1>Comfort Hostel Stay</h1>
        </div>
        
        <div className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/facilities">Facilities</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="login-btn">Login</Link>
        </div>
      </nav>
       <div className="hero-section">
        <img src={roomImage} alt="Comfort Hostel Stay"/>
      </div>
<div className="bottom-section">
        <div className="reviews">
          <h2>Reviews</h2>
          <div className="review-card">
            <img src="https://i.pravatar.cc/50?img=1" alt="Akila"/>
            <div>
              <h4>Akila</h4>
              <p>All Facilities are Good</p>
              <span>★★★★★</span>
            </div>
          </div>
          <div className="review-card">
            <img src="https://i.pravatar.cc/50?img=5" alt="Dharshini" />
            <div>
              <h4>Dharshini</h4>
              <p>Food provided is good.</p>
              <span>★★★★★</span>
            </div>
          </div>
        </div>

        <div className="contact">
          <h2>Contact Us :</h2>
          <p><strong>Address:</strong></p>
          <p>123 Main Street,<br/>Chennai, Tamil Nadu,<br/>India</p>
          <p><strong>Email:</strong></p>
          <p>example@gmail.com</p>
          <p><strong>Phone:</strong></p>
          <p>+91 9876543210</p>
        </div>
      </div>
    </div>
  );
}
export default Home;