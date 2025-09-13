import React from 'react';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1 className="hero-title">Explore Learning Categories</h1>
          <p className="hero-subtitle">Find videos to level up your skills and advance your career</p>
          <a href="#categories" className="cta-button">Browse Categories</a>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="categories-section" id="categories">
        <div className="container">
          <h2 className="section-title">Popular Categories</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;