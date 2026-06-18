import "./login.css";
import React from "react";
import { Link } from "react-router-dom";
function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        
        <form>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              id="email" 
              className="form-control"
              placeholder="Enter email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input 
              type="password" 
              id="password" 
              className="form-control"
              placeholder="Enter password"
            />
          </div>

          <Link to="/Home">
            <button className="login-btn">Login</button>
          </Link>
          <p className="text-center text-white mb-0">
            Don't have an account?{" "}
            <Link to="/signup">Signup</Link>
          </p>
          
        </form>
      </div>
    </div>
  )
}

export default Login;