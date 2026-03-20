import React, { useState, useEffect } from 'react';
import './Gallery.css';
import defaultImage from '../../assets/dolamichest-logo.jpeg';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage, setPerPage] = useState(12);

  useEffect(() => {
    fetchGallery(currentPage);
  }, [currentPage]);

  const fetchGallery = async (page = 1) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/gallery?page=${page}&per_page=${perPage}`);
      if (!response.ok) {
        throw new Error('Failed to fetch gallery');
      }
      const data = await response.json();
      
      setImages(data.data);
      setCurrentPage(data.current_page);
      setLastPage(data.last_page);
      setTotal(data.total);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const recordView = async (imageId) => {
    try {
      await fetch(`/api/gallery/${imageId}/view`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
    } catch (error) {
      console.error('Error recording view:', error);
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
    
    // Record view
    recordView(image.id);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && images.length === 0) {
    return (
      <div className="gallery-container">
        <div className="loading-gallery">
          <div className="loading-spinner"></div>
          <p>Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h2>Our Gallery</h2>
        <p>Explore our collection of memorable moments</p>
        {total > 0 && (
          <span className="gallery-stats">{total} images</span>
        )}
      </div>

      {images.length === 0 ? (
        <div className="no-images">
          <p>No images in the gallery yet.</p>
          <p>Check back later!</p>
        </div>
      ) : (
        <>
          <div className="gallery-grid">
            {images.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                onClick={() => openModal(item)}
              >
                <div className="gallery-image-wrapper">
                  <img
                    src={item.image_url || defaultImage}
                    alt={item.description || 'Gallery image'}
                    className="gallery-image"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = defaultImage;
                    }}
                  />
                  {item.description && (
                    <div className="gallery-overlay">
                      <p className="gallery-description">{item.description}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {lastPage > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ← Previous
              </button>
              
              <div className="pagination-pages">
                {Array.from({ length: lastPage }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`pagination-page ${currentPage === page ? 'active' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === lastPage}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {/* Modal for full-size image */}
      {showModal && selectedImage && (
        <div className="gallery-modal-overlay" onClick={closeModal}>
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <img
              src={selectedImage.image_url}
              alt={selectedImage.description || 'Gallery image'}
              className="modal-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = defaultImage;
              }}
            />
            {selectedImage.description && (
              <div className="modal-description">
                <p>{selectedImage.description}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;