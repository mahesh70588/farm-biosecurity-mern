import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
export default function NavBar({ user }){
  const navigate = useNavigate();
  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  }
  return (
    <div className="nav">
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <div className="logo">FarmBioSecurity</div>
        <Link to="/" className="small">Dashboard</Link>
        <Link to="/assessment" className="small">Assessment</Link>
        <Link to="/guidelines" className="small">Guidelines</Link>
        {user && user.role === 'admin' && (<Link to="/admin" className="small">Admin</Link>)}
      </div>
      <div style={{marginLeft:'auto'}}>
        {user ? (
          <>
            <span className="small" style={{marginRight:12}}>Hi, {user.name}</span>
            <button className="btn btn-primary" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary" style={{marginRight:8}}>Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}
