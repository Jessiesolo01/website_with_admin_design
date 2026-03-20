export const getEventImageUrl = (event, defaultImage) => {
  if (!event || !event.featured_image) {
    return defaultImage;
  }
  
  const isLocal = window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1';
  
  // Extract just the filename
  const filename = event.featured_image.split('/').pop();
  
  if (isLocal) {
    return `/storage/events/${filename}`;
  } else {
    return `https://www.dolamichest.com/event_creation_images/${filename}`;
  }
};

// For use in components that don't have the full event object
export const getImageUrlFromFilename = (filename, defaultImage) => {
  if (!filename) {
    return defaultImage;
  }
  
  const isLocal = window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1';
  
  const cleanFilename = filename.split('/').pop();
  
  if (isLocal) {
    return `/storage/events/${cleanFilename}`;
  } else {
    return `https://www.dolamichest.com/event_creation_images/${cleanFilename}`;
  }
};