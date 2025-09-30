import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';


export default function StudentList() {
const [students, setStudents] = useState([]);


useEffect(() => {
setStudents(JSON.parse(localStorage.getItem('hms_students') || '[]'));
}, []);


const deleteStudent = (id) => {
if (!window.confirm('Are you sure you want to delete this student?')) return;
const updated = students.filter(s => s.id !== id);
setStudents(updated);
localStorage.setItem('hms_students', JSON.stringify(updated));
};
return (
<>
<Navbar />
<div className="container">
<h2>Students</h2>
<table className="students-table">
<thead>
<tr>
<th>Name</th>
<th>Room</th>
<th>Contact</th>
<th>Fee Balance</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{students.length === 0 && (
<tr><td colSpan="5">No students added yet.</td></tr>
)}
{students.map(s => (
<tr key={s.id}>
<td>{s.name}</td>
<td>{s.room}</td>
<td>{s.contact}</td>
<td>₹{s.feeBalance || 0}</td>
<td></td>
</tr>
))}
</tbody>
</table>
</div>
</>
);
}
