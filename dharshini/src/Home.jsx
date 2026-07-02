import React, { useState, useEffect } from 'react'
import "./Home.css";
import { Link } from "react-router-dom";
import roomImage from "./assets/room.jpg";

function Home() {
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', text: '', rating: 5 });
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem('hostelReviews')) || [
      { id: 1, name: 'Akila', text: 'All Facilities are Good', rating: 5, img: 'https://i.pravatar.cc/50?img=1', date: '2026-01-15', userId: null },
      { id: 2, name: 'Dharshini', text: 'Food provided is good.', rating: 5, img: 'https://i.pravatar.cc/50?img=5', date: '2026-01-16', userId: null }
    ];
    setReviews(savedReviews);

    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) setCurrentUser(user);
  }, []);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() ||!newReview.text.trim()) {
      alert('Please fill all fields');
      return;
    }

    const review = {
      id: Date.now(),
      name: newReview.name.trim(),
      text: newReview.text.trim(),
      rating: newReview.rating,
      img: `https://i.pravatar.cc/50?img=${Math.floor(Math.random() * 70)}`,
      date: new Date().toISOString().split('T')[0],
      userId: currentUser?.email || null
    };

    const updatedReviews = [review,...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('hostelReviews', JSON.stringify(updatedReviews));
    setNewReview({ name: currentUser?.name || '', text: '', rating: 5 });
    setShowReviewForm(false);
  }

  const handleDeleteReview = (id) => {
    if (window.confirm('Delete this review?')) {
      const updated = reviews.filter(r => r.id!== id);
      setReviews(updated);
      localStorage.setItem('hostelReviews', JSON.stringify(updated));
    }
  }

  const handleLikeReview = (id) => {
    const updated = reviews.map(r =>
      r.id === id? {...r, likes: (r.likes || 0) + 1 } : r
    );
    setReviews(updated);
    localStorage.setItem('hostelReviews', JSON.stringify(updated));
  }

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
          <Link to="/Enquiry">Enquiry</Link>
          {currentUser?
            <span className="login-btn">Hi, {currentUser.name}</span> :
            <Link to="/" className="login-btn">Login</Link>
          }
        </div>
      </nav>

      <div className="hero-section">
        <img src={roomImage} alt="Comfort Hostel Stay"/>
      </div>

      <div className="bottom-section">
        <div className="reviews">
          <div className="reviews-header">
            <h2>Reviews ({reviews.length})</h2>
            {currentUser? (
              <button
                className="add-review-btn"
                onClick={() => {
                  setShowReviewForm(!showReviewForm);
                  setNewReview(prev => ({...prev, name: currentUser.name }));
                }}
              >
                {showReviewForm? 'Cancel' : '+ Add Review'}
              </button>
            ) : (
              <Link to="/" className="add-review-btn">Login to Review</Link>
            )}
          </div>

          {showReviewForm && currentUser && (
            <form className="review-form" onSubmit={handleAddReview}>
              <input
                type="text"
                placeholder="Your Name"
                value={newReview.name}
                onChange={(e) => setNewReview({...newReview, name: e.target.value })}
                required
              />
              <textarea
                placeholder="Share your experience..."
                value={newReview.text}
                onChange={(e) => setNewReview({...newReview, text: e.target.value })}
                rows="3"
                required
              />
              <div className="rating-row">
                <label>Rating: </label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value) })}
                >
                  <option value="5">5 ★★★★★</option>
                  <option value="4">4 ★★★★</option>
                  <option value="3">3 ★★★</option>
                  <option value="2">2 ★★</option>
                  <option value="1">1 ★</option>
                </select>
                <button type="submit" className="submit-review-btn">Post Review</button>
              </div>
            </form>
          )}

          {reviews.map(review => (
            <div key={review .id} className="review-card">
              <img src={review.img} alt={review.name} />
              <div>
                <div className="review-top">
                  <h4>{review.name}</h4>
                  <span className="review-date">{review.date}</span>
                </div>
                <p>{review.text}</p>
                <div className="review-bottom">
                  <span className="rating">{'★'.repeat(review.rating)}</span>
                  <div className="review-actions">
                    <button className="like-btn" onClick={() => handleLikeReview(review.id)}>
                      👍 {review.likes || 0}
                    </button>
                    {currentUser?.email === review.userId && (
                      <button className="delete-btn" onClick={() => handleDeleteReview(review.id)}>
                        🗑️ Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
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