import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import "./Login.css"; // Reuse same CSS

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = (e) => {
    e.preventDefault();
    
    // Hardcoded admin for now - simple way
    if (email === 'admin@gmail.com' && password === 'admin@123') {
      localStorage.setItem('currentUser', JSON.stringify({
        email: email,
        name: 'Admin',
        role: 'admin' // ← This is important
      }));
      navigate('/AdminDashboard');
    } else {
      setError('Wrong admin details');
    }
  }

  return (
    <div className="container">
      <div className="box">
        <h2>Admin Login</h2>
        <p className="subtitle">Only for hostel management</p>

        <form onSubmit={handleAdminLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@hostel.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="error-banner">{error}</div>}

          <button type="submit" className="btn">Login as Admin</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;