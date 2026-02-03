import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Dashboard(){
  const userRaw = localStorage.getItem('user');
  const user = userRaw ? JSON.parse(userRaw) : null;
  const [assessment, setAssessment] = useState(null);

  useEffect(()=>{
    async function fetchLatest(){
      try{
        const res = await API.get('/assessment/latest');
        setAssessment(res.data.assessment);
      } catch(e){
        // ignore
      }
    }
    fetchLatest();
  },[]);

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome, {user?.name}</h2>
        <p className="small">Farm Type: {user?.farmType} | Location: {user?.location || 'Not provided'}</p>
      </div>

      <div className="card grid">
        <div>
          <h3>Latest Assessment</h3>
          {assessment ? (
            <>
              <p><strong>Score:</strong> {assessment.score}%</p>
              <p><strong>Risk Level:</strong> {assessment.risk}</p>
              <p><strong>Date:</strong> {new Date(assessment.createdAt).toLocaleString()}</p>
              <p><strong>Recommendations:</strong></p>
              <ul>
                {assessment.recommendations.map((r,i)=><li key={i}>{r}</li>)}
              </ul>
            </>
          ) : <p className="small">No assessment done yet. Please complete an assessment.</p>}
        </div>
        <div>
          <h3>Quick Actions</h3>
          <div style={{display:'flex', flexDirection:'column', gap:8}}>
            <a href="/assessment" className="btn btn-primary">Take Assessment</a>
            <a href="/guidelines" className="btn">View Guidelines</a>
          </div>
        </div>
      </div>
    </div>
  );
}
