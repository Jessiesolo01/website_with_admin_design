import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import Services from './Components/Services/Services.jsx'
import CookieConsent from './Components/CookieConsent/CookieConsent.jsx'
import Title from './Components/Title/Title.jsx'
import About from './Components/About/About.jsx'
import Events from './Components/Events/Events.jsx' // Updated component (slider version)
import Testimonials from './Components/Testimonials/Testimonials.jsx'
import Team from './Components/Team/Team.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Footer from './Components/Footer/Footer.jsx'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer.jsx'
import EventNotifications from './Components/EventNotifications/EventNotifications.jsx'
import Posts from './Components/Posts/Posts.jsx'
import AllPosts from './Components/Posts/AllPosts.jsx'
import AllEvents from './Components/Events/AllEvents.jsx'
import EventDetails from './Components/Events/EventDetails.jsx'
import UpcomingEvents from './Components/Events/UpcomingEvents.jsx'
import HashHandler from './Components/HashHandler/HashHandler';
import Gallery from './Components/Gallery/Gallery.jsx';


const HomePage = ({ setPlayState }) => {
  return (
    <>
      <Hero/>
      <div className="container">
        <About setPlayState={setPlayState}/>
        <Title subTitle='Our Services' title='What We Offer'/>
        <Services/>
        <Title subTitle='Events' title='Discover Our Upcoming and Recent Activities'/>
        <Events/>
        <Title subTitle='Our Clients' title='Trusted By Leading Companies'/>
        <Testimonials/>
        {/* <Title subTitle='Our Team' title='Meet Our Expert Team'/> */}
        <Team/>
        <Title subTitle='Research Papers & Publications' title='Explore our latest research findings and academic publications'/>
        <Posts/>
        <Title subTitle='Contact Us' title='Get in Touch'/>
        <Contact/>
        <CookieConsent />
        <Footer/>
      </div>
    </>
  )
}

// Main App Component
const App = () => {
  const [playState, setPlayState] = useState(false);
  const [hasEvents, setHasEvents] = useState(false);

  // Check for upcoming events
  useEffect(() => {
    const checkEvents = async () => {
      try {
        const response = await fetch('/api/events/upcoming');
        if (response.ok) {
          const events = await response.json();
          setHasEvents(events && events.length > 0);
        } else {
          setHasEvents(false);
        }
      } catch (error) {
        console.error('Error checking events:', error);
        setHasEvents(false);
      }
    };
    
    checkEvents();
  }, []);

  // Handle body class for homepage
  useEffect(() => {
    const handleRouteChange = () => {
      if (window.location.pathname === '/') {
        document.body.classList.add('homepage');
      } else {
        document.body.classList.remove('homepage');
      }
    };

    // Initial check
    handleRouteChange();
    
    // Listen for route changes
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  return (
    <Router>
        <HashHandler />
      {/* Always show navbar at the top level */}
      {hasEvents && <EventNotifications />}
      <Navbar hasEventNotification={hasEvents} />
      
      <Routes>
        <Route path="/" element={
          <HomePage setPlayState={setPlayState} />
        } />
        <Route path="/events/list" element={<AllEvents />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/upcoming-events" element={<UpcomingEvents />} />
        <Route path="/posts/list" element={<AllPosts />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
      
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </Router>
  )
}

export default App