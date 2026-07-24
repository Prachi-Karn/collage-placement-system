import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

function StudentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    if (!email.includes('@')) {
      setError('Invalid email format');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    alert('✅ Login Successful!');
    localStorage.setItem('userEmail', email);
    navigate('/StudentList');
  };

  return (
    <div className="login-page">
      <button className="back-button" onClick={() => navigate('/StudentDashboard')}>← Back to Home</button>
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <h1>🎓</h1>
            <h2>Student Portal</h2>
            <p>Secure login to access your placement dashboard</p>
          </div>
        </div>
        <div className="login-right">
          <div className="login-box">
            <h3>Welcome Back</h3>
            <p className="login-subtitle">Sign in to your account</p>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" className="form-input" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-input" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button type="submit" className="btn-login">Sign In</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;