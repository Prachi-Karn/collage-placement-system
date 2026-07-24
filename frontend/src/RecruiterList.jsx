import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ListPage.css';

const API_URL = 'http://localhost:5000/api/recruiters';

function RecruiterList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [viewingRecruiter, setViewingRecruiter] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    company: '',
    contactPerson: '',
    email: '',
    industry: '',
    jobsPosted: 0,
    status: 'Active',
  });

  // ====== FETCH DATA FROM BACKEND ======
  useEffect(() => {
    fetchRecruiters();
  }, []);

  const fetchRecruiters = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setRecruiters(data);
    } catch (error) {
      console.error('Error fetching recruiters:', error);
      alert('Failed to fetch recruiters');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsEditing(false);
    setFormData({
      id: null,
      company: '',
      contactPerson: '',
      email: '',
      industry: '',
      jobsPosted: 0,
      status: 'Active',
    });
    setShowModal(true);
  };

  const handleEdit = (recruiter) => {
    setIsEditing(true);
    setFormData(recruiter);
    setShowModal(true);
  };

  const handleView = (recruiter) => {
    setViewingRecruiter(recruiter);
    setShowViewModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setRecruiters(recruiters.filter(r => r.id !== id));
        alert('Deleted!');
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Failed to delete');
      }
    }
  };

  const handleSave = async () => {
    if (!formData.company || !formData.contactPerson || !formData.email || !formData.industry) {
      alert('Fill all fields!');
      return;
    }

    try {
      if (isEditing) {
        const response = await fetch(`${API_URL}/${formData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updatedRecruiter = await response.json();
        setRecruiters(recruiters.map(r => r.id === updatedRecruiter.id ? updatedRecruiter : r));
        alert('Updated!');
      } else {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newRecruiter = await response.json();
        setRecruiters([...recruiters, newRecruiter]);
        alert('Added!');
      }

      setShowModal(false);
      setFormData({
        id: null,
        company: '',
        contactPerson: '',
        email: '',
        industry: '',
        jobsPosted: 0,
        status: 'Active',
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save');
    }
  };

  const filteredRecruiters = recruiters.filter(recruiter =>
    recruiter.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recruiter.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recruiter.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="list-page"><div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>Loading...</div></div>;
  }

  return (
    <div className="list-page">
      <div className="list-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <h1>🏢 Recruiter List</h1>
        <button className="add-btn" onClick={handleAdd}>+ Add Recruiter</button>
      </div>

      <div className="list-container">
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p className="result-count">Found {filteredRecruiters.length} recruiters</p>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Industry</th>
                <th>Jobs Posted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecruiters.length > 0 ? (
                filteredRecruiters.map((recruiter) => (
                  <tr key={recruiter.id}>
                    <td className="name-cell">{recruiter.company}</td>
                    <td>{recruiter.contactPerson}</td>
                    <td>{recruiter.email}</td>
                    <td>{recruiter.industry}</td>
                    <td className="jobs-count">{recruiter.jobsPosted}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: recruiter.status === 'Active' ? '#28a745' : '#dc3545' }}>
                        {recruiter.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn view-btn" onClick={() => handleView(recruiter)}>👁️</button>
                      <button className="action-btn edit-btn" onClick={() => handleEdit(recruiter)}>✏️</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(recruiter.id)}>🗑️</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-data">No recruiters found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Recruiters</h3>
            <p className="stat-number">{recruiters.length}</p>
          </div>
          <div className="stat-card">
            <h3>Active</h3>
            <p className="stat-number active">{recruiters.filter(r => r.status === 'Active').length}</p>
          </div>
          <div className="stat-card">
            <h3>Jobs Posted</h3>
            <p className="stat-number">{recruiters.reduce((sum, r) => sum + r.jobsPosted, 0)}</p>
          </div>
          <div className="stat-card">
            <h3>Industries</h3>
            <p className="stat-number">{new Set(recruiters.map(r => r.industry)).size}</p>
          </div>
        </div>
      </div>

      {/* ====== ADD/EDIT MODAL ====== */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? '✏️ Edit Recruiter' : '➕ Add Recruiter'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Company:</label>
              <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Contact Person:</label>
              <input type="text" value={formData.contactPerson} onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Industry:</label>
              <select value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })}>
                <option value="">Select</option>
                <option value="IT">IT</option>
                <option value="Software">Software</option>
                <option value="Finance">Finance</option>
                <option value="Analytics">Analytics</option>
              </select>
            </div>
            <div className="form-group">
              <label>Jobs Posted:</label>
              <input type="number" value={formData.jobsPosted} onChange={(e) => setFormData({ ...formData, jobsPosted: parseInt(e.target.value) })} min="0" />
            </div>
            <div className="form-group">
              <label>Status:</label>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>{isEditing ? 'Update' : 'Add'}</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== VIEW MODAL ====== */}
      {showViewModal && viewingRecruiter && (
        <div className="modal-overlay">
          <div className="modal-content view-modal">
            <div className="modal-header">
              <h2>👁️ Recruiter Details</h2>
              <button className="close-btn" onClick={() => setShowViewModal(false)}>✕</button>
            </div>
            <div className="view-details">
              <div className="detail-row"><span className="detail-label">Company:</span><span className="detail-value">{viewingRecruiter.company}</span></div>
              <div className="detail-row"><span className="detail-label">Contact Person:</span><span className="detail-value">{viewingRecruiter.contactPerson}</span></div>
              <div className="detail-row"><span className="detail-label">Email:</span><span className="detail-value">{viewingRecruiter.email}</span></div>
              <div className="detail-row"><span className="detail-label">Industry:</span><span className="detail-value">{viewingRecruiter.industry}</span></div>
              <div className="detail-row"><span className="detail-label">Jobs Posted:</span><span className="detail-value">{viewingRecruiter.jobsPosted}</span></div>
              <div className="detail-row"><span className="detail-label">Status:</span><span className="status-badge" style={{ backgroundColor: viewingRecruiter.status === 'Active' ? '#28a745' : '#dc3545' }}>{viewingRecruiter.status}</span></div>
            </div>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setShowViewModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecruiterList;