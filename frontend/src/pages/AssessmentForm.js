import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const QUESTIONS = [
  { key:'q1', text:'Do you restrict farm visitors?' },
  { key:'q2', text:'Do you disinfect equipment routinely?' },
  { key:'q3', text:'Do you separate new animals for quarantine?' },
  { key:'q4', text:'Do you separate sick animals from healthy ones?' },
  { key:'q5', text:'Do you buy animals from trusted sources?' },
  { key:'q6', text:'Do you use dedicated clothing/boots on farm?' },
  { key:'q7', text:'Do you maintain cleaning records?' },
  { key:'q8', text:'Do you store feed properly and securely?' }
];

export default function AssessmentForm(){
  const [answers, setAnswers] = useState(QUESTIONS.reduce((acc,q)=>{ acc[q.key]='no'; return acc; }, {}));
  const [result, setResult] = useState(null);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  function setAns(key, val){
    setAnswers(prev => ({...prev, [key]: val}));
  }

  async function handleSubmit(e){
    e.preventDefault();
    try {
      const res = await API.post('/assessment/submit', { answers });
      setResult(res.data.assessment);
    } catch(err) {
      setMsg(err.response?.data?.msg || 'Error submitting');
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:900, margin:'0 auto'}}>
        <h2>Biosecurity Assessment</h2>
        <p className="small">Answer the following Yes / No questions about your farm practices.</p>
        <form onSubmit={handleSubmit}>
          {QUESTIONS.map(q => (
            <div key={q.key} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:'1px solid #f0f0f0'}}>
              <div>{q.text}</div>
              <div>
                <label style={{marginRight:8}}>
                  <input type="radio" name={q.key} checked={answers[q.key]==='yes'} onChange={()=>setAns(q.key,'yes')} /> Yes
                </label>
                <label>
                  <input type="radio" name={q.key} checked={answers[q.key]==='no'} onChange={()=>setAns(q.key,'no')} /> No
                </label>
              </div>
            </div>
          ))}
          <div style={{textAlign:'right', marginTop:12}}>
            <button className="btn btn-primary" type="submit">Submit Assessment</button>
          </div>
        </form>

        {msg && <div style={{color:'red'}}>{msg}</div>}

        {result && (
          <div style={{marginTop:16, padding:12, border:'1px solid #eee', borderRadius:8}}>
            <h3>Result</h3>
            <p><strong>Score:</strong> {result.score}%</p>
            <p><strong>Risk:</strong> {result.risk}</p>
            <p><strong>Recommendations:</strong></p>
            <ul>{result.recommendations.map((r,i)=><li key={i}>{r}</li>)}</ul>
            <div style={{marginTop:10}}>
              <button className="btn" onClick={()=>nav('/')}>Go to Dashboard</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
