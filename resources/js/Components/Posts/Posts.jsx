import React, { useState, useEffect, useRef } from 'react';
import './Posts.css';
import white_arrow from '../../assets/white-arrow.png';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import { useNavigate } from 'react-router-dom';

const Posts = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef();

  useEffect(() => {
    fetchPosts();
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      
      const postsData = await response.json();
      setPosts(postsData);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not specified';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return 'Invalid date';
    }
  };

  const generateExcerpt = (description) => {
    if (!description) return 'No abstract available';
    
    const text = description.replace(/<[^>]*>/g, '');
    const cleanText = text.replace(/\s+/g, ' ').trim();
    
    if (cleanText.length <= 150) {
      return cleanText;
    }
    
    return cleanText.substring(0, 150) + '...';
  };

  const getPaperTypeColor = (post) => {
    return '#212EA0';
  };

  const getPaperTypeText = (post) => {
    return 'Publications';
  };

  const openModal = (post) => {
    setSelectedPost(post);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
  };

  const slideForward = () => {
    const totalSlides = Math.ceil(postsToShow.length / (isMobile ? 1 : 2));
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const slideBackward = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const calculateSliderTransform = () => {
    return `translateX(-${currentSlide * (isMobile ? 100 : 50)}%)`;
  };

  if (loading) {
    return (
      <div className='posts' id="posts">
        <div className="loading-posts">
          <div className="loading-spinner"></div>
          <p>Loading research papers...</p>
        </div>
      </div>
    );
  }

  // Show only first 5 posts
  const postsToShow = posts.slice(0, 5);
  const totalSlides = Math.ceil(postsToShow.length / (isMobile ? 1 : 2));
  const showArrows = postsToShow.length > (isMobile ? 1 : 2);

  return (
    <div className='posts' id="posts">
      {/* <div className="posts-header">
        <h2>Research Papers & Publications</h2>
        <p>Explore our latest research findings and academic publications</p>
      </div> */}

      {postsToShow.length === 0 ? (
        <div className="no-posts">
          <p>No research papers available at the moment.</p>
          <p>Check back later for new publications!</p>
        </div>
      ) : (
        <>
          <div className="posts-slider-wrapper">
            {showArrows && (
              <>
                <button 
                  className={`slider-arrow left-arrow ${currentSlide === 0 ? 'disabled' : ''}`}
                  onClick={slideBackward}
                  disabled={currentSlide === 0}
                  aria-label="Previous posts"
                >
                  <img src={back_icon} alt="Previous" />
                </button>
                <button 
                  className={`slider-arrow right-arrow ${currentSlide === totalSlides - 1 ? 'disabled' : ''}`}
                  onClick={slideForward}
                  disabled={currentSlide === totalSlides - 1}
                  aria-label="Next posts"
                >
                  <img src={next_icon} alt="Next" />
                </button>
              </>
            )}

            <div className="posts-slider-container">
              <div 
                className="posts-slider" 
                ref={sliderRef}
                style={{
                  transform: calculateSliderTransform()
                }}
              >
                {(() => {
                  const slides = [];
                  const itemsPerSlide = isMobile ? 1 : 2;
                  
                  for (let i = 0; i < postsToShow.length; i += itemsPerSlide) {
                    const slidePosts = postsToShow.slice(i, i + itemsPerSlide);
                    slides.push(
                      <div key={i} className={`slider-page ${isMobile ? 'mobile-page' : ''}`}>
                        {slidePosts.map((post) => {
                          const paperTypeColor = getPaperTypeColor(post);
                          const paperTypeText = getPaperTypeText(post);
                          
                          return (
                            <div 
                              key={post.id} 
                              className="post-card"
                              onClick={() => openModal(post)}
                            >
                              <div className="post-header" style={{ backgroundColor: paperTypeColor }}>
                                <div className="paper-icon">
                                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                  </svg>
                                </div>
                                <div className="post-overlay">
                                  <span className="view-details-btn">View Details</span>
                                </div>
                                <div className="post-badge" style={{ backgroundColor: paperTypeColor }}>
                                  {paperTypeText}
                                </div>
                              </div>
                              
                              <div className="post-content">
                                <h3 className="post-title">{post.title || 'Untitled Publication'}</h3>
                                
                                <div className="post-meta">
                                  <div className="meta-item">
                                    <span className="meta-icon">👤</span>
                                    <span className="meta-text">{post.author || 'Anonymous'}</span>
                                  </div>
                                  
                                  <div className="meta-item">
                                    <span className="meta-icon">📅</span>
                                    <span className="meta-text">
                                      {formatDate(post.published_at)}
                                    </span>
                                  </div>
                                </div>
                                
                                <p className="post-excerpt">
                                  {generateExcerpt(post.description)}
                                </p>
                                
                                <div className="post-footer">
                                  <button className="post-btn" style={{ backgroundColor: paperTypeColor }}>
                                    Read More <img src={white_arrow} alt="" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                  return slides;
                })()}
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          {totalSlides > 1 && (
            <div className="slide-indicators">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`slide-dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Show message if there are more than 5 posts */}
          {posts.length > 5 && (
            <div className="more-posts-message">
              <p>+{posts.length - 5} more publications available</p>
              <button 
                className="view-all-btn-small"
                onClick={() => navigate('/posts/list')}
                style={{ borderColor: '#212EA0', color: '#212EA0' }}
              >
                View All Publications
              </button>
            </div>
          )}

          <div className="view-all-container">
            <button 
              className="view-all-btn"
              onClick={() => navigate('/posts/list')}
              style={{ backgroundColor: '#212EA0' }}
            >
              View All Publications <img src={white_arrow} alt="" />
            </button>
          </div>
        </>
      )}

      {/* Post Details Modal */}
      {showModal && selectedPost && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            
            <div className="modal-header">
              <div className="modal-header-content" style={{ backgroundColor: getPaperTypeColor(selectedPost) }}>
                <div className="paper-icon-large">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
              </div>
              
              <div className="modal-title-section">
                <h2>{selectedPost.title || 'Untitled Publication'}</h2>
                <div className="modal-meta">
                  <div className="modal-meta-item">
                    <strong>👤 Author:</strong>
                    <span>{selectedPost.author || 'Anonymous'}</span>
                  </div>
                  
                  <div className="modal-meta-item">
                    <strong>📅 Published Date:</strong>
                    <span>{formatDate(selectedPost.published_at)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>Description</h3>
                <div className="post-description">
                  {selectedPost.description ? (
                    <div dangerouslySetInnerHTML={{ __html: selectedPost.description }} />
                  ) : (
                    <p className="short-description">No abstract available for this publication.</p>
                  )}
                </div>
              </div>
              
              {selectedPost.link && (
                <div className="modal-section">
                  <h3>Access the Full Paper</h3>
                  <div className="paper-link">
                    <a 
                      href={selectedPost.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="paper-link-btn"
                      style={{ borderColor: getPaperTypeColor(selectedPost), color: getPaperTypeColor(selectedPost) }}
                    >
                      <span>📖 Open Full Paper</span>
                      <small>Opens in new tab</small>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              {selectedPost.link ? (
                <a 
                  href={selectedPost.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn primary-btn"
                  style={{ backgroundColor: getPaperTypeColor(selectedPost) }}
                >
                  Read Full Paper <img src={white_arrow} alt="" />
                </a>
              ) : (
                <button className="btn primary-btn" disabled style={{opacity: 0.6, cursor: 'not-allowed', backgroundColor: getPaperTypeColor(selectedPost) }}>
                  Paper Link Not Available
                </button>
              )}
              <button className="btn secondary-btn" onClick={closeModal} style={{ borderColor: getPaperTypeColor(selectedPost), color: getPaperTypeColor(selectedPost) }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Posts;