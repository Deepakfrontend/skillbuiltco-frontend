import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">
            <h2>Skillbuiltco</h2>
          </Link>
        </div>
        <ul className="nav-menu">
          <li>
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/category/web-dev" 
              className={`nav-link ${location.pathname.includes('/category') ? 'active' : ''}`}
            >
              Categories
            </Link>
          </li>
          <li>
            <Link 
              to="/admin" 
              className={`nav-link admin-link ${location.pathname === '/admin' ? 'active' : ''}`}
            >
              Admin Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;