import React, { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  
  // 1. Store what user types
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // 2. Store error message
  const [error, setError] = useState('');
  
  // 3. Show/hide password
  const [showPassword, setShowPassword] = useState(false);
  
  // 4. Loading when clicking login
  const [loading, setLoading] = useState(false);

  // This runs when user clicks Login button
  const handleLogin = (e) => {
    e.preventDefault(); // Stop page from refreshing
    setError(''); // Clear old errors

    // Step 1: Check if email is empty
    if (email === '') {
      setError('Please enter your email');
      return;
    }

    // Step 2: Check if email has @ and .
    if (!email.includes('@') ||!email.includes('.')) {
      setError('Please enter a valid email');
      return;
    }

    // Step 3: Check if password is empty
    if (password === '') {
      setError('Please enter your password');
      return;
    }

    // Step 4: Check password length
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    // Step 5: Show loading
    setLoading(true);

    // Step 6: Wait 1 second to look real
    setTimeout(() => {
      // Get all users from browser storage
      const users = JSON.parse(localStorage.getItem('users')) || [];
      
      // Find user with this email
      const foundUser = users.find(user => user.email === email);

      // If no user found
      if (!foundUser) {
        setError('No account found. Please signup first.');
        setLoading(false);
        return;
      }

      // If password wrong
      if (foundUser.password!== password) {
        setError('Wrong password. Try again.');
        setLoading(false);
        return;
      }

      // If everything correct - save login info
      localStorage.setItem('currentUser', JSON.stringify({
        email: foundUser.email,
        name: foundUser.name
      }));

      // Go to home page
      navigate('/Home');
      
    }, 1000); // 1 second delay
  }

  return (
    <div className="container">
      <div className="box">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleLogin}>
          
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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
             
          
            </div>
          </div>

          {/* Show error if any */}
          {error && <div className="error-banner">{error}</div>}

          {/* Login Button */}
          <button type="submit" className="btn" disabled={loading}>
            {loading? 'Logging in...' : 'Login'}
          </button>

          <div className="links">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <p className="footer">
            Don't have an account? <Link to="/signup">Signup</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;