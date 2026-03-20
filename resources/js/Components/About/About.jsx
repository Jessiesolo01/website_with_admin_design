import React, { useEffect, useRef } from 'react'
import './About.css'
import about_img from '../../assets/dolamichest-about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add in-view class when element enters viewport
            entry.target.classList.add('in-view');
            
            // For the main container, also add to children
            if (entry.target.classList.contains('about')) {
              const left = entry.target.querySelector('.about-left');
              const right = entry.target.querySelector('.about-right');
              const playIcon = entry.target.querySelector('.play-icon');
              const texts = entry.target.querySelectorAll('.animate-text');
              
              if (left) left.classList.add('in-view');
              if (right) right.classList.add('in-view');
              if (playIcon) playIcon.classList.add('in-view');
              texts.forEach(text => text.classList.add('in-view'));
            }
          } else {
            // Remove in-view class when element leaves viewport
            entry.target.classList.remove('in-view');
            
            // For the main container, also remove from children
            if (entry.target.classList.contains('about')) {
              const left = entry.target.querySelector('.about-left');
              const right = entry.target.querySelector('.about-right');
              const playIcon = entry.target.querySelector('.play-icon');
              const texts = entry.target.querySelectorAll('.animate-text');
              
              if (left) left.classList.remove('in-view');
              if (right) right.classList.remove('in-view');
              if (playIcon) playIcon.classList.remove('in-view');
              texts.forEach(text => text.classList.remove('in-view'));
            }
          }
        });
      },
      { 
        threshold: 0.2, // When 20% of element is visible
        rootMargin: '0px 0px -10px 0px' // Trigger 10px before element enters
      }
    );

    // Only observe the main container
    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) {
        observer.unobserve(aboutRef.current);
      }
    };
  }, []);

  return (
    <div className='about' ref={aboutRef}>
      <div className="about-left">
        <img src={about_img} alt="Dolamichest Nigeria Limited" className='about-img'/>
        {/* <img 
          src={play_icon} 
          alt="Play video" 
          className='play-icon'
          onClick={()=>{setPlayState(true)}}
        /> */}
      </div>
      <div className="about-right">
        <h3 className="animate-text">ABOUT US</h3>
        <h2 className="animate-text">Who are we?</h2>
        <p className="animate-text">Dolamichest Nigeria Limited is a technology company formed and registered under the Companies and Allied Decree 2004.</p>
        <p className="animate-text">Registered in 2015, Dolamichest Nigeria Limited is a consortium of national and international professionals in various disciplines, including ICT, Academics, Finance, Health, Research, and others. We work with a diverse range of clients in various sectors, including finance, consulting services, equipment sales and maintenance, and tailored training services, to provide customised solutions that meet specific needs. We aim to always help our clients succeed in fragile and challenging situations and environments while building trust and assuring quality delivery in a timely manner.</p>
        <p className="animate-text">The Company's products include cross-device productivity applications, server applications, cybersecurity solutions, business solution applications, desktop and server management tools, software development tools, and training for system integrators, developers, and cybersecurity professionals. We also offer a range of devices, including personal computers (PCs), tablets, and other intelligent devices, along with related accessories. We offer an array of services, including cloud-based solutions that provide customers with software, services, platforms, and content, and we provide solution support and consulting services.</p>
        
        <h3 className="animate-text">Our Vision</h3>
        <p className="animate-text">To render top-notch consulting, tailored-made enterprise solutions, training, sales, and maintenance services in Nigeria and West Africa.</p>
        
        <h3 className="animate-text">Our Mission</h3>
        <p className="animate-text">Our mission is to deliver innovative, evidence-based solutions, high-quality supplies, and tailored training services – all aimed at ensuring client satisfaction, the sustainability of the solutions provided, and referrals resulting from top-notch services. <br /><br />
        • To empower our clients to achieve more through innovative software and services to create opportunity, growth, and impact in every project delivered. <br />
        • Provide best-of-breed software products to enable organisations to run their businesses and operations better <br />
        • Deliver effective IT solutions and quality services to enhance the competitive advantages of our clients <br />
        • Maintain a sustainable social environment and be a socially responsible corporate citizen</p>
        <h3 className="animate-text">Research</h3>
        <p className="animate-text">We continue to invest in our existing products and services, including search and advertising, and develop new products and services through research and product development. We often release early-stage products and then use data and user feedback to decide whether and how to invest further in them.</p>
      </div>
    </div>
  )
}

export default About