import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ListPage.css';

const API_URL = 'http://localhost:5000/api/students';

function StudentList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    name: "",
    email: "",
    rollNo: "",
    department: "",
    cgpa: "",
    status: "Applied",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
      alert('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsEditing(false);
    setFormData({
      id: null,
      name: "",
      email: "",
      rollNo: "",
      department: "",
      cgpa: "",
      status: "Applied"
    });
    setShowModal(true);
  };

  const handleEdit = (student) => {
    setIsEditing(true);
    setFormData(student);
    setShowModal(true);
  };

  const handleView = (student) => {
    setViewingStudent(student);
    setShowViewModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setStudents(students.filter(s => s.id !== id));
        alert('Deleted!');
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Failed to delete');
      }
    }
  };

  const handleSave = async () => {
    // ====== VALIDATION ======
    if (!formData.name.trim()) {
      alert("Name required!");
      return;
    }
    if (!formData.email.trim()) {
      alert("Email required!");
      return;
    }
    if (!formData.rollNo.trim()) {
      alert("Roll No required!");
      return;
    }
    if (!formData.department.trim()) {
      alert("Department required!");
      return;
    }
    if (!formData.cgpa) {
      alert("CGPA required!");
      return;
    }

    try {
      if (isEditing) {
        const response = await fetch(`${API_URL}/${formData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updatedStudent = await response.json();
        setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
        alert("Updated! ✅");
      } else {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newStudent = await response.json();
        setStudents([...students, newStudent]);
        alert("Added! ✅");
      }

      setShowModal(false);
      setFormData({
        id: null,
        name: "",
        email: "",
        rollNo: "",
        department: "",
        cgpa: "",
        status: "Applied",
      });
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to save');
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.includes(searchTerm)
  );

  const getStatusColor = (status) => {
    if (status === 'Placed') return '#28a745';
    if (status === 'Applied') return '#ffc107';
    if (status === 'Not Applied') return '#dc3545';
    return '#6c757d';
  };

  if (loading) {
    return <div className="list-page"><div style={{ textAlign: 'center', padding: '2rem', color: 'white' }}>Loading...</div></div>;
  }

  return (
    <div className="list-page">
      <div className="list-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <h1>📚 Student List</h1>
        <button className="add-btn" onClick={handleAdd}>+ Add Student</button>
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
          <p className="result-count">Found {filteredStudents.length} students</p>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>CGPA</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td className="name-cell">{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td className="cgpa-cell">{student.cgpa}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(student.status) }}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn view-btn" onClick={() => handleView(student)}>👁️</button>
                      <button className="action-btn edit-btn" onClick={() => handleEdit(student)}>✏️</button>
                      <button className="action-btn delete-btn" onClick={() => handleDelete(student.id)}>🗑️</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="no-data">No students found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Students</h3>
            <p className="stat-number">{students.length}</p>
          </div>
          <div className="stat-card">
            <h3>Placed</h3>
            <p className="stat-number placed">{students.filter(s => s.status === 'Placed').length}</p>
          </div>
          <div className="stat-card">
            <h3>Applied</h3>
            <p className="stat-number applied">{students.filter(s => s.status === 'Applied').length}</p>
          </div>
          <div className="stat-card">
            <h3>Not Applied</h3>
            <p className="stat-number pending">{students.filter(s => s.status === 'Not Applied').length}</p>
          </div>
        </div>
      </div>

      {/* ====== ADD/EDIT MODAL - FIXED ====== */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isEditing ? "✏️ Edit Student" : "➕ Add Student"}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="form-container">
              <div className="form-group">
                <label>Name: <span style={{color: 'red'}}>*</span></label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter student name"
                />
              </div>

              <div className="form-group">
                <label>Email: <span style={{color: 'red'}}>*</span></label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email"
                />
              </div>

              <div className="form-group">
                <label>Roll No: <span style={{color: 'red'}}>*</span></label>
                <input
                  type="text"
                  value={formData.rollNo}
                  onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                  placeholder="Enter roll number"
                />
              </div>

              <div className="form-group">
                <label>Department: <span style={{color: 'red'}}>*</span></label>
                <select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })}>
                  <option value="">Select Department</option>
                  <option value="CSE">CSE</option>
                  <option value="IT">IT</option>
                  <option value="ECE">ECE</option>
                  <option value="EE">EE</option>
                </select>
              </div>

              <div className="form-group">
                <label>CGPA: <span style={{color: 'red'}}>*</span></label>
                <input
                  type="number"
                  value={formData.cgpa}
                  onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                  placeholder="Enter CGPA"
                  step="0.1"
                  min="0"
                  max="10"
                />
              </div>

              <div className="form-group">
                <label>Status:</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option value="Applied">Applied</option>
                  <option value="Placed">Placed</option>
                  <option value="Not Applied">Not Applied</option>
                </select>
              </div>
            </div>

            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>
                {isEditing ? "Update Student" : "Add Student"}
              </button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== VIEW MODAL ====== */}
      {showViewModal && viewingStudent && (
        <div className="modal-overlay">
          <div className="modal-content view-modal">
            <div className="modal-header">
              <h2>👁️ Student Details</h2>
              <button className="close-btn" onClick={() => setShowViewModal(false)}>✕</button>
            </div>
            <div className="view-details">
              <div className="detail-row"><span className="detail-label">Roll No:</span><span className="detail-value">{viewingStudent.rollNo}</span></div>
              <div className="detail-row"><span className="detail-label">Name:</span><span className="detail-value">{viewingStudent.name}</span></div>
              <div className="detail-row"><span className="detail-label">Email:</span><span className="detail-value">{viewingStudent.email}</span></div>
              <div className="detail-row"><span className="detail-label">Department:</span><span className="detail-value">{viewingStudent.department}</span></div>
              <div className="detail-row"><span className="detail-label">CGPA:</span><span className="detail-value">{viewingStudent.cgpa}</span></div>
              <div className="detail-row"><span className="detail-label">Status:</span><span className="status-badge" style={{ backgroundColor: getStatusColor(viewingStudent.status) }}>{viewingStudent.status}</span></div>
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

export default StudentList;