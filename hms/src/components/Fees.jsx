import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';


export default function Fees() {
const [students, setStudents] = useState([]);
const [selected, setSelected] = useState('');
const [amount, setAmount] = useState('');
const [payments, setPayments] = useState([]);


useEffect(() => {
setStudents(JSON.parse(localStorage.getItem('hms_students') || '[]'));
setPayments(JSON.parse(localStorage.getItem('hms_payments') || '[]'));
}, []);


useEffect(() => {
localStorage.setItem('hms_payments', JSON.stringify(payments));
}, [payments]);


const addPayment = (e) => {
e.preventDefault();
if (!selected || !amount) return;
const newP = { id: Date.now().toString(), studentId: selected, amount: Number(amount), date: new Date().toISOString() };
const updatedPayments = [newP, ...payments];
setPayments(updatedPayments);
const updatedStudents = students.map(s => s.id === selected ? { ...s, feeBalance: Number((s.feeBalance || 0) - Number(amount)) } : s);
setStudents(updatedStudents);
localStorage.setItem('hms_students', JSON.stringify(updatedStudents));


setAmount('');
};


const studentPayments = payments.filter(p => p.studentId === selected);


return (
<>
<Navbar />
<div className="container fees-container">
<h2>Fees Payment</h2>
<form className="fees-form" onSubmit={addPayment}>
<label>Select Student</label>
<select value={selected} onChange={(e) => setSelected(e.target.value)}>
<option value="">-- choose student --</option>
{students.map(s => (
<option key={s.id} value={s.id}>{s.name} (₹{s.feeBalance || 0} due)</option>
))}
</select>
<label>Amount (₹)</label>
<input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />


<button className="btn primary" type="submit">Pay</button>
</form>


<div className="payments-list">
<h3>Payments</h3>
{selected === '' ? (
<p>Select a student to view payments</p>
) : studentPayments.length === 0 ? (
<p>No payments for this student yet.</p>
) : (
<table className="payments-table">
<thead><tr><th>Date</th><th>Amount</th></tr></thead>
<tbody>
{studentPayments.map(p => (
<tr key={p.id}><td>{new Date(p.date).toLocaleString()}</td><td>₹{p.amount}</td></tr>
))}
</tbody>
</table>
)}
</div>
</div>
</>
);
}