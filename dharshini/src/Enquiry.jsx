import React, { useState } from 'react';
import './Enquiry.css';

function EnquirySection({ roomName, hostelPhone = "+916374959348", whatsappNumber = "6374959348" }) {

  // 1. Show or hide the form
  const [showForm, setShowForm] = useState(false);

  // 2. Store what user types - separate boxes, easy
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [message, setMessage] = useState('');

  // 3. Show success message after submit
  const [submitted, setSubmitted] = useState(false);

  // 4. Store error message
  const [error, setError] = useState('');

  // This runs when user clicks "Send Enquiry"
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page refresh
    setError(''); // Clear old errors

    // Step 1: Check if name is empty
    if (name === '') {
      setError('Please enter your name');
      return;
    }

    // Step 2: Check if phone is empty
    if (phone === '') {
      setError('Please enter your phone number');
      return;
    }

    // Step 3: Check if phone has 10 digits
    if (phone.length < 10) {
      setError('Phone number must be 10 digits');
      return;
    }

    // Step 4: Save enquiry to browser storage
    const enquiries = JSON.parse(localStorage.getItem('hostelEnquiries')) || [];

    const newEnquiry = {
      id: Date.now(),
      room: roomName,
      name: name,
      phone: phone,
      checkIn: checkIn,
      checkOut: checkOut,
      message: message,
      date: new Date().toLocaleDateString()
    };

    enquiries.push(newEnquiry);
    localStorage.setItem('hostelEnquiries', JSON.stringify(enquiries));

    // Step 5: Show success message
    setSubmitted(true);

    // Step 6: After 2 seconds, close form and clear data
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setName('');
      setPhone('');
      setCheckIn('');
      setCheckOut('');
      setMessage('');
    }, 2000);
  }

  // WhatsApp button click
  const handleWhatsApp = () => {
    const text = `Hi, I'm interested in ${roomName || 'your hostel'}. Can you share availability and price?`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  }

  // Call button click
  const handleCall = () => {
    window.location.href = `tel:${hostelPhone}`;
  }

  // Get today's date for date input
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="enquiry-section">
      <h3>Quick Enquiry</h3>
      <p>Have questions? Contact us instantly</p>

      {/* 3 Buttons */}
      <div className="enquiry-buttons">
        <button className="whatsapp-btn" onClick={handleWhatsApp}>
          💬 WhatsApp Us
        </button>

        <button className="call-btn" onClick={handleCall}>
          📞 Call Now
        </button>

        <button className="form-btn" onClick={() => setShowForm(!showForm)}>
          📝 {showForm? 'Close Form' : 'Enquiry Form'}
        </button>
      </div>

      {/* Show form only when button clicked */}
      {showForm && (
        <form className="enquiry-form" onSubmit={handleSubmit}>

          {/* If submitted show success, else show form */}
          {submitted? (
            <div className="success-msg">✅ Enquiry sent! We'll call you back soon.</div>
          ) : (
            <>
              {/* Name and Phone */}
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {/* Check In and Check Out */}
              <div className="form-row">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={today}
                />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || today}
                />
              </div>

              {/* Message box */}
              <textarea
                placeholder="Your message / questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="3"
              />

              {/* Show error if any */}
              {error && <div className="error-msg">{error}</div>}

              {/* Submit button */}
              <button type="submit" className="submit-enquiry-btn">
                Send Enquiry
              </button>
            </>
          )}
        </form>
      )}
    </div>
  );
}

export default EnquirySection;