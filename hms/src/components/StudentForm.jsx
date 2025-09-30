import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';
export default function StudentForm({ editMode }) {
const [name, setName] = useState('');
const [age, setAge] = useState('');
const [room, setRoom] = useState('');
const [contact, setContact] = useState('');
const [feeBalance, setFeeBalance] = useState(0);
const navigate = useNavigate();
const params = useParams();
useEffect(() => {
if (editMode && params.id) {
const students = JSON.parse(localStorage.getItem('hms_students') || '[]');
const s = students.find(st => st.id === params.id);
if (s) {
setName(s.name);
setAge(s.age);
setRoom(s.room);
setContact(s.contact);
setFeeBalance(s.feeBalance || 0);
}
}
}, [editMode, params.id]);
const handleSubmit = (e) => {
e.preventDefault();
const students = JSON.parse(localStorage.getItem('hms_students') || '[]');
if (editMode && params.id) {
const updated = students.map(st => st.id === params.id ? { ...st, name, age, room, contact, feeBalance: Number(feeBalance) } : st);
localStorage.setItem('hms_students', JSON.stringify(updated));
navigate('/students');
} else {
const id = Date.now().toString();
const newStudent = { id, name, age, room, contact, feeBalance: Number(feeBalance || 0), createdAt: new Date().toISOString() };
students.push(newStudent);
localStorage.setItem('hms_students', JSON.stringify(students));
navigate('/students');
}
};
return (
<>
<Navbar />
<div className="container form-container">
<h2>{editMode ? 'Edit Student' : 'Add Student'}</h2>
<form className="student-form" onSubmit={handleSubmit}>
<label>Name</label>
<input value={name} onChange={(e)=>setName(e.target.value)} required />
<label>Room</label>
<input value={room} onChange={(e)=>setRoom(e.target.value)} required />
<label>Contact</label>
<input value={contact} onChange={(e)=>setContact(e.target.value)} required />
<label>Fee Balance (₹)</label>
<input type="number" value={feeBalance} onChange={(e)=>setFeeBalance(e.target.value)} />
<button className="btn primary" type="submit">{editMode ? 'Update' : 'Add Student'}</button>
</form>
</div>
</>
);
}