import React from 'react'
import './Team.css'

import team_member1 from '../../assets/user.png'
import team_member2 from '../../assets/user.png'
import team_member3 from '../../assets/user.png'
import team_member4 from '../../assets/user.png'
import team_member5 from '../../assets/faustina.jpeg'
import team_member6 from '../../assets/user.png'

const Team = () => {
    const teamMembers = [
        {
            id: 1,
            name: 'Mr. Ayoade Mayowa',
            position: 'Chief Executive Officer',
            bio: "CEO providing strategic leadership and oversight for technology vision and long-term growth. Extensive experience in technology innovation, digital transformation, and enterprise leadership. Previously held senior executive positions leading large-scale digital initiatives, product development, and enterprise transformation projects across fintech, training, data analytics, and systems architecture.",
            image: team_member1,
            social: {
                linkedin: '#',
                twitter: '#',
                email: 'enquiry@dolamichest.com.ng'
            }
        },
        {
            id: 2,
            name: 'Mr. Agbeja Gbenga',
            position: 'Chief Technology Officer',
            bio: "CTO responsible for defining and executing technology strategy aligned with business objectives. Expertise in enterprise systems, digital innovation, and technology governance. Over 15 years experience in software engineering, systems architecture, cloud computing, cybersecurity, and fintech solutions. Holds Bachelor's in Computer Science, Master's in IT, and multiple certifications including MCTS, ITIL, and OCA.",
            image: team_member2,
            social: {
                linkedin: '#',
                twitter: '#',
                email: '#'
            }
        },
        {
            id: 3,
            name: 'Mr. Sunday Duntoye',
            position: 'Data Analytics, Research, and Evaluation Specialist',
            bio: "Seasoned specialist with nearly two decades of experience across humanitarian, development, and private sectors. Led Mercy Corps' Nigeria Context Analysis Team (NCAT), contributing to policy decisions in food security, governance, and socio-economic dynamics. Expert in transforming complex data into actionable insights using R programming, data management, and statistical analysis.",
            image: team_member3,
            social: {
                linkedin: '#',
                twitter: '#',
                email: '#'
            }
        },
        {
            id: 4,
            name: 'Miss Joy Nworie',
            position: 'Head of Finance and Administration',
            bio: "Head of Finance providing strategic leadership over financial management and administrative functions. Ensures prudent financial stewardship, effective resource utilisation, and efficient operations. Graduate of Accounting Education from Ebonyi State University. Currently completing final level exams of the Institute of Chartered Accountants of Nigeria (ICAN).",
            image: team_member4,
            social: {
                linkedin: '#',
                twitter: '#',
                email: '#'
            }
        },
        {
            id: 5,
            name: 'Miss Nnadi Faustina Blessing',
            position: 'Head of Compliance',
            bio: "Head of Compliance overseeing the institution's compliance framework and ensuring adherence to laws, regulations, and ethical standards. Extensive experience in regulatory compliance, risk management, and corporate governance within regulated environments. Provides advisory and oversight functions while supporting engagement with regulatory authorities.",
            image: team_member5,
            social: {
                linkedin: '#',
                twitter: '#',
                email: '#'
            }
        },
        {
            id: 6,
            name: 'Barrister Urang Blessing',
            position: 'Secretary and Legal Adviser',
            bio: "Company Secretary and Legal Adviser providing legal counsel and governance support to the Board and executive management. Ensures compliance with corporate laws and governance standards. Extensive experience in corporate law, regulatory compliance, contracts, and risk management across corporate organisations and professional services firms.",
            image: team_member6,
            social: {
                linkedin: '#',
                twitter: '#',
                email: '#'
            }
        }
    ];

    return (
        <div className="team-section">
            <div className="team-container">
                <div className="team-header">
                    <h2 className="team-title">Meet Our Team</h2>
                    <p className="team-subtitle">
                        Passionate experts dedicated to your success
                    </p>
                    <div className="team-header-decoration">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>

                <div className="team-grid">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="team-card">
                            <div className="team-card-inner">
                                <div className="team-image-wrapper">
                                    <div className="team-image-container">
                                        <img 
                                            src={member.image} 
                                            alt={member.name}
                                            className="team-image"
                                        />
                                        <div className="team-image-overlay"></div>
                                    </div>
                                    
                                    {/* Social Links */}
                                    <div className="team-social">
                                        {/* <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link linkedin">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z"/>
                                            </svg>
                                        </a>
                                        <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link twitter">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                            </svg>
                                        </a> */}
                                        <a href={`mailto:${member.social.email}`} className="social-link email">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                                            </svg>
                                        </a>
                                    </div>
                                </div>

                                <div className="team-info">
                                    <h3 className="team-name">{member.name}</h3>
                                    <p className="team-position">{member.position}</p>
                                    <p className="team-bio">{member.bio}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Team