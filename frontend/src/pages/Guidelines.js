import React from 'react';
export default function Guidelines(){
  const guidelines = [
    { title:'Restrict Visitors', body:'Allow essential staff only. Keep visitor log and disinfect footwear.' },
    { title:'Disinfection', body:'Regular cleaning and disinfection of equipment, feeding areas and boots.' },
    { title:'Quarantine New Animals', body:'Keep new animals separate for minimum of 14 days and monitor health.' },
    { title:'Separate Sick Animals', body:'Isolate sick animals immediately and contact veterinarian.' },
    { title:'Buy From Trusted Sources', body:'Avoid unknown suppliers and quarantine any new arrivals.' },
    { title:'Use Farm-specific Clothing', body:'Use dedicated boots and clothing while on the farm.' }
  ];
  return (
    <div className="container">
      <div className="card">
        <h2>Biosecurity Guidelines</h2>
        <p className="small">Follow these best practices to reduce disease risk.</p>
      </div>
      <div className="grid">
        {guidelines.map((g,i)=>(
          <div key={i} className="card">
            <h3>{g.title}</h3>
            <p>{g.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
