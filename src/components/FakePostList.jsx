import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterUserId, setFilterUserId] = useState('all');
  const [key, setKey] = useState(0); // used to trigger refresh

  const fetchPosts = () => {
    setLoading(true);
    setError(null);

    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        setPosts(response.data);
        setFilteredPosts(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch posts: ' + err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, [key]);

  // Apply dropdown filter
  useEffect(() => {
    if (filterUserId === 'all') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter((p) => p.userId === parseInt(filterUserId)));
    }
  }, [filterUserId, posts]);

  const handleRefresh = () => {
    setFilterUserId('all');
    setKey((prev) => prev + 1);
  };

  // Get unique userIds for dropdown
  const userIds = [...new Set(posts.map((p) => p.userId))].sort((a, b) => a - b);

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Back to Dashboard</Link>

      <h1 className="page-title">📰 Fake API Posts</h1>
      <p className="page-subtitle">
        Data fetched using <strong>axios</strong> from JSONPlaceholder Posts API
      </p>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '25px', alignItems: 'center' }}>
        <button className="refresh-btn" onClick={handleRefresh}>
          🔄 Refresh
        </button>

        <div className="filter-bar">
          <label>Filter by User ID:</label>
          <select
            value={filterUserId}
            onChange={(e) => setFilterUserId(e.target.value)}
          >
            <option value="all">All Users</option>
            {userIds.map((id) => (
              <option key={id} value={id}>User {id}</option>
            ))}
          </select>
        </div>

        {!loading && (
          <span style={{ color: '#666', fontSize: '0.9rem' }}>
            Showing <strong>{filteredPosts.length}</strong> posts
          </span>
        )}
      </div>

      {loading && <div className="loading">⏳ Loading posts via axios...</div>}
      {error && <div className="error">❌ {error}</div>}

      {!loading && !error && (
        <div className="card-grid">
          {filteredPosts.slice(0, 20).map((post) => (
            <div className="card" key={post.id}>
              <span className="badge">User {post.userId}</span>
              <h3>{post.title.charAt(0).toUpperCase() + post.title.slice(1)}</h3>
              <p>{post.body}</p>
              <p style={{ marginTop: '10px', fontSize: '0.8rem', color: '#999' }}>
                Post ID: #{post.id}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FakePostList;
