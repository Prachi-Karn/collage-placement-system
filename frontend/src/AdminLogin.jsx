import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    alert('✅ Admin Login Successful!');
    navigate('/AdminList');
  };

  return (
    <div className="login-page">
      <button className="back-button" onClick={() => navigate('/AdminDashboard')}>← Back to Home</button>
      <div className="login-container">
        <div className="login-left admin-left">
          <div className="login-brand">
            <h1>👨‍💼</h1>
            <h2>Admin Portal</h2>
          </div>
        </div>
        <div className="login-right">
          <div className="login-box">
            <h3>Admin Login</h3>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label>Admin Email</label>
                <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button type="submit" className="btn-login admin-btn">Sign In as Admin</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;