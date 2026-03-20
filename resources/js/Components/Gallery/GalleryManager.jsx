import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './GalleryManager.css';

const GalleryManager = () => {
  const navigate = useNavigate();
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage] = useState(12);
  
  // Form states
  const [formData, setFormData] = useState({
    description: '',
    image: null,
    is_active: true,
    sort_order: 0
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Fetch gallery items on component mount and page change
  useEffect(() => {
    fetchGalleryItems(currentPage);
  }, [currentPage]);

  // Clean up preview URL when component unmounts
  useEffect(() => {
    return () => {
      if (previewImage && previewImage.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const fetchGalleryItems = async (page = 1) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate('/admin/login');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/admin/gallery?page=${page}&per_page=${perPage}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      
      if (response.status === 401) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }
      
      if (!response.ok) {
        throw new Error('Failed to fetch gallery items');
      }
      
      const data = await response.json();
      
      // Handle both paginated and non-paginated responses
      if (data.data) {
        setGalleryItems(data.data);
        setCurrentPage(data.current_page || 1);
        setLastPage(data.last_page || 1);
        setTotal(data.total || 0);
      } else {
        setGalleryItems(data);
        setLastPage(1);
        setTotal(data.length);
      }
    } catch (error) {
      console.error('Error fetching gallery:', error);
      setMessage('Failed to load gallery items');
    } finally {
      setLoading(false);
    }
  };

  const openImageModal = (imageUrl, description) => {
    setSelectedImage({ url: imageUrl, description });
    setShowImageModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: 'Image must be less than 5MB' }));
        return;
      }
      
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, image: 'File type must be JPEG, PNG, GIF, or WebP' }));
        return;
      }

      setFormData(prev => ({ ...prev, image: file }));
      
      // Create preview URL
      if (previewImage && previewImage.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
      setPreviewImage(URL.createObjectURL(file));
      
      if (errors.image) {
        setErrors(prev => ({ ...prev, image: null }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setErrors({});
    setSubmitting(true);

    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate('/admin/login');
      return;
    }

    // Validate form
    if (!editingItem && !formData.image) {
      setErrors({ image: 'Image is required' });
      setSubmitting(false);
      return;
    }

    const formDataToSend = new FormData();

    // Append form fields
    if (formData.image) {
      formDataToSend.append('image', formData.image);
    }
    formDataToSend.append('description', formData.description || '');
    formDataToSend.append('is_active', formData.is_active ? '1' : '0');
    formDataToSend.append('sort_order', formData.sort_order.toString());

    // Add method override for update
    if (editingItem) {
      formDataToSend.append('_method', 'PUT');
    }

    try {
      const url = editingItem 
        ? `/api/admin/gallery/${editingItem.id}`
        : '/api/admin/gallery';
      
      console.log('Submitting to:', url);
      console.log('Form data:', {
        description: formData.description,
        is_active: formData.is_active,
        sort_order: formData.sort_order,
        hasImage: !!formData.image
      });

      const response = await fetch(url, {
        method: 'POST', // Using POST with _method=PUT for file uploads
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          // Don't set Content-Type - browser will set it with boundary
        },
        body: formDataToSend
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 422 && data.errors) {
          setErrors(data.errors);
          throw new Error('Validation failed');
        }
        if (response.status === 401) {
          localStorage.removeItem('token');
          navigate('/admin/login');
          return;
        }
        throw new Error(data.message || 'Request failed');
      }

      // Success
      setMessage(data.message || `Gallery item ${editingItem ? 'updated' : 'created'} successfully!`);
      resetForm();
      fetchGalleryItems(currentPage);
      
      // Auto-hide message after 3 seconds
      setTimeout(() => {
        setMessage('');
      }, 3000);

    } catch (error) {
      console.error('Submit error:', error);
      if (!error.message.includes('Validation')) {
        setMessage(error.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      description: item.description || '',
      image: null,
      is_active: item.is_active,
      sort_order: item.sort_order || 0
    });
    setPreviewImage(item.image_url);
    setShowForm(true);
    setErrors({});
    
    // Scroll to form
    setTimeout(() => {
      document.querySelector('.gallery-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this image? This action cannot be undone.')) {
      return;
    }

    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to delete image');
      }

      setMessage('Image deleted successfully');
      fetchGalleryItems(currentPage);
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Delete error:', error);
      setMessage(error.message);
    }
  };

  const handleToggleActive = async (item) => {
    const token = localStorage.getItem('token');
    const formDataToSend = new FormData();
    formDataToSend.append('is_active', (!item.is_active).toString());
    formDataToSend.append('_method', 'PUT');

    try {
      const response = await fetch(`/api/admin/gallery/${item.id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
        body: formDataToSend
      });

      if (response.status === 401) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to update status, use the edit button');
      }

      fetchGalleryItems(currentPage);
    } catch (error) {
      console.error('Toggle error:', error);
      setMessage(error.message);
    }
  };

  const handleSortChange = (item, newOrder) => {
    if (newOrder < 0) return;
    
    const token = localStorage.getItem('token');
    const formDataToSend = new FormData();
    formDataToSend.append('sort_order', newOrder);
    formDataToSend.append('_method', 'PUT');

    fetch(`/api/admin/gallery/${item.id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
      body: formDataToSend
    })
    .then(response => {
      if (response.ok) {
        fetchGalleryItems(currentPage);
      }
    })
    .catch(error => console.error('Sort update error:', error));
  };

  const resetForm = () => {
    setFormData({
      description: '',
      image: null,
      is_active: true,
      sort_order: 0
    });
    if (previewImage && previewImage.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setPreviewImage(null);
    setEditingItem(null);
    setShowForm(false);
    setErrors({});
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  if (loading && galleryItems.length === 0) {
    return (
      <div className="gallery-manager">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-manager">
      <div className="page-header">
        <div className="header-title">
          <h1>Gallery Management</h1>
          {total > 0 && <span className="item-count">{total} images</span>}
        </div>
        <div className="header-actions">
          <button
            className="btn-refresh"
            onClick={() => fetchGalleryItems(currentPage)}
            title="Refresh gallery"
          >
            🔄
          </button>
          <button
            className={`btn-primary ${showForm ? 'btn-cancel' : ''}`}
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
          >
            {showForm ? '✕ Cancel' : '+ Add New Image'}
          </button>
        </div>
      </div>

      {message && (
        <div className={`message ${message.includes('success') || message.includes('Success') ? 'success' : 'error'}`}>
          <span className="message-icon">{message.includes('success') ? '✅' : '⚠️'}</span>
          <span>{message}</span>
          <button className="message-close" onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {/* Upload/Edit Form */}
      {showForm && (
        <div className="gallery-form">
          <h2>{editingItem ? 'Edit Image' : 'Add New Image'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="image">
                Image {!editingItem && '<span className="required">*</span>'}
              </label>
              <div className="file-input-wrapper">
                <input
                  type="file"
                  id="image"
                  accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                  onChange={handleImageChange}
                  className={errors.image ? 'error' : ''}
                />
                <div className="file-input-placeholder">
                  {formData.image ? formData.image.name : 'Choose an image...'}
                </div>
              </div>
              {errors.image && <span className="error-text">{errors.image}</span>}
              <small className="help-text">Max size: 5MB. Allowed: JPEG, PNG, GIF, WebP</small>
              
              {previewImage && (
                <div className="image-preview">
                  <img src={previewImage} alt="Preview" />
                  <button 
                    type="button" 
                    className="remove-preview"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, image: null }));
                      if (previewImage.startsWith('blob:')) {
                        URL.revokeObjectURL(previewImage);
                      }
                      setPreviewImage(null);
                    }}
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                maxLength="500"
                placeholder="Enter image description (optional)"
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-text">{errors.description[0]}</span>}
              <small className="help-text">{formData.description.length}/500 characters</small>
            </div>

            <div className="form-row">
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-custom"></span>
                  Active (visible on website)
                </label>
              </div>

              <div className="form-group">
                <label htmlFor="sort_order">Sort Order</label>
                <input
                  type="number"
                  id="sort_order"
                  name="sort_order"
                  value={formData.sort_order}
                  onChange={handleInputChange}
                  min="0"
                  className={errors.sort_order ? 'error' : ''}
                />
                <small className="help-text">Lower numbers appear first</small>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-submit" 
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner-small"></span>
                    {editingItem ? 'Updating...' : 'Uploading...'}
                  </>
                ) : (
                  editingItem ? 'Update Image' : 'Upload Image'
                )}
              </button>
              <button type="button" className="btn-cancel-form" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Gallery Items Grid */}
      <div className="gallery-items-grid">
        {galleryItems.length === 0 ? (
          <div className="no-items">
            <div className="no-items-icon">📷</div>
            <h3>No Gallery Items Yet</h3>
            <p>Click the "Add New Image" button to upload your first image.</p>
          </div>
        ) : (
          galleryItems.map((item) => (
            <div key={item.id} className={`gallery-item-card ${!item.is_active ? 'inactive' : ''}`}>
              <div 
                className="item-image" 
                onClick={() => openImageModal(item.image_url, item.description)}
                style={{ cursor: 'pointer' }}
              >
                <img 
                  src={item.image_url} 
                  alt={item.description || 'Gallery image'} 
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error';
                  }}
                />
                <div className="image-zoom-icon">🔍</div>
                {!item.is_active && (
                  <div className="inactive-badge">Inactive</div>
                )}
              </div>
      {/* <div className="gallery-items-grid">
        {galleryItems.length === 0 ? (
          <div className="no-items">
            <div className="no-items-icon">📷</div>
            <h3>No Gallery Items Yet</h3>
            <p>Click the "Add New Image" button to upload your first image.</p>
          </div>
        ) : (
          galleryItems.map((item) => (
            <div key={item.id} className={`gallery-item-card ${!item.is_active ? 'inactive' : ''}`}>
              <div className="item-image">
                <img 
                  src={item.image_url} 
                  alt={item.description || 'Gallery image'} 
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error';
                  }}
                />
                {!item.is_active && (
                  <div className="inactive-badge">Inactive</div>
                )}
              </div> */}
              
              <div className="item-details">
                <p className="item-description" title={item.description}>
                  {item.description || <span className="no-description">No description</span>}
                </p>
                
                <div className="item-meta">
                  <div className="meta-row">
                    <span className="meta-label">Order:</span>
                    <div className="sort-controls">
                      <button 
                        className="sort-btn"
                        onClick={() => handleSortChange(item, item.sort_order - 1)}
                        disabled={item.sort_order <= 0}
                      >
                        −
                      </button>
                      <span className="sort-value">{item.sort_order}</span>
                      <button 
                        className="sort-btn"
                        onClick={() => handleSortChange(item, item.sort_order + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <div className="meta-row">
                    <span className="meta-label">Views:</span>
                    <span className="meta-value">{item.views || 0}</span>
                  </div>
                  
                  <div className="meta-row">
                    <span className="meta-label">Added:</span>
                    <span className="meta-value">{formatDate(item.created_at)}</span>
                  </div>
                </div>
                
                <div className="item-actions">
                  <button
                    className={`btn-toggle ${item.is_active ? 'active' : 'inactive'}`}
                    onClick={() => handleToggleActive(item)}
                    title={item.is_active ? 'Click to hide from website' : 'Click to show on website'}
                  >
                    {item.is_active ? 'Active' : 'Inactive'}
                  </button>
                  <button 
                    className="btn-edit" 
                    onClick={() => handleEdit(item)}
                    title="Edit image"
                  >
                    ✎ Edit
                  </button>
                  <button 
                    className="btn-delete" 
                    onClick={() => handleDelete(item.id)}
                    title="Delete image"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {lastPage > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn prev"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>
          
          <div className="pagination-pages">
            {Array.from({ length: Math.min(5, lastPage) }, (_, i) => {
              // Show pages around current page
              let pageNum;
              if (lastPage <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= lastPage - 2) {
                pageNum = lastPage - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <button
                  key={pageNum}
                  className={`pagination-page ${currentPage === pageNum ? 'active' : ''}`}
                  onClick={() => handlePageChange(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}
            
            {lastPage > 5 && currentPage < lastPage - 2 && (
              <>
                <span className="pagination-ellipsis">...</span>
                <button
                  className="pagination-page"
                  onClick={() => handlePageChange(lastPage)}
                >
                  {lastPage}
                </button>
              </>
            )}
          </div>
          
          <button
            className="pagination-btn next"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === lastPage}
          >
            Next →
          </button>
        </div>
      )}

      {/* Footer stats */}
      {galleryItems.length > 0 && (
        <div className="gallery-footer">
          <p>
            Showing {galleryItems.length} of {total} images 
            {lastPage > 1 && ` • Page ${currentPage} of ${lastPage}`}
          </p>
        </div>
      )}
      
      {showImageModal && selectedImage && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="image-modal-close" onClick={closeImageModal}>×</button>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.description || 'Gallery image'} 
              className="image-modal-full"
            />
            {selectedImage.description && (
              <div className="image-modal-caption">
                <p>{selectedImage.description}</p>
              </div>
            )}
            <div className="image-modal-actions">
              <a 
                href={selectedImage.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="image-modal-download"
              >
                ⬇️ Open in new tab
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryManager;