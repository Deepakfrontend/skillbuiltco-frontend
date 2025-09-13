import React from 'react';
import { useParams } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import { videos } from '../data';
import './VideoPage.css';

const VideoPage = () => {
  const { videoId } = useParams();
  const video = videos.find(v => v.id === videoId);
  const suggestedVideos = videos.filter(v => v.category === video?.category && v.id !== videoId);

  if (!video) {
    return <div>Video not found</div>;
  }

  return (
    <div className="video-page">
      {/* Video Player Section */}
      <section className="video-player-section">
        <div className="container">
          <h1 className="video-title">{video.title}</h1>
          <div className="video-container">
            <iframe 
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              frameBorder="0" 
              allowFullScreen
              title={video.title}
            />
          </div>
          <div className="video-description">
            <p>{video.description}</p>
          </div>
        </div>
      </section>

      {/* Suggested Videos */}
      {suggestedVideos.length > 0 && (
        <section className="suggested-videos">
          <div className="container">
            <h2>More from this Category</h2>
            <div className="videos-grid">
              {suggestedVideos.slice(0, 3).map(video => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default VideoPage;