import React from 'react';
import { useParams } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import { categories, videos } from '../data';
import './CategoryPage.css';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const category = categories.find(cat => cat.id === categoryId);
  const categoryVideos = videos.filter(video => video.category === categoryId);

  if (!category) {
    return <div>Category not found</div>;
  }

  return (
    <div className="category-page">
      {/* Category Header */}
      <section className="category-header">
        <div className="container">
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="videos-section">
        <div className="container">
          <div className="videos-grid">
            {categoryVideos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;