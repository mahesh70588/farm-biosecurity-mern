import React, { useEffect, useState } from 'react';
import API from '../api';

export default function AdminPanel(){
  const [users, setUsers] = useState([]);
  const [assessments, setAssessments] = useState([]);

  useEffect(()=>{
    async function fetchAdminData(){
      try{
        const resU = await API.get('/admin/users');
        setUsers(resU.data.users);
      } catch(e){
        // ignore
      }
      try{
        const resA = await API.get('/admin/assessments');
        setAssessments(resA.data.assessments);
      } catch(e){
        // ignore
      }
    }
    fetchAdminData();
  },[]);

  return (
    <div className="container">
      <div className="card">
        <h2>Admin Dashboard</h2>
        <p className="small">Manage farmers and view assessments.</p>
      </div>

      <div className="card">
        <h3>Farmers</h3>
        <table className="table">
          <thead><tr><th>Name</th><th>Mobile</th><th>Farm Type</th><th>Location</th></tr></thead>
          <tbody>
            {users.map(u=>(
              <tr key={u._id}><td>{u.name}</td><td>{u.mobile}</td><td>{u.farmType}</td><td>{u.location}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Assessments</h3>
        <table className="table">
          <thead><tr><th>Farmer</th><th>Score</th><th>Risk</th><th>Date</th></tr></thead>
          <tbody>
            {assessments.map(a=>(
              <tr key={a._id}>
                <td>{a.user?.name || 'Unknown'}</td>
                <td>{a.score}%</td>
                <td>{a.risk}</td>
                <td>{new Date(a.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
