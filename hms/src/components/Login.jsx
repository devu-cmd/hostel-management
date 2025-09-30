import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple hard-coded credentials for demo
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('hms_auth', 'true');
      navigate('/');
    } else {
      setError('Invalid username or password');
    }
  };
  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Hostel Management</h2>
        {error && <div className="error">{error}</div>}
        <label>Username</label>
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="admin" />
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="admin123" />
        <button className="btn primary" type="submit">Login</button>
        <p className="hint">Hint: use <b>admin</b> / <b>admin123</b></p>
      </form>
    </div>
  );
}