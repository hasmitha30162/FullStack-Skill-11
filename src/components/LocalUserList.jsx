import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LocalUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/users.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load local users.json');
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Dashboard</Link>

      <h1 className="page-title">📁 Local Users</h1>
      <p className="page-subtitle">
        Data fetched from <code>public/users.json</code> using <strong>fetch()</strong>
      </p>

      {loading && <div className="loading">⏳ Loading users...</div>}
      {error && <div className="error">❌ Error: {error}</div>}

      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <div className="card" key={user.id}>
              <span className="badge">Local JSON</span>
              <h3>👤 {user.name}</h3>
              <p><span className="label">Email:</span> {user.email}</p>
              <p><span className="label">Phone:</span> {user.phone}</p>
              <p><span className="label">ID:</span> #{user.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocalUserList;
