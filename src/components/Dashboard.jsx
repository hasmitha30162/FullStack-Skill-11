import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const links = [
    {
      path: '/local-users',
      title: 'Local Users',
      description: 'Fetch and display user data from a local JSON file using fetch()',
      icon: '📁',
      tag: 'Part A – Local JSON',
    },
    {
      path: '/users-api',
      title: 'Users API',
      description: 'Fetch users from JSONPlaceholder public API using fetch()',
      icon: '🌐',
      tag: 'Part B – JSONPlaceholder',
    },
    {
      path: '/fake-posts',
      title: 'Fake API Posts',
      description: 'Fetch posts from a fake API using axios with dropdown filter & refresh',
      icon: '📰',
      tag: 'Part C & D – Axios + Filter',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        padding: '50px 20px 40px',
        textAlign: 'center',
        color: 'white',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📡</div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '10px' }}>
          News Portal
        </h1>
        <p style={{ color: '#a0b4d0', fontSize: '1rem' }}>
          FSAD Skill 11 — React API Integration
        </p>
      </div>

      {/* Navigation Cards */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#555', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Choose a Section
        </h2>
        <div className="card-grid">
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{ textDecoration: 'none' }}
            >
              <div className="card" style={{ cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.icon}</div>
                <span className="badge">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div style={{
                  marginTop: '16px',
                  color: '#0f3460',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}>
                  Open →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
