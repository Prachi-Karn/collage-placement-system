const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock Database (बिना MongoDB के)
let students = [
  { id: 1, name: 'Raj Kumar', email: 'raj@college.com', rollNo: '2021001', department: 'CSE', cgpa: 8.5, status: 'Placed' },
  { id: 2, name: 'Priya Singh', email: 'priya@college.com', rollNo: '2021002', department: 'CSE', cgpa: 8.8, status: 'Placed' },
];

let admins = [
  { id: 1, name: 'Dr. Rajesh Kumar', email: 'admin1@college.com', department: 'CSE', role: 'HOD', joinDate: '2019-05-15', status: 'Active' },
  { id: 2, name: 'Prof. Priya Sharma', email: 'admin2@college.com', department: 'IT', role: 'Placement Officer', joinDate: '2020-06-20', status: 'Active' },
];

let recruiters = [
  { id: 1, company: 'Acme Corporation', contactPerson: 'John Doe', email: 'hr@acme.com', industry: 'IT', jobsPosted: 5, status: 'Active' },
  { id: 2, company: 'TechFlow Solutions', contactPerson: 'Sarah Smith', email: 'recruit@techflow.com', industry: 'Software', jobsPosted: 3, status: 'Active' },
];

// ===================== STUDENT ROUTES =====================

// GET all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// GET single student
app.get('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
});

// CREATE student
app.post('/api/students', (req, res) => {
  const { name, email, rollNo, department, cgpa, status } = req.body;
  
  if (!name || !email || !rollNo || !department || !cgpa) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const newStudent = {
    id: Date.now(),
    name,
    email,
    rollNo,
    department,
    cgpa,
    status
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// UPDATE student
app.put('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });

  const { name, email, rollNo, department, cgpa, status } = req.body;
  
  if (name) student.name = name;
  if (email) student.email = email;
  if (rollNo) student.rollNo = rollNo;
  if (department) student.department = department;
  if (cgpa) student.cgpa = cgpa;
  if (status) student.status = status;

  res.json(student);
});

// DELETE student
app.delete('/api/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Student not found' });

  const deletedStudent = students.splice(index, 1);
  res.json(deletedStudent[0]);
});

// ===================== ADMIN ROUTES =====================

// GET all admins
app.get('/api/admins', (req, res) => {
  res.json(admins);
});

// GET single admin
app.get('/api/admins/:id', (req, res) => {
  const admin = admins.find(a => a.id === parseInt(req.params.id));
  if (!admin) return res.status(404).json({ message: 'Admin not found' });
  res.json(admin);
});

// CREATE admin
app.post('/api/admins', (req, res) => {
  const { name, email, department, role, joinDate, status } = req.body;
  
  if (!name || !email || !department || !role || !joinDate) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const newAdmin = {
    id: Date.now(),
    name,
    email,
    department,
    role,
    joinDate,
    status
  };

  admins.push(newAdmin);
  res.status(201).json(newAdmin);
});

// UPDATE admin
app.put('/api/admins/:id', (req, res) => {
  const admin = admins.find(a => a.id === parseInt(req.params.id));
  if (!admin) return res.status(404).json({ message: 'Admin not found' });

  const { name, email, department, role, joinDate, status } = req.body;
  
  if (name) admin.name = name;
  if (email) admin.email = email;
  if (department) admin.department = department;
  if (role) admin.role = role;
  if (joinDate) admin.joinDate = joinDate;
  if (status) admin.status = status;

  res.json(admin);
});

// DELETE admin
app.delete('/api/admins/:id', (req, res) => {
  const index = admins.findIndex(a => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Admin not found' });

  const deletedAdmin = admins.splice(index, 1);
  res.json(deletedAdmin[0]);
});

// ===================== RECRUITER ROUTES =====================

// GET all recruiters
app.get('/api/recruiters', (req, res) => {
  res.json(recruiters);
});

// GET single recruiter
app.get('/api/recruiters/:id', (req, res) => {
  const recruiter = recruiters.find(r => r.id === parseInt(req.params.id));
  if (!recruiter) return res.status(404).json({ message: 'Recruiter not found' });
  res.json(recruiter);
});

// CREATE recruiter
app.post('/api/recruiters', (req, res) => {
  const { company, contactPerson, email, industry, jobsPosted, status } = req.body;
  
  if (!company || !contactPerson || !email || !industry) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const newRecruiter = {
    id: Date.now(),
    company,
    contactPerson,
    email,
    industry,
    jobsPosted,
    status
  };

  recruiters.push(newRecruiter);
  res.status(201).json(newRecruiter);
});

// UPDATE recruiter
app.put('/api/recruiters/:id', (req, res) => {
  const recruiter = recruiters.find(r => r.id === parseInt(req.params.id));
  if (!recruiter) return res.status(404).json({ message: 'Recruiter not found' });

  const { company, contactPerson, email, industry, jobsPosted, status } = req.body;
  
  if (company) recruiter.company = company;
  if (contactPerson) recruiter.contactPerson = contactPerson;
  if (email) recruiter.email = email;
  if (industry) recruiter.industry = industry;
  if (jobsPosted !== undefined) recruiter.jobsPosted = jobsPosted;
  if (status) recruiter.status = status;

  res.json(recruiter);
});

// DELETE recruiter
app.delete('/api/recruiters/:id', (req, res) => {
  const index = recruiters.findIndex(r => r.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Recruiter not found' });

  const deletedRecruiter = recruiters.splice(index, 1);
  res.json(deletedRecruiter[0]);
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});