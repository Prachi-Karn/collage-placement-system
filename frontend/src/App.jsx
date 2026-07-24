import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import StudentLogin from './StudentLogin';
import AdminLogin from './AdminLogin';
import RecruiterLogin from './RecruiterLogin';
import StudentList from './StudentList';
import AdminList from './AdminList';
import RecruiterList from './RecruiterList';
import  StudentDashboard from './StudentDashboard';
import AdminDashboard from './AdminDashboard';
import RecruiterDashboard from './RecruiterDashboard';
function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo"><h2>🎓 Placement Management</h2></div>
          <ul className="nav-links">
            <li><a onClick={() => navigate('/')}>Home</a></li>
            <li><a>About</a></li>
            <li><a>Contact</a></li>
          </ul>
        </div>
      </nav>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Collage Placement System</h1>
          <p className="hero-subtitle">Secure your future with our comprehensive placement management platform</p>
        </div>
        <div className="hero-background"></div>
      </section>
      {/* Image Section with Text Overlay */}
<section className="image-section">
  <div className="image-container-full">
    <img 
      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop" 
      alt="Students in Placement" 
      className="section-image-full"
    />
    <div className="image-overlay-text">
      <h2>Prepare for Success 🎯</h2>
      <p>Connect with top companies and secure your future</p>
    </div>
  </div>
</section>
      <section className="login-section">
        <div className="login-container">
          <h2 className="section-title">Get Started</h2>
          <p className="section-subtitle">Choose your role to continue</p>
          <div className="login-options">
            <div className="login-card student-card">
              <div className="card-icon">👨‍🎓</div>
              <h3>Student Login</h3>
              <p>Access your profile, job opportunities, and placement status</p>
              <button className="btn btn-primary" onClick={() => navigate('/StudentLogin')}>Login as Student</button>
            </div>
            <div className="login-card admin-card">
              <div className="card-icon">👨‍💼</div>
              <h3>Admin Login</h3>
              <p>Manage students, recruiters, and placement drives</p>
              <button className="btn btn-secondary" onClick={() => navigate('/AdminLogin')}>Login as Admin</button>
            </div>
            <div className="login-card recruiter-card">
              <div className="card-icon">🏢</div>
              <h3>Recruiter Login</h3>
              <p>Post jobs, view candidates, and manage hiring process</p>
              <button className="btn btn-tertiary" onClick={() => navigate('/RecruiterLogin')}>Login as Recruiter</button>
            </div>
          </div>
        </div>
      </section>
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-item"><div className="feature-icon">⚡</div><h3>Fast & Efficient</h3></div>
            <div className="feature-item"><div className="feature-icon">🔒</div><h3>Secure</h3></div>
            <div className="feature-item"><div className="feature-icon">📊</div><h3>Analytics</h3></div>
            <div className="feature-item"><div className="feature-icon">🤝</div><h3>Network</h3></div>
          </div>
        </div>
      </section>
      <footer className="footer"><div className="footer-content"><p>&copy; 2024 Collage Placement System</p></div></footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/StudentList" element={<StudentList />} />
        <Route path="/AdminList" element={<AdminList />} />
        <Route path="/RecruiterList" element={<RecruiterList />} />
        <Route path="/StudentLogin" element={<StudentLogin />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/RecruiterLogin" element={<RecruiterLogin />} />
        <Route path="/StudentDashboard" element={<StudentDashboard />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/RecruiterDashboard" element={<RecruiterDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;