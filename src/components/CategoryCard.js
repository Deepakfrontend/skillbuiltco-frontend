import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <div className="category-card">
      <div className="category-icon">{category.icon}</div>
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <Link to={`/category/${category.id}`} className="category-link">
        View Videos
      </Link>
    </div>
  );
};

export default CategoryCard;