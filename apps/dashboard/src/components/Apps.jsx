import React from "react";

const Apps = () => {
  return (
    <>
      <h3 className="title">Apps</h3>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', fontSize: '1.1rem' }}>No connected apps found.</p>
        <button className="btn btn-blue">Explore Apps</button>
      </div>
    </>
  );
};

export default Apps;