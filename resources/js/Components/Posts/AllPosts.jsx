import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './AllPosts.css';
import white_arrow from '../../assets/white-arrow.png';

const AllPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalPosts: 0,
    hasMorePages: false
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedPost, setSelectedPost] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const searchTerm = searchParams.get('search') || '';

  useEffect(() => {
    fetchPosts();
  }, [currentPage, searchTerm]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const queryParams = new URLSearchParams({
        page: currentPage,
        search: searchTerm,
        per_page: 9
      }).toString();
      
      console.log('Fetching from:', `/api/posts/list?${queryParams}`);
      
      const response = await fetch(`/api/posts/list?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      setPosts(data.posts || []);
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalPosts: data.totalPosts || 0,
        hasMorePages: data.hasMorePages || false
      });
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts([]);
      setPagination({
        currentPage: 1,
        totalPages: 1,
        totalPosts: 0,
        hasMorePages: false
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    setSearchParams(prev => {
      prev.set('page', page);
      return prev;
    });
    window.scrollTo(0, 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const search = formData.get('search');
    setSearchParams(prev => {
      if (search) {
        prev.set('search', search);
      } else {
        prev.delete('search');
      }
      prev.set('page', 1);
      return prev;
    });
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

  const getPaperTypeColor = () => {
    return '#212EA0'; // Default blue for all papers
  };

  const getPaperTypeText = () => {
    return 'Publication';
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

  // Generate pagination buttons
  const generatePaginationButtons = () => {
    const buttons = [];
    const totalPages = pagination.totalPages;
    const currentPage = pagination.currentPage;
    
    // Previous button
    buttons.push(
      <button
        key="prev"
        className="pagination-btn"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>
    );
    
    // Page numbers
    if (totalPages <= 5) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <button
            key={i}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        );
      }
    } else {
      // Show first page
      buttons.push(
        <button
          key={1}
          className={`pagination-btn ${currentPage === 1 ? 'active' : ''}`}
          onClick={() => handlePageChange(1)}
        >
          1
        </button>
      );
      
      // Show ellipsis if needed
      if (currentPage > 3) {
        buttons.push(<span key="left-ellipsis" className="pagination-ellipsis">...</span>);
      }
      
      // Show pages around current page
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        if (i === 1 || i === totalPages) continue;
        buttons.push(
          <button
            key={i}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        );
      }
      
      // Show ellipsis if needed
      if (currentPage < totalPages - 2) {
        buttons.push(<span key="right-ellipsis" className="pagination-ellipsis">...</span>);
      }
      
      // Show last page
      buttons.push(
        <button
          key={totalPages}
          className={`pagination-btn ${currentPage === totalPages ? 'active' : ''}`}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </button>
      );
    }
    
    // Next button
    buttons.push(
      <button
        key="next"
        className="pagination-btn"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    );
    
    return buttons;
  };

  if (loading) {
    return (
      <div className="all-posts-container">
        <div className="loading-posts">
          <div className="loading-spinner"></div>
          <p>Loading research papers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="all-posts-container">
      <div className="posts-header">
        <h1>All Publications</h1>
        <p>Browse through our research papers and publications</p>
      </div>

      {/* Search Section */}
      <div className="posts-controls">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            name="search"
            placeholder="Search publications by title, author, or keywords..."
            defaultValue={searchTerm}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => {
                setSearchParams(prev => {
                  prev.delete('search');
                  prev.set('page', 1);
                  return prev;
                });
              }}
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {/* Pagination Info */}
      {posts.length > 0 && (
        <div className="pagination-info">
          <span>Showing {posts.length} of {pagination.totalPosts} publications</span>
        </div>
      )}

      {/* Posts Grid */}
      <div className="posts-grid">
        {posts.length === 0 ? (
          <div className="no-posts">
            <p>{searchTerm ? 'No publications found matching your search.' : 'No publications found.'}</p>
            <p>Try adjusting your search or check back later.</p>
          </div>
        ) : (
          posts.map((post) => {
            const paperTypeColor = getPaperTypeColor();
            const paperTypeText = getPaperTypeText();
            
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
          })
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="pagination-controls">
          <div className="pagination">
            {generatePaginationButtons()}
          </div>
        </div>
      )}

      {/* Post Details Modal */}
      {showModal && selectedPost && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            
            <div className="modal-header">
              <div className="modal-header-content" style={{ backgroundColor: getPaperTypeColor() }}>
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
                      style={{ borderColor: getPaperTypeColor(), color: getPaperTypeColor() }}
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
                  style={{ backgroundColor: getPaperTypeColor() }}
                >
                  Read Full Paper <img src={white_arrow} alt="" />
                </a>
              ) : (
                <button className="btn primary-btn" disabled style={{opacity: 0.6, cursor: 'not-allowed', backgroundColor: getPaperTypeColor() }}>
                  Paper Link Not Available
                </button>
              )}
              <button className="btn secondary-btn" onClick={closeModal} style={{ borderColor: getPaperTypeColor(), color: getPaperTypeColor() }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPosts;