import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
export default function Navbar() {
const navigate = useNavigate();
const logout = () => {
localStorage.removeItem('hms_auth');
navigate('/login');
};
return (
<nav className="navbar">
<div className="nav-left">
<h3 className="brand">HMS</h3>
<NavLink to="/" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
<NavLink to="/students" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Students</NavLink>
<NavLink to="/add-student" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Add Student</NavLink>
<NavLink to="/fees" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Fees</NavLink>
</div>
<div className="nav-right">
<button className="btn" onClick={logout}>Logout</button>
</div>
</nav>
);
}