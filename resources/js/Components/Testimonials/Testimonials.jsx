import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'

const Testimonials = () => {
    const slider = useRef();
    let tx = 0;

    const slideForward = () => {
        if (tx > -50) {
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    
    const slideBackward = () => {
        if (tx < 0) {
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    // Array of logo objects - using direct URLs in src
    const logos = [
        { id: 1, src: 'https://www.dolamichest.com/assets/ifad-2.jpeg', alt: 'IFAD', className: 'logo-color-1' },
        { id: 2, src: 'https://www.dolamichest.com/assets/richway.jpeg', alt: 'Richway', className: 'logo-color-2' },
        { id: 3, src: 'https://www.dolamichest.com/assets/babcock.jpeg', alt: 'Babcock', className: 'logo-color-3' },
        { id: 4, src: 'https://www.dolamichest.com/assets/cedar.png', alt: 'Cedar', className: 'logo-color-4' },
        { id: 5, src: 'https://www.dolamichest.com/assets/indie-finance-logo1.png', alt: 'Indie Finance', className: 'logo-color-5' },
        { id: 6, src: 'https://www.dolamichest.com/assets/nomase.png', alt: 'Nomase', className: 'logo-color-6' },
        { id: 7, src: 'https://www.dolamichest.com/assets/stepbystep-logo.png', alt: 'Step by Step', className: 'logo-color-7' },
    ];

    return (
        <div className='logo-testimonials'>
            {/* <h2 className='logo-section-header'>Trusted By Leading Companies</h2> */}
            <img 
                src={next_icon} 
                alt="Next" 
                className='next-btn' 
                onClick={slideForward}
            />
            <img 
                src={back_icon} 
                alt="Back" 
                className='back-btn' 
                onClick={slideBackward}
                style={{ 
                background: `#c90f0f`, position: `absolute`,top: `50%`, right: `0`, transform: `translateY(-50%)`, padding: `15px`, width: `50px`, height: `50px`, border_radius: `50%`, cursor: `pointer`, border: `none`,
                display: `flex`, align_items: `center`, justify_content: `center`, z_index: `10`, transition: `all 0.3s ease`
                }}
            />
            
            <div className="logo-slider">
                <ul ref={slider}>
                    {/* First set of logos - first 4 logos */}
                    <li>
                        <div className="logo-grid">
                            {logos.slice(0, 4).map(logo => (
                                <div key={logo.id} className="logo-item">
                                    <img 
                                        src={logo.src} 
                                        alt={logo.alt} 
                                        className={logo.className}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://via.placeholder.com/120x60?text=Logo';
                                            console.log(`Failed to load: ${logo.src}`);
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </li>
                    
                    {/* Second set of logos - remaining logos */}
                    <li>
                        <div className="logo-grid">
                            {logos.slice(4, 7).map(logo => (
                                <div key={logo.id} className="logo-item">
                                    <img 
                                        src={logo.src} 
                                        alt={logo.alt} 
                                        className={logo.className}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://via.placeholder.com/120x60?text=Logo';
                                            console.log(`Failed to load: ${logo.src}`);
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials