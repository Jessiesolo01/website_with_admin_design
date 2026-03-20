// import React from 'react'
// import './Services.css'
// import program_1 from '../../assets/program-1.png'
// import program_2 from '../../assets/program-2.png'
// import program_3 from '../../assets/program-3.png'
// import program_icon_1 from '../../assets/program-icon-1.png'
// import program_icon_2 from '../../assets/program-icon-2.png'
// import program_icon_3 from '../../assets/program-icon-3.png'

// const Services = () => {
//   return (
//     <div className='services'>
//       <div className="service">
//         <img src={program_1} alt="" />
//         <div className="caption">
//             <p className='caption-title'>Assessment, Audit & Assurance</p><br />
//             <p>Vulnerability Assessment, Penetration Testing, Ransomware preparedness, Phishing and Social Engineering TEst, Security Architecture & Configuration Review, Security Code Review, Identity and Access Management</p>
//         </div>
//       </div>
//       <div className="service">
//         <img src={program_2} alt="" />
//         <div className="caption">
//             <p className='caption-title'>Cyber Security Risk Advisory</p>
//         </div>
//       </div>
//       <div className="service">
//         <img src={program_3} alt="" />
//         <div className="caption">
//             <p className='caption-title'>Digital Forensic</p>
//         </div>
//       </div>
//       <div className="service">
//         <img src={program_1} alt="" />
//         <div className="caption">
//             <p className='caption-title'>Consulting</p>
//         </div>
//       </div>
//       <div className="service">
//         <img src={program_1} alt="" />
//         <div className="caption">
//             <p className='caption-title'>Compliance and Training</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Services



// import React from 'react'
// import './Services.css'
// import program_1 from '../../assets/program-1.png'
// import program_2 from '../../assets/program-2.png'
// import program_3 from '../../assets/program-3.png'

// const Services = () => {
//   const servicesData = [
//     {
//       id: 1,
//       image: program_1,
//       title: "Assessment, Audit & Assurance",
//       description: "Vulnerability Assessment, Penetration Testing, Ransomware preparedness, Phishing and Social Engineering Test, Security Architecture & Configuration Review, Security Code Review, Identity and Access Management"
//     },
//     {
//       id: 2,
//       image: program_2,
//       title: "Cyber Security Risk Advisory",
//       description: "Comprehensive risk assessment and strategic advisory services to protect your organization from cyber threats and ensure business continuity."
//     },
//     {
//       id: 3,
//       image: program_3,
//       title: "Digital Forensic",
//       description: "Digital evidence collection, incident response analysis, data recovery, and comprehensive forensic investigations for legal and security purposes."
//     },
//     {
//       id: 4,
//       image: program_1,
//       title: "Consulting",
//       description: "Expert cybersecurity consulting services tailored to your organization's specific needs and security requirements."
//     },
//     {
//       id: 5,
//       image: program_1,
//       title: "Compliance and Training",
//       description: "Regulatory compliance assistance, security awareness training, and workforce development programs to strengthen your security posture."
//     }
//   ];

//   return (
//     <section className='services-section'>
//       <div className="services-container">
//         {/* <div className="services-header">
//           <h2 className="section-title">Our Cybersecurity Services</h2>
//           <p className="section-subtitle">Comprehensive protection for your digital assets</p>
//         </div> */}
        
//         <div className="services-grid">
//           {servicesData.map((service, index) => (
//             <div 
//               className="service-card" 
//               key={service.id}
//               data-aos="fade-up"
//               data-aos-delay={index * 100}
//             >
//               <div className="card-image">
//                 <img src={service.image} alt={service.title} />
//                 <div className="card-overlay"></div>
//               </div>
              
//               <div className="card-content">
//                 <h3 className="card-title">{service.title}</h3>
//                 <p className="card-description">{service.description}</p>
                
//                 {/* <div className="card-hover-content">
//                   <div className="service-features">
//                     <span className="feature-tag">Expert Team</span>
//                     <span className="feature-tag">24/7 Support</span>
//                     <span className="feature-tag">Custom Solutions</span>
//                   </div>
//                   <button className="service-cta">
//                     Explore More
//                     <svg className="cta-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
//                       <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor"/>
//                     </svg>
//                   </button>
//                 </div> */}
//               </div>
              
//               <div className="card-border"></div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Services



import React from 'react'
import './Services.css'
import service_1 from '../../assets/assessment2.jpg'
import service_2 from '../../assets/cyber-security2.jpg'
import service_3 from '../../assets/forensic2.jpg'
import service_4 from '../../assets/consulting2.jpg'
import service_5 from '../../assets/training2.jpg'

const Services = () => {
  const servicesData = [
    {
      // id: 4,
      image: service_4,
      title: "Consulting Services",
      description: "We support informed decision-making through consulting services in Information Technology, Data Gathering, and effective monitoring and evaluation methods. With extensive experience in mission-critical projects, our project management teams provide systematic action plans and best-fit technicians to realise what you want, from upgrading a system to launching a brand-new platform, from design and development to implementation and support."
    },
    {
      // id: 2,
      image: service_2,
      title: "Managed Services",
      description:"For those seeking flexibility or resource allocation through business process outsourcing (BPO), our professional managed services can offload your IT operations, providing ongoing responsibility for 24/7 monitoring, management, and problem resolution for various IT systems"
    },
    {
      // id: 3,
      image: service_3,
      title: "Application Services",
      description: "Engage our veteran technicians to customise and implement applications with a thorough design for seamless integration into your system infrastructure, tailored to the unique needs of your business operations"
    },

        {
      // id: 1,
      image: service_1,
      title: "Sales & Maintenance Services",
      description: "Specialised services in the sales and maintenance of IT and ICT Equipment, Electrical and Electronic Equipment, and Telecommunication Equipment. Import and Export Services."
    },
    {
      // id: 5,
      image: service_5,
      title: "Training Services",
      description: "Tailored-made training services in ICT, Cybersecurity, Research Methods & Methodology, Data Mining & Management, Monitoring & Evaluation"
    }
  ];

  return (
    <section className='services-section'>
      <div className="services-container">
        {/* <div className="services-header">
          <h2 className="section-title">Our Cybersecurity Services</h2>
          <p className="section-subtitle">Comprehensive protection for your digital assets</p>
        </div> */}
        
        <div className="services-list">
          {servicesData.map((service, index) => (
            <div 
              className={`service-row ${index % 2 === 0 ? 'image-left' : 'image-right'}`}
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="service-image-container">
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                  <div className="image-overlay"></div>
                </div>
              </div>
              
              <div className="service-content">
                <div className="service-number">0{index + 1}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
{/*                 
                <div className="service-features">
                  <span className="feature-tag">Expert Team</span>
                  <span className="feature-tag">24/7 Support</span>
                  <span className="feature-tag">Custom Solutions</span>
                </div>
                
                <button className="service-cta">
                  Learn More
                  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor"/>
                  </svg>
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services