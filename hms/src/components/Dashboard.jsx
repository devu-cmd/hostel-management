import React from 'react';
import Navbar from './Navbar';
export default function Dashboard() {
const students = JSON.parse(localStorage.getItem('hms_students') || '[]');
const totalStudents = students.length;
const totalDue = students.reduce((acc, s) => acc + (Number(s.feeBalance || 0)), 0);
return (
<>
<Navbar />
<div className="container">
<h2>Dashboard</h2>
<div className="cards">
<div className="card">
<h4>Total Students</h4>
<p className="big">{totalStudents}</p>
</div>
<div className="card">
<h4>Total Fee Due</h4>
<p className="big">₹{totalDue}</p>
</div>
</div>
</div>
</>
);
}