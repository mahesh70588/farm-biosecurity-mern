import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Guidelines() {

  // 1️⃣ State to store guidelines from database
  const [guidelines, setGuidelines] = useState([]);

  // 2️⃣ Fetch guidelines when page loads
  useEffect(() => {
    API.get('/assessment/guidelines')
      .then(res => {
        setGuidelines(res.data.guidelines);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  // 3️⃣ UI to display guidelines
  return (
    <div className="container">
      <div className="card">
        <h2>Biosecurity Guidelines</h2>
        <p>These guidelines are provided by Admin.</p>
      </div>

      {guidelines.length === 0 && (
        <p>No guidelines added yet.</p>
      )}

      {guidelines.map(g => (
        <div key={g._id} className="card">
          <h3>{g.title}</h3>
          <p>{g.description}</p>
        </div>
      ))}
    </div>
  );
}
