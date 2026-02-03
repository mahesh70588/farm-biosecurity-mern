import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AssessmentForm from './pages/AssessmentForm';
import Guidelines from './pages/Guidelines';
import AdminPanel from './pages/AdminPanel';
import NavBar from './components/NavBar';

function App() {
  const userRaw = localStorage.getItem('user');
  const user = userRaw ? JSON.parse(userRaw) : null;

  return (
    <Router>
      <NavBar user={user} />
      <div className="container">
        <Routes>
          <Route path="/" element={ user ? <Dashboard/> : <Navigate to="/login" /> } />
          <Route path="/login" element={ <Login /> } />
          <Route path="/register" element={ <Register /> } />
          <Route path="/assessment" element={ user ? <AssessmentForm/> : <Navigate to="/login" /> } />
          <Route path="/guidelines" element={ <Guidelines/> } />
          <Route path="/admin" element={ user && user.role === 'admin' ? <AdminPanel/> : <Navigate to="/" /> } />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
