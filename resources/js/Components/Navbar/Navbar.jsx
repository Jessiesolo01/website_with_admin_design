// import React, { useEffect, useState } from 'react'
// import './Navbar.css'
// import logo from '../../assets/dolamichest-logo.jpeg'
// import menu_icon from '../../assets/menu-icon.png'
// import { Link } from 'react-scroll';


// const Navbar = () => {

//     const [sticky, setSticky] = useState(false);

//     useEffect(()=>{
//         window.addEventListener('scroll', ()=>{
//             window.scrollY > 50 ? setSticky(true) : setSticky(false);
//         })
//     },[]);


//     const [mobileMenu, setMobileMenu] = useState(false);
//     const toggleMenu = ()=>{
//       mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
//     }

//   return (
//     <nav className={`container ${sticky? 'dark-nav' : ''}`}>
//       <img src={logo} alt="" className='logo' />
//       <ul className={mobileMenu?'':'hide-mobile-menu'}>
//         <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
//         <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
//         <li><Link to='service' smooth={true} offset={-260} duration={500}>Our Services</Link></li>
//         <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
//         <li><Link to='events' smooth={true} offset={-260} duration={500}>Events</Link></li>
//         <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Contact us</Link></li>
//       </ul>
//       <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu}/>
//     </nav>
//   )
// }

// export default Navbar

import React, { useEffect, useState } from 'react'
import './Navbar.css'
// import logo from '../../assets/dolamichest-logo2.png'
import logo from '../../assets/dolamichest-logo.jpeg'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll';

const Navbar = () => {
    const [sticky, setSticky] = useState(false);

    useEffect(()=>{
        window.addEventListener('scroll', ()=>{
            window.scrollY > 50 ? setSticky(true) : setSticky(false);
        })
    },[]);

    const [mobileMenu, setMobileMenu] = useState(false);
    const toggleMenu = ()=>{
      mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
    }

  return (
    // REMOVE 'container' class from here - keep only the sticky condition
    <nav className={sticky ? 'dark-nav' : ''}>
      <div className="container nav-container">
        
        <div className='div-comp-name'>
          <Link to='hero-slider' smooth={true} offset={0} duration={500}><img src={logo} alt="" className='logo' /></Link>
          <Link to='hero-slider' smooth={true} offset={0} duration={500}>
            <div className='comp-name'>
              Dolamichest <br/>
              Nigeria Limited
            </div>
          </Link>
        </div>
        <ul className={mobileMenu?'mobile-menu':'hide-mobile-menu'}>
          <img src={menu_icon} alt="" className='menu-icon menu-side' onClick={toggleMenu}/>
          <li><Link to='hero-slider' smooth={true} offset={0} duration={500}>Home</Link></li>
          <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
          <li><Link to='services-section' smooth={true} offset={-260} duration={500}>Our Services</Link></li>
          <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
          <li><Link to='events' smooth={true} offset={-260} duration={500}>Events</Link></li>
          <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Contact us</Link></li>
        </ul>
        <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu}/>
      </div>
    </nav>
  )
}

export default Navbar