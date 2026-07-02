import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css'; // ← Add this line

function AdminDashboard() {
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const user = JSON.parse(localStorage.getItem('currentUser'));

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
    
    const savedEnquiries = JSON.parse(localStorage.getItem('hostelEnquiries')) || [];
    setEnquiries(savedEnquiries);
  }, []);

  const deleteEnquiry = (id) => {
    const updated = enquiries.filter(item => item.id !== id);
    setEnquiries(updated);
    localStorage.setItem('hostelEnquiries', JSON.stringify(updated));
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Enquiries</h3>
          <p>{enquiries.length}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Enquiries</h3>
          <p>{enquiries.filter(e => e.date === new Date().toLocaleDateString()).length}</p>
        </div>
      </div>
      
      <div className="enquiries-section">
        <h2>All Enquiries</h2>
        
        {enquiries.length === 0 ? (
          <div className="no-data">No enquiries yet</div>
        ) : (
          <table className="enquiries-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Room</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map(item => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.phone}</td>
                  <td>{item.room}</td>
                  <td>{item.checkIn}</td>
                  <td>{item.checkOut}</td>
                  <td>{item.message}</td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteEnquiry(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;