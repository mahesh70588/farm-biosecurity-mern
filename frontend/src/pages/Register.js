import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
export default function Register(){
  const [form, setForm] = useState({ name:'', mobile:'', location:'', farmType:'Pig', password:'' });
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    try{
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/');
    } catch(err) {
      setMsg(err.response?.data?.msg || 'Registration failed');
    }
  }
  return (
    <div className="container">
      <div className="card" style={{maxWidth:600, margin:'0 auto'}}>
        <h2>Register (Farmer)</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <input required placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          <div className="form-field">
            <input required placeholder="Mobile number" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          <div className="form-field">
            <input placeholder="Location (village/district)" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          <div className="form-field">
            <select value={form.farmType} onChange={e=>setForm({...form,farmType:e.target.value})} style={{width:'100%',padding:10}}>
              <option>Pig</option>
              <option>Poultry</option>
            </select>
          </div>
          <div className="form-field">
            <input required type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={{width:'100%',padding:10}} />
          </div>
          {msg && <div style={{color:'red'}}>{msg}</div>}
          <div style={{textAlign:'right'}}>
            <button className="btn btn-primary" type="submit">Register & Continue</button>
          </div>
        </form>
      </div>
    </div>
  );
}
