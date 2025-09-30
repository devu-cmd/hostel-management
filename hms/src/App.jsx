import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import Fees from './components/Fees';


export default function App() {
const PrivateRoute = ({ children }) => {
const isAuth = localStorage.getItem('hms_auth') === 'true';
return isAuth ? children : <Navigate to="/login" />;
};


return (
<Routes>
<Route path="/login" element={<Login />} />
<Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
<Route path="/students" element={<PrivateRoute><StudentList /></PrivateRoute>} />
<Route path="/add-student" element={<PrivateRoute><StudentForm /></PrivateRoute>} />
<Route path="/edit-student/:id" element={<PrivateRoute><StudentForm editMode /></PrivateRoute>} />
<Route path="/fees" element={<PrivateRoute><Fees /></PrivateRoute>} />
<Route path="*" element={<Navigate to="/" />} />
</Routes>
);
}
