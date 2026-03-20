import React, { useState, useEffect } from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
import { Link } from 'react-scroll'

// If you have actual images, import them like this:
import slide1 from '../../assets/assessment.jpg'
import slide2 from '../../assets/cyber-security.jpg'
import slide3 from '../../assets/forensic.jpg'
import slide4 from '../../assets/consulting.jpg'
import slide5 from '../../assets/training.jpg'


const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Assessment, Audit & Assurance",
      description: "Vulnerability Assessment, Penetration Testing, Ransomware preparedness, Phishing and Social Engineering TEst, Security Architecture & Configuration Review, Security Code Review, Identity and Access Management",
      backgroundImage: slide1
    },
    {
      title: "Cyber Security Risk Advisory",
      description: "Cybersecurity Risk Management, Cloud Security and migration Risk Management, Business Continuity and Disaster Recovery Planning, Incident Response Planning and Management",
      backgroundImage: slide2
    },
    {
      title: "Digital Forensics",
      description: "Forensic Analysis, Fraud Investigation, Identity Theft Forensic",
      backgroundImage: slide3
    },
    {
      title: "Consulting",
      description: "Software Development & Customization, Enterprise Architecture, IT Strategy and Planning, Project Management, Solution Design, IT Consulting & Service Management",
      backgroundImage: slide4
    },
    {
      title: "Compliance and Training",
      description: "Regulatory Compliance, AML/CFT/CPE Policy Development And Training, Cybersecurity, Personal Data Privacy and Protection",
      backgroundImage: slide5
    }
  ];

  // Auto slide change
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className='hero-slider'>
      {/* Navigation Buttons */}
      <button className="slide-nav prev" onClick={prevSlide}>
        ‹
      </button>
      
      <button className="slide-nav next" onClick={nextSlide}>
        ›
      </button>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ 
            backgroundImage: `url(${slide.backgroundImage})`
          }}
        >
          <div className="hero-text">
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            {/* <Link to="services" smooth={true} offset={-260} duration={500}>
              <button className='btn'>
                Explore more <img className="explore" src={dark_arrow} alt="" />
              </button>
            </Link> */}
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="slide-controls">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero