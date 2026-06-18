import React from 'react'
import { useNavigate } from "react-router-dom";  // 1. ADD THIS
import "./BookNow.css";

function BookNow() {
  const navigate = useNavigate(); 

  const handleSubmit = (e) => { 
    e.preventDefault();           
    navigate('/booked');          
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-11 col-md-6 col-lg-5 mt-4">
          
          <h2 className="text-center mb-1">Book a Room</h2>
          
          <form onSubmit={handleSubmit}> 
            <div className="mb-2">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="mobile" className="form-label">Mobile number</label>
              <input
                type="tel"
                className="form-control"
                id="mobile"
                placeholder="Enter your number"
                required
              />
            </div>

            <div className="mb-2">
              <label htmlFor="duration" className="form-label">Duration</label>
              <select
                className="form-select"
                id="duration"
                required
              >
                <option value="">select duration</option>
                <option value="1 month">One Month</option>
                <option value="3 month">Three Months</option>
                <option value="6 month">Six Months</option>
                <option value="1 year">One Year</option>
              </select>
            </div>

            <div className="mb-2">
              <label htmlFor="checkin" className="form-label">Check-in Date</label>
              <input
                type="date"
                className="form-control"
                id="checkin"
                required
              />
            </div>

            <button
              type="submit"
              className="btn-login w-100 mb-3"
            >
              Submit Booking
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default BookNow;