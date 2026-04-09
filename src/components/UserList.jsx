import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch users from API');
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

      <h1 className="page-title">🌐 Users API</h1>
      <p className="page-subtitle">
        Data fetched from <strong>JSONPlaceholder</strong> using <strong>fetch()</strong>
      </p>

      {loading && <div className="loading">⏳ Loading users from API...</div>}
      {error && <div className="error">❌ Error: {error}</div>}

      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <div className="card" key={user.id}>
              <span className="badge">JSONPlaceholder API</span>
              <h3>👤 {user.name}</h3>
              <p><span className="label">Email:</span> {user.email}</p>
              <p><span className="label">Phone:</span> {user.phone}</p>
              <p><span className="label">Username:</span> @{user.username}</p>
              <p><span className="label">Company:</span> {user.company?.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;
