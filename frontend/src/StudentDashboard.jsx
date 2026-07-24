import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function StudentDashboard() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  
  const [students, setStudents] = useState([
    { id: 1, name: 'Raj Kumar', email: 'raj@college.com', department: 'CSE', cgpa: 8.5, status: 'Placed' },
    { id: 2, name: 'Priya Singh', email: 'priya@college.com', department: 'CSE', cgpa: 8.8, status: 'Placed' },
    { id: 3, name: 'Aditya Patel', email: 'aditya@college.com', department: 'IT', cgpa: 7.9, status: 'Applied' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    cgpa: '',
    status: 'Applied'
  });

  // Add new student
  const handleAdd = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', department: '', cgpa: '', status: 'Applied' });
    setShowModal(true);
  };

  // Edit student
  const handleEdit = (student) => {
    setEditingId(student.id);
    setFormData(student);
    setShowModal(true);
  };

  // Delete student
  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
      alert('Student deleted successfully!');
    }
  };

  // Save student
  const handleSave = () => {
    if(!formData.name || !formData.email || !formData.department || !formData.cgpa) {
      alert('Please fill all fields!');
      return;
    }

    if(editingId) {
      // Update existing
      setStudents(students.map(s => s.id === editingId ? { ...formData, id: editingId } : s));
      alert('Student updated successfully!');
    } else {
      // Add new
      const newStudent = { ...formData, id: Date.now() };
      setStudents([...students, newStudent]);
      alert('Student added successfully!');
    }
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const getStatusColor = (status) => {
    if(status === 'Placed') return '#28a745';
    if(status === 'Applied') return '#ffc107';
    return '#dc3545';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/')}>← Home</button>
          <h1>👨‍🎓 Student Dashboard</h1>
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
          <h2>Welcome to Student Management! 🎓</h2>
          <p>Manage your student database</p>
        </div>

        {/* Students List Section */}
        <div className="students-section">
          <div className="section-header">
            <h2>📚 Student List</h2>
            <button className="add-btn-primary" onClick={handleAdd}>+ Add New Student</button>
          </div>

          <div className="table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>CGPA</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.cgpa}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(student.status) }}>
                        {student.status}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button className="edit-btn" onClick={() => handleEdit(student)}>✏️ Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(student.id)}>🗑️ Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="count-info">
            <p>Total Students: <strong>{students.length}</strong></p>
            <p>Placed: <strong>{students.filter(s => s.status === 'Placed').length}</strong></p>
            <p>Applied: <strong>{students.filter(s => s.status === 'Applied').length}</strong></p>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-group">
              <label>Name:</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter student name"
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
              />
            </div>

            <div className="form-group">
              <label>Department:</label>
              <select name="department" value={formData.department} onChange={handleInputChange}>
                <option value="">Select Department</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EE">EE</option>
              </select>
            </div>

            <div className="form-group">
              <label>CGPA:</label>
              <input 
                type="number" 
                name="cgpa"
                value={formData.cgpa}
                onChange={handleInputChange}
                placeholder="Enter CGPA"
                step="0.1"
                min="0"
                max="10"
              />
            </div>

            <div className="form-group">
              <label>Status:</label>
              <select name="status" value={formData.status} onChange={handleInputChange}>
                <option value="Applied">Applied</option>
                <option value="Placed">Placed</option>
                <option value="Not Applied">Not Applied</option>
              </select>
            </div>

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>
                {editingId ? 'Update Student' : 'Add Student'}
              </button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;