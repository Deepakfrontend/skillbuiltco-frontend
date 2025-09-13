import React, { useState } from 'react';
import { categories } from '../data';
import './AdminPanel.css';

const AdminPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [videoData, setVideoData] = useState({
    title: '',
    category: '',
    description: '',
    youtubeId: '',
    thumbnail: ''
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username === 'admin' && loginData.password === 'admin123') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    alert('Video uploaded successfully! (This is a demo)');
    setVideoData({
      title: '',
      category: '',
      description: '',
      youtubeId: '',
      thumbnail: ''
    });
  };

  return (
    <div className="admin-panel">
      <section className="admin-section">
        <div className="container">
          <div className="admin-container">
            {!isLoggedIn ? (
              <div className="login-form">
                <h2>Admin Login</h2>
                <form onSubmit={handleLogin}>
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Username" 
                      value={loginData.username}
                      onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      type="password" 
                      placeholder="Password" 
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      required 
                    />
                  </div>
                  <button type="submit" className="admin-button">Login</button>
                </form>
              </div>
            ) : (
              <div className="upload-form">
                <h2>Upload New Video</h2>
                <form onSubmit={handleUpload}>
                  <div className="form-group">
                    <label>Video Title</label>
                    <input 
                      type="text" 
                      placeholder="Enter video title" 
                      value={videoData.title}
                      onChange={(e) => setVideoData({...videoData, title: e.target.value})}
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <select 
                      value={videoData.category}
                      onChange={(e) => setVideoData({...videoData, category: e.target.value})}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Video Description</label>
                    <textarea 
                      placeholder="Enter video description" 
                      rows="4" 
                      value={videoData.description}
                      onChange={(e) => setVideoData({...videoData, description: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>YouTube Video ID</label>
                    <input 
                      type="text" 
                      placeholder="e.g., dQw4w9WgXcQ" 
                      value={videoData.youtubeId}
                      onChange={(e) => setVideoData({...videoData, youtubeId: e.target.value})}
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label>Thumbnail URL</label>
                    <input 
                      type="url" 
                      placeholder="Enter thumbnail image URL"
                      value={videoData.thumbnail}
                      onChange={(e) => setVideoData({...videoData, thumbnail: e.target.value})}
                    />
                  </div>

                  <button type="submit" className="admin-button">Upload Video</button>
                  <button 
                    type="button" 
                    className="admin-button secondary" 
                    onClick={() => setIsLoggedIn(false)}
                  >
                    Logout
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;