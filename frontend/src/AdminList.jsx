import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ListPage.css';

const API_URL = 'http://localhost:5000/api/admins';

function AdminList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [viewingAdmin, setViewingAdmin] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    name: '',
    email: '',
    department: '',
    role: '',
    joinDate: '',
    status: 'Active',
  });
  
  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setAdmins(data);
    } catch (error) {
      console.error('Error fetching admins:', error);
      alert('Failed to fetch admins');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsEditing(false);
    setFormData({
      id: null,
      name: '',
      email: '',
      department: '',
      role: '',
      joinDate: '',
      status: 'Active',
    });
    setShowModal(true);
  };

  const handleEdit = (admin) => {
    setIsEditing(true);
    setFormData(admin);
    setShowModal(true);
  };

  const handleView = (admin) => {
    setViewingAdmin(admin);
    setShowViewModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setAdmins(admins.filter(a => a.id !== id));
        alert('Deleted!');
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Failed to delete');
      }
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.email || !formData.department || !formData.role || !formData.joinDate) {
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
        const updatedAdmin = await response.json();
        setAdmins(admins.map(a => a.id === updatedAdmin.id ? updatedAdmin : a));
        alert('Updated!');
      } else {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newAdmin = await response.json();
        setAdmins([...admins, newAdmin]);
        alert('Added!');
      }

      setShowModal(false);
      setFormData({
        id: null,
        name: '',
        email: '',
        department: '',
        role: '',
        joinDate: '',
        status: 'Active',
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save');
    }
  };

  const filteredAdmins = admins.filter(admin =>
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="list-page"><div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>Loading...</div></div>;
  }

  return (
    <div className="list-page">
      <div className="list-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <h1>👨‍💼 Admin List</h1>
        <button className="add-btn" onClick={handleAdd}>+ Add Admin</button>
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
          <p className="result-count">Found {filteredAdmins.length} admins</p>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Join Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAdmins.length > 0 ? (
                filteredAdmins.map((admin) => (
                  <tr key={admin.id}>
                    <td className="name-cell">{admin.name}</td>
                    <td>{admin.email}</td>
                    <td>{admin.department}</td>
                    <td>{admin.role}</td>
                    <td>{new Date(admin.joinDate).toLocaleDateString()}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: admin.status === 'Active' ? '#28a745' : '#dc3545' }}>
                        {admin.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn view-btn" onClick={() => handleView(admin)}>👁️</button>
                      <button className="action-btn edit-btn" onClick={() => handleEdit(admin)}>✏️</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(admin.id)}>🗑️</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-data">No admins found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Admins</h3>
            <p className="stat-number">{admins.length}</p>
          </div>
          <div className="stat-card">
            <h3>Active</h3>
            <p className="stat-number active">{admins.filter(a => a.status === 'Active').length}</p>
          </div>
          <div className="stat-card">
            <h3>Inactive</h3>
            <p className="stat-number inactive">{admins.filter(a => a.status === 'Inactive').length}</p>
          </div>
        </div>
      </div>

      {/* ====== ADD/EDIT MODAL ====== */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? '✏️ Edit Admin' : '➕ Add Admin'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Name:</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Department:</label>
              <select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })}>
                <option value="">Select</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
              </select>
            </div>
            <div className="form-group">
              <label>Role:</label>
              <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                <option value="">Select</option>
                <option value="HOD">HOD</option>
                <option value="Faculty">Faculty</option>
                <option value="Placement Officer">Placement Officer</option>
              </select>
            </div>
            <div className="form-group">
              <label>Join Date:</label>
              <input type="date" value={formData.joinDate} onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })} />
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
      {showViewModal && viewingAdmin && (
        <div className="modal-overlay">
          <div className="modal-content view-modal">
            <div className="modal-header">
              <h2>👁️ Admin Details</h2>
              <button className="close-btn" onClick={() => setShowViewModal(false)}>✕</button>
            </div>
            <div className="view-details">
              <div className="detail-row"><span className="detail-label">Name:</span><span className="detail-value">{viewingAdmin.name}</span></div>
              <div className="detail-row"><span className="detail-label">Email:</span><span className="detail-value">{viewingAdmin.email}</span></div>
              <div className="detail-row"><span className="detail-label">Department:</span><span className="detail-value">{viewingAdmin.department}</span></div>
              <div className="detail-row"><span className="detail-label">Role:</span><span className="detail-value">{viewingAdmin.role}</span></div>
              <div className="detail-row"><span className="detail-label">Join Date:</span><span className="detail-value">{new Date(viewingAdmin.joinDate).toLocaleDateString()}</span></div>
              <div className="detail-row"><span className="detail-label">Status:</span><span className="status-badge" style={{ backgroundColor: viewingAdmin.status === 'Active' ? '#28a745' : '#dc3545' }}>{viewingAdmin.status}</span></div>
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

export default AdminList;