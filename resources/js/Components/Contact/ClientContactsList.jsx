import React, { useState, useEffect } from 'react';
import './ClientContacts.css';

const ClientContactsList = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedContact, setSelectedContact] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Fetch contacts
    const fetchContacts = async (page = 1, search = '') => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: page,
                ...(search && { search: search })
            });

            const response = await fetch(`/api/admin/contacts?${params}`);
            const data = await response.json();
            
            setContacts(data);
            setCurrentPage(data.current_page);
        } catch (error) {
            console.error('Error fetching contacts:', error);
            alert('Failed to load contacts');
        } finally {
            setLoading(false);
        }
    };

    // Fetch single contact
    const fetchContact = async (id) => {
        try {
            const response = await fetch(`/api/admin/contacts/${id}`);
            const data = await response.json();
            setSelectedContact(data);
            setShowModal(true);
        } catch (error) {
            console.error('Error fetching contact:', error);
            alert('Failed to load contact details');
        }
    };

    // Delete contact
    const deleteContact = async (id) => {
        if (!window.confirm('Are you sure you want to delete this contact?')) {
            return;
        }

        try {
            const response = await fetch(`/api/admin/contacts/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                alert('Contact deleted successfully');
                fetchContacts(currentPage, searchTerm);
            } else {
                throw new Error('Failed to delete contact');
            }
        } catch (error) {
            console.error('Error deleting contact:', error);
            alert('Failed to delete contact');
        }
    };

    // Search handler
    const handleSearch = (e) => {
        e.preventDefault();
        fetchContacts(1, searchTerm);
    };

    // Pagination handlers
    const handlePageChange = (page) => {
        fetchContacts(page, searchTerm);
    };

    // Clear search
    const handleClearSearch = () => {
        setSearchTerm('');
        fetchContacts(1, '');
    };

    // Load contacts on component mount
    useEffect(() => {
        fetchContacts();
    }, []);

    // Highlight search terms in text
    const highlightText = (text, search) => {
        if (!search || !text) return text;
        
        const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        const parts = text.split(regex);
        
        return parts.map((part, index) => 
            regex.test(part) ? <mark key={index}>{part}</mark> : part
        );
    };

    return (
        <div className="contacts-admin">
            {/* Header */}
            <div className="admin-header">
                <h1>Contact Submissions</h1>
                <div className="stats">
                    <span className="stat-total">Total: {contacts.total || 0}</span>
                </div>
            </div>

            {/* Search Form */}
            <div className="search-section">
                <form onSubmit={handleSearch} className="search-form">
                    <div className="search-input-group">
                        <input
                            type="text"
                            placeholder="Search by name, email, phone, message, or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        <button type="submit" className="search-btn">
                            <i className="fas fa-search"></i> Search
                        </button>
                        {searchTerm && (
                            <button 
                                type="button" 
                                onClick={handleClearSearch}
                                className="clear-btn"
                            >
                                <i className="fas fa-times"></i> Clear
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Contacts Table */}
            <div className="contacts-table-container">
                {loading ? (
                    <div className="loading">Loading contacts...</div>
                ) : (
                    <>
                        {contacts.data && contacts.data.length === 0 ? (
                            <div className="no-contacts">
                                <i className="fas fa-inbox"></i>
                                <p>No contact submissions found.</p>
                            </div>
                        ) : (
                            <>
                                <div className="table-responsive">
                                    <table className="contacts-table">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Phone</th>
                                                <th>Message Preview</th>
                                                <th>Received</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {contacts.data && contacts.data.map(contact => (
                                                <tr key={contact.id} className={!contact.read_at ? 'unread' : ''}>
                                                    <td className="contact-id">#{contact.id}</td>
                                                    <td className="contact-name">
                                                        <strong>
                                                            {searchTerm ? highlightText(contact.name, searchTerm) : contact.name}
                                                        </strong>
                                                        {!contact.read_at && <span className="badge new">New</span>}
                                                    </td>
                                                    <td className="contact-email">
                                                        <a href={`mailto:${contact.email}`}>
                                                            {searchTerm ? highlightText(contact.email, searchTerm) : contact.email}
                                                        </a>
                                                    </td>
                                                    <td className="contact-phone">
                                                        {searchTerm ? highlightText(contact.phone, searchTerm) : contact.phone}
                                                    </td>
                                                    <td className="contact-message">
                                                        {searchTerm ? 
                                                            highlightText(contact.message.substring(0, 50) + (contact.message.length > 50 ? '...' : ''), searchTerm)
                                                            : contact.message.substring(0, 50) + (contact.message.length > 50 ? '...' : '')
                                                        }
                                                    </td>
                                                    <td className="contact-date">
                                                        <div>
                                                            {new Date(contact.created_at).toLocaleDateString()}
                                                        </div>
                                                        <small>
                                                            {new Date(contact.created_at).toLocaleTimeString()}
                                                        </small>
                                                    </td>
                                                    <td className="contact-actions">
                                                        <button 
                                                            onClick={() => fetchContact(contact.id)}
                                                            className="btn view-btn"
                                                            title="View Details"
                                                        >
                                                            <i className="fas fa-eye"></i>
                                                        </button>
                                                        <button 
                                                            onClick={() => deleteContact(contact.id)}
                                                            className="btn delete-btn"
                                                            title="Delete"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                {contacts.links && contacts.links.length > 3 && (
                                    <div className="pagination">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="pagination-btn"
                                        >
                                            <i className="fas fa-chevron-left"></i> Previous
                                        </button>

                                        <div className="pagination-numbers">
                                            {contacts.links.map((link, index) => (
                                                link.url && !isNaN(link.label) && (
                                                    <button
                                                        key={index}
                                                        onClick={() => handlePageChange(link.label)}
                                                        className={`pagination-number ${link.active ? 'active' : ''}`}
                                                    >
                                                        {link.label}
                                                    </button>
                                                )
                                            ))}
                                        </div>

                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === contacts.last_page}
                                            className="pagination-btn"
                                        >
                                            Next <i className="fas fa-chevron-right"></i>
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}
            </div>

            {/* Contact Detail Modal */}
            {showModal && selectedContact && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Contact Details</h2>
                            <button 
                                onClick={() => setShowModal(false)}
                                className="close-btn"
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="contact-detail-grid">
                                <div className="detail-group">
                                    <label>ID:</label>
                                    <span>#{selectedContact.id}</span>
                                </div>
                                <div className="detail-group">
                                    <label>Name:</label>
                                    <span>{selectedContact.name}</span>
                                </div>
                                <div className="detail-group">
                                    <label>Email:</label>
                                    <a href={`mailto:${selectedContact.email}`}>
                                        {selectedContact.email}
                                    </a>
                                </div>
                                <div className="detail-group">
                                    <label>Phone:</label>
                                    <span>{selectedContact.phone}</span>
                                </div>
                                <div className="detail-group">
                                    <label>Submitted:</label>
                                    <span>
                                        {new Date(selectedContact.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <div className="detail-group full-width">
                                    <label>Message:</label>
                                    <div className="message-content">
                                        {selectedContact.message}
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="modal-footer">
                            <button 
                                onClick={() => setShowModal(false)}
                                className="btn secondary-btn"
                            >
                                Close
                            </button>
                            <a 
                                href={`mailto:${selectedContact.email}?subject=Re: Your contact form submission`}
                                className="btn primary-btn"
                            >
                                <i className="fas fa-reply"></i> Reply
                            </a>
                            <button 
                                onClick={() => deleteContact(selectedContact.id)}
                                className="btn danger-btn"
                            >
                                <i className="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientContactsList;