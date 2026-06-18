import React, { useState } from 'react'
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">Feel free to contact our hostel management anytime</p>

      <div className="contact-container">
        
        <div className="info-card">
          <h2>Hostel Information</h2>
          
          <div className="info-item">
            <h3>📍 Address</h3>
            <p>12 Main Road, Chennai</p>
          </div>

          <div className="info-item">
            <h3>📞 Phone</h3>
            <p>+91 9876543210</p>
          </div>

          <div className="info-item">
            <h3>✉️ Email</h3>
            <p>comfortstay@gmail.com</p>
          </div>

          <div className="info-item">
            <h3>🕐 Working Hours</h3>
            <p>Open 24/7</p>
          </div>
        </div>

        <div className="form-card">
          <h2>Send Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input 
                type="text" 
                name="name"
                placeholder="Enter your name" 
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email" 
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <input 
              type="text" 
              name="subject"
              placeholder="Subject" 
              value={formData.subject}
              onChange={handleChange}
              required
            />
            
            <textarea 
              name="message"
              placeholder="Write your message" 
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;