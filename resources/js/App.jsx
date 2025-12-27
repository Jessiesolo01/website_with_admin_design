import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import Services from './Components/Services/Services.jsx'
import CookieConsent from './Components/CookieConsent/CookieConsent.jsx'
import Title from './Components/Title/Title.jsx'
import About from './Components/About/About.jsx'
import Events from './Components/Events/Events.jsx'
import Testimonials from './Components/Testimonials/Testimonials.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Footer from './Components/Footer/Footer.jsx'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer.jsx'
import EventNotifications from './Components/EventNotifications/EventNotifications.jsx'


// // Import with error handling
// let CookieConsent;
// try {
//   CookieConsent = require('./Components/CookieConsent/CookieConsent').default;
// } catch (error) {
//   console.warn('CookieConsent component not found:', error);
//   CookieConsent = () => null; // Fallback component
// }

const App = () => {

  const [playState, setPlayState] = useState(false);

  return (
    <div>
     <EventNotifications />

     <Navbar/>

     <Hero/>
     <div className="container">
        <About setPlayState={setPlayState}/>
        <Title subTitle='Our Services' title='What We Offer'/>
        <Services/>
        <Title subTitle='Events'/>
        <Events/>
        <Title subTitle='TESTIMONIALS' title='What Our Clients Say'/>
        <Testimonials/>
        <Title subTitle='Contact Us' title='Get in Touch'/>
        <Contact/>
        <CookieConsent />
        <Footer/>
     </div>
     <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  )
}

export default App