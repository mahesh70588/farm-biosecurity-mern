import React, { useEffect, useState } from 'react';
import API from '../api';

export default function AdminPanel(){
    const [guidelines, setGuidelines] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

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
  const resG = await API.get('/assessment/guidelines');
  setGuidelines(resG.data.guidelines);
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
  <h3>Add New Guideline</h3>

  <input
    type="text"
    placeholder="Guideline Title"
    value={title}
    onChange={e => setTitle(e.target.value)}
    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
  />

  <textarea
    placeholder="Guideline Description"
    value={description}
    onChange={e => setDescription(e.target.value)}
    style={{ width: '100%', padding: '8px', height: '80px' }}
  />

  <br /><br />

  <button
    onClick={() => {
      API.post('/admin/add-guideline', { title, description })
        .then(() => window.location.reload());
    }}
  >
    Add Guideline
  </button>
</div>
<div className="card">
  <h3>Manage Guidelines</h3>

  {guidelines.length === 0 && (
    <p>No guidelines available</p>
  )}

  {guidelines.map(g => (
    <div key={g._id} style={{ borderBottom: '1px solid #ccc', marginBottom: '10px' }}>
      <h4>{g.title}</h4>
      <p>{g.description}</p>

      <button
        style={{ backgroundColor: 'red', color: 'white' }}
        onClick={() => {
          API.delete(`/admin/delete-guideline/${g._id}`)
            .then(() => window.location.reload());
        }}
      >
        Delete
      </button>
    </div>
  ))}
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
