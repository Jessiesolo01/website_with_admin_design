import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HashHandler = () => {
    const location = useLocation();

    useEffect(() => {
        const hash = location.hash;
        if (hash && hash !== '') {
            // Remove the # character
            const sectionId = hash.substring(1);
            
            // Small delay to ensure page is rendered
            setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                    const offset = 80; // Adjust based on your navbar height
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        }
    }, [location]);

    return null;
};

export default HashHandler;