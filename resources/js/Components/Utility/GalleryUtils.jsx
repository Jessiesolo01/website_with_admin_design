const getGalleryImageUrl = (imagePath) => {
    if (!imagePath) return defaultImage;
    
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1';
    
    const filename = imagePath.split('/').pop();
    
    if (isLocal) {
        return `/storage/gallery/${filename}`;
    } else {
        return `https://www.dolamichest.com/gallery/${filename}`;
    }
};