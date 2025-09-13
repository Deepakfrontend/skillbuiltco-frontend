import React from 'react';
import { Link } from 'react-router-dom';
import './VideoCard.css';

const VideoCard = ({ video }) => {
  return (
    <div className="video-card">
      <div className="video-thumbnail">
        <img src={video.thumbnail} alt={video.title} />
        <div className="play-button">▶</div>
      </div>
      <div className="video-info">
        <h3>{video.title}</h3>
        <p>{video.description}</p>
        <Link to={`/video/${video.id}`} className="video-link">
          Watch Now
        </Link>
      </div>
    </div>
  );
};

export default VideoCard;