import React, { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  
  // 1. Store what user types - separate boxes, easy to see
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // 2. Store error message
  const [error, setError] = useState('');
  
  // 3. Show/hide password
  const [showPassword, setShowPassword] = useState(false);
  
  // 4. Loading when clicking signup
  const [loading, setLoading] = useState(false);
  
  // 5. Password strength text
  const [strength, setStrength] = useState('');

  // Check password strength - simple version
  const checkStrength = (pass) => {
    if (pass.length === 0) {
      setStrength('');
      return;
    }
    if (pass.length < 4) {
      setStrength('Weak');
    } else if (pass.length < 6) {
      setStrength('Medium');
    } else {
      setStrength('Strong');
    }
  }

  // This runs when user clicks Signup button
  const handleSignup = (e) => {
    e.preventDefault(); // Stop page from refreshing
    setError(''); // Clear old errors

    // Step 1: Check name
    if (name.trim() === '') {
      setError('Please enter your name');
      return;
    }
    if (name.trim().length < 3) {
      setError('Name must be at least 3 characters');
      return;
    }

    // Step 2: Check email
    if (email === '') {
      setError('Please enter your email');
      return;
    }
    if (!email.includes('@') ||!email.includes('.')) {
      setError('Please enter a valid email');
      return;
    }

    // Step 3: Check password
    if (password === '') {
      setError('Please enter a password');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    // Step 4: Check confirm password
    if (password!== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Step 5: Show loading
    setLoading(true);

    // Step 6: Wait 1 second to look real
    setTimeout(() => {
      // Get all existing users
      const users = JSON.parse(localStorage.getItem('users')) || [];
      
      // Check if email already exists
      const emailExists = users.find(user => user.email === email);

      if (emailExists) {
        setError('Email already registered. Please login instead.');
        setLoading(false);
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: email,
        password: password
      };

      // Add to users list and save
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      // Success - go to login page
      alert('Account created successfully! Please login.');
      navigate('/');
      
    }, 1000);
  }

  return (
    <div className="container">
      <div className="box">
        <h2>Create Account</h2>
        <p className="subtitle">Join us today</p>

        <form onSubmit={handleSignup}>
          
          {/* Name Input */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Email Input */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label>Password</label>
            <div className="password">
              <input
                type={showPassword? "text" : "password"}
                placeholder="Create password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  checkStrength(e.target.value); // Check strength when typing
                }}
                disabled={loading}
              />
             
            </div>
            {/* Show strength if password not empty */}
            {password && (
              <div className="password-strength">
                Strength: {strength}
              </div>
            )}
          </div>

          {/* Confirm Password Input */}
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type={showPassword? "text" : "password"}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Show error if any */}
          {error && <div className="error-banner">{error}</div>}

          {/* Signup Button */}
          <button type="submit" className="btn" disabled={loading}>
            {loading? 'Creating account...' : 'Signup'}
          </button>

          <p className="footer">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;