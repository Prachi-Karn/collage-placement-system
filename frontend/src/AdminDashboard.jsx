import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  
  const [admins, setAdmins] = useState([
    { id: 1, name: 'Dr. Rajesh Kumar', email: 'admin1@college.com', department: 'CSE', role: 'HOD', status: 'Active' },
    { id: 2, name: 'Prof. Priya Sharma', email: 'admin2@college.com', department: 'IT', role: 'Placement Officer', status: 'Active' },
    { id: 3, name: 'Dr. Arun Singh', email: 'admin3@college.com', department: 'ECE', role: 'HOD', status: 'Active' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    role: '',
    status: 'Active'
  });

  const handleAdd = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', department: '', role: '', status: 'Active' });
    setShowModal(true);
  };

  const handleEdit = (admin) => {
    setEditingId(admin.id);
    setFormData(admin);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure?')) {
      setAdmins(admins.filter(a => a.id !== id));
      alert('Admin deleted!');
    }
  };

  const handleSave = () => {
    if(!formData.name || !formData.email || !formData.department || !formData.role) {
      alert('Please fill all fields!');
      return;
    }

    if(editingId) {
      setAdmins(admins.map(a => a.id === editingId ? { ...formData, id: editingId } : a));
      alert('Admin updated!');
    } else {
      const newAdmin = { ...formData, id: Date.now() };
      setAdmins([...admins, newAdmin]);
      alert('Admin added!');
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
          <h1>👨‍💼 Admin Dashboard</h1>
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
          <h2>Welcome Admin! 🎓</h2>
          <p>Manage all administrative users and staff</p>
        </div>

        <div className="students-section">
          <div className="section-header">
            <h2>👨‍💼 Admin List</h2>
            <button className="add-btn-primary" onClick={handleAdd}>+ Add Admin</button>
          </div>

          <div className="table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map(admin => (
                  <tr key={admin.id}>
                    <td>{admin.name}</td>
                    <td>{admin.email}</td>
                    <td>{admin.department}</td>
                    <td>{admin.role}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: admin.status === 'Active' ? '#28a745' : '#dc3545' }}>
                        {admin.status}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(admin)}>✏️ Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(admin.id)}>🗑️ Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="count-info">
            <p>Total Admins: <strong>{admins.length}</strong></p>
            <p>Active: <strong>{admins.filter(a => a.status === 'Active').length}</strong></p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? '✏️ Edit Admin' : '➕ Add Admin'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Name:</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter admin name" />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter email" />
            </div>

            <div className="form-group">
              <label>Department:</label>
              <select name="department" value={formData.department} onChange={handleInputChange}>
                <option value="">Select Department</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="Admission">Admission</option>
              </select>
            </div>

            <div className="form-group">
              <label>Role:</label>
              <select name="role" value={formData.role} onChange={handleInputChange}>
                <option value="">Select Role</option>
                <option value="HOD">HOD</option>
                <option value="Faculty">Faculty</option>
                <option value="Placement Officer">Placement Officer</option>
                <option value="Coordinator">Coordinator</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status:</label>
              <select name="status" value={formData.status} onChange={handleInputChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>{editingId ? 'Update Admin' : 'Add Admin'}</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;