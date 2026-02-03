import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [form, setForm] = useState({ mobile:'', password:'' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/');
      window.location.reload();
    } catch(err) {
      setMsg(err.response?.data?.msg || 'Login failed');
    }
  }
  return (
    <div className="container">
      <div className="card" style={{maxWidth:480, margin:'0 auto'}}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <input required placeholder="Mobile number" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          <div className="form-field">
            <input required type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          {msg && <div style={{color:'red'}}>{msg}</div>}
          <div style={{textAlign:'right'}}>
            <button className="btn btn-primary" type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
