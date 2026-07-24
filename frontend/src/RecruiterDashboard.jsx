import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function RecruiterDashboard() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  
  const [recruiters, setRecruiters] = useState([
    { id: 1, company: 'Acme Corporation', contactPerson: 'John Doe', email: 'hr@acme.com', industry: 'IT', jobsPosted: 5, status: 'Active' },
    { id: 2, company: 'TechFlow Solutions', contactPerson: 'Sarah Smith', email: 'recruit@techflow.com', industry: 'Software', jobsPosted: 3, status: 'Active' },
    { id: 3, company: 'Global Finance Inc', contactPerson: 'Mike Johnson', email: 'careers@globalfinance.com', industry: 'Finance', jobsPosted: 2, status: 'Active' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    company: '',
    contactPerson: '',
    email: '',
    industry: '',
    jobsPosted: 0,
    status: 'Active'
  });

  const handleAdd = () => {
    setEditingId(null);
    setFormData({ company: '', contactPerson: '', email: '', industry: '', jobsPosted: 0, status: 'Active' });
    setShowModal(true);
  };

  const handleEdit = (recruiter) => {
    setEditingId(recruiter.id);
    setFormData(recruiter);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure?')) {
      setRecruiters(recruiters.filter(r => r.id !== id));
      alert('Recruiter deleted!');
    }
  };

  const handleSave = () => {
    if(!formData.company || !formData.contactPerson || !formData.email || !formData.industry) {
      alert('Please fill all fields!');
      return;
    }

    if(editingId) {
      setRecruiters(recruiters.map(r => r.id === editingId ? { ...formData, id: editingId } : r));
      alert('Recruiter updated!');
    } else {
      const newRecruiter = { ...formData, id: Date.now() };
      setRecruiters([...recruiters, newRecruiter]);
      alert('Recruiter added!');
    }
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/')}>← Home</button>
          <h1>🏢 Recruiter Dashboard</h1>
        </div>
        <div className="header-right">
          <p className="user-email">{userEmail}</p>
          <button className="logout-btn" onClick={() => {
            localStorage.clear();
            navigate('/');
          }}>Logout</button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome Recruiter! 🎓</h2>
          <p>Manage all recruiters and their job postings</p>
        </div>

        <div className="students-section">
          <div className="section-header">
            <h2>🏢 Recruiter List</h2>
            <button className="add-btn-primary" onClick={handleAdd}>+ Add Recruiter</button>
          </div>

          <div className="table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Contact Person</th>
                  <th>Email</th>
                  <th>Industry</th>
                  <th>Jobs Posted</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recruiters.map(recruiter => (
                  <tr key={recruiter.id}>
                    <td>{recruiter.company}</td>
                    <td>{recruiter.contactPerson}</td>
                    <td>{recruiter.email}</td>
                    <td>{recruiter.industry}</td>
                    <td>{recruiter.jobsPosted}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: recruiter.status === 'Active' ? '#28a745' : '#dc3545' }}>
                        {recruiter.status}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(recruiter)}>✏️ Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(recruiter.id)}>🗑️ Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="count-info">
            <p>Total Recruiters: <strong>{recruiters.length}</strong></p>
            <p>Active: <strong>{recruiters.filter(r => r.status === 'Active').length}</strong></p>
            <p>Total Jobs Posted: <strong>{recruiters.reduce((sum, r) => sum + r.jobsPosted, 0)}</strong></p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? '✏️ Edit Recruiter' : '➕ Add Recruiter'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Company Name:</label>
              <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Enter company name" />
            </div>

            <div className="form-group">
              <label>Contact Person:</label>
              <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleInputChange} placeholder="Enter contact person name" />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter email" />
            </div>

            <div className="form-group">
              <label>Industry:</label>
              <select name="industry" value={formData.industry} onChange={handleInputChange}>
                <option value="">Select Industry</option>
                <option value="IT">IT</option>
                <option value="Software">Software</option>
                <option value="Finance">Finance</option>
                <option value="Analytics">Analytics</option>
                <option value="Cloud">Cloud Services</option>
              </select>
            </div>

            <div className="form-group">
              <label>Jobs Posted:</label>
              <input type="number" name="jobsPosted" value={formData.jobsPosted} onChange={handleInputChange} placeholder="Enter number of jobs" min="0" />
            </div>

            <div className="form-group">
              <label>Status:</label>
              <select name="status" value={formData.status} onChange={handleInputChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>{editingId ? 'Update Recruiter' : 'Add Recruiter'}</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;