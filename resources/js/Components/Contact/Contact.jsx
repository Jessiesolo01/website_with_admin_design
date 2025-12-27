// import React from 'react'
// import './Contact.css'
// import msg_icon from '../../assets/msg-icon.png'
// import mail_icon from '../../assets/email-icon8.png'
// import phone_icon from '../../assets/phone-icon8.png'
// import location_icon from '../../assets/location-icon8.png'
// import white_arrow from '../../assets/white-arrow.png'

// const Contact = () => {

//     const [result, setResult] = React.useState("");

//     const onSubmit = async (event) => {
//       event.preventDefault();
//       setResult("Sending....");
//       const formData = new FormData(event.target);

      
//       formData.append("access_key", "869c0be6-3fa2-4fe1-9988-4fbb4d4de96e");
  
//       const res = await fetch("https://api.web3forms.com/submit", {
//         method: "POST",
//         body: formData
//       }).then((res) => res.json());
  
//       if (res.success) {
//         console.log("Success", res);
//         setResult(res.message);
//         event.target.reset();
//       } else {
//         console.log("Error", res);
//         setResult(res.message);
//       }
//     };


//   return (
//     <div className='contact'>
//       <div className="contact-col">
//         <h3>Send us a message <img src={msg_icon} alt="" /></h3>
//         <p>Feel free to reach out through contact form or find our contact information below.</p>
//         <ul>
//             <li><img src={mail_icon} alt=""/>enquiry@dolamichest.com</li>
//             <li><img src={phone_icon} alt="" />+2348131840991, +2349075515381</li>
//             <li><img src={location_icon} alt="" />Suite 1, LSDPC Commercial Complex, Bode Thomas Extension by Western Avenue, <br/> Iponri, Lagos</li>
//         </ul>
//       </div>
//       <div className="contact-col">
//         <form onSubmit={onSubmit}>
//             <label>Your name*</label>
//             <input type="text" name='name' placeholder='Enter your name' required/>
//             <label>Email*</label>
//             <input type="email" name='email' placeholder='Enter your email' required/>
//             <label>Phone Number*</label>
//             <input type="tel" name='phone' placeholder='Enter your phone number' required/>
//             <label>Write your message here*</label>
//             <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
//             <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
//         </form>
//         <span>{result}</span>
//       </div>
//     </div>
//   )
// }

// export default Contact


// // import React from 'react'
// // import './Contact.css'
// // import msg_icon from '../../assets/msg-icon.png'
// // import mail_icon from '../../assets/email-icon8.png'
// // import phone_icon from '../../assets/phone-icon8.png'
// // import location_icon from '../../assets/location-icon8.png'
// // import white_arrow from '../../assets/white-arrow.png'

// // const Contact = () => {

// //     const [result, setResult] = React.useState("");

// //     const onSubmit = async (event) => {
// //       event.preventDefault();
// //       setResult("Sending....");
      
// //       const formData = new FormData(event.target);
      
// //       try {
// //         const res = await fetch("/contact", {
// //           method: "POST",
// //           headers: {
// //             'Content-Type': 'application/json',
// //             'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
// //           },
// //           body: JSON.stringify({
// //             name: formData.get('name'),
// //             email: formData.get('email'),
// //             message: formData.get('message')
// //           })
// //         });

// //         const data = await res.json();

// //         if (data.success) {
// //           setResult(data.message);
// //           event.target.reset();
// //         } else {
// //           setResult(data.message || "Failed to send message.");
// //         }
// //       } catch (error) {
// //         console.log("Error", error);
// //         setResult("Failed to send message. Please try again.");
// //       }
// //     };

// //   return (
// //     <div className='contact'>
// //       <div className="contact-col">
// //         <h3>Send us a message <img src={msg_icon} alt="" /></h3>
// //         <p>Feel free to reach out through contact form or find our contact information below.</p>
// //         <ul>
// //             <li><img src={mail_icon} alt=""/>enquiry@dolamichest.com</li>
// //             <li><img src={phone_icon} alt="" />+2348131840991 or +2349075515381</li>
// //             <li><img src={location_icon} alt="" />Suite 1, LSDPC Commercial Complex, Bode Thomas Extension by Western Avenue, <br/> Iponri, Lagos</li>
// //         </ul>
// //       </div>
// //       <div className="contact-col">
// //         <form onSubmit={onSubmit}>
// //             <label>Your name</label>
// //             <input type="text" name='name' placeholder='Enter your name' required/>
// //             <label>Email</label>
// //             <input type="email" name='email' placeholder='Enter your email' required/>
// //             <label>Write your message here</label>
// //             <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
// //             <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
// //         </form>
// //         <span>{result}</span>
// //       </div>
// //     </div>
// //   )
// // }

// // export default Contact





// import React, { useState } from 'react'
// import './Contact.css'
// import msg_icon from '../../assets/msg-icon.png'
// import mail_icon from '../../assets/email-icon8.png'
// import phone_icon from '../../assets/phone-icon8.png'
// import location_icon from '../../assets/location-icon8.png'
// import white_arrow from '../../assets/white-arrow.png'

// const Contact = () => {
//     const [result, setResult] = useState("");
//     const [showModal, setShowModal] = useState(false);
//     const [formData, setFormData] = useState(null);

//     const onSubmit = async (event) => {
//         event.preventDefault();
        
//         // Store form data and show modal instead of submitting immediately
//         const data = new FormData(event.target);
//         const formObject = {
//             name: data.get('name'),
//             email: data.get('email'),
//             phone: data.get('phone'),
//             message: data.get('message')
//         };
        
//         setFormData(formObject);
//         setShowModal(true);
//     };

//     const handleConfirmSubmit = async () => {
//         setShowModal(false);
//         setResult("Sending....");
        
//         const submitFormData = new FormData();
//         submitFormData.append("name", formData.name);
//         submitFormData.append("email", formData.email);
//         submitFormData.append("phone", formData.phone);
//         submitFormData.append("message", formData.message);
//         submitFormData.append("access_key", "869c0be6-3fa2-4fe1-9988-4fbb4d4de96e");

//         try {
//             const res = await fetch("https://api.web3forms.com/submit", {
//                 method: "POST",
//                 body: submitFormData
//             }).then((res) => res.json());

//             if (res.success) {
//                 console.log("Success", res);
//                 setResult(res.message);
//                 // Reset form
//                 document.querySelector('form').reset();
//             } else {
//                 console.log("Error", res);
//                 setResult(res.message);
//             }
//         } catch (error) {
//             console.log("Error", error);
//             setResult("Failed to send message. Please try again.");
//         }
//     };

//     const handleCancelSubmit = () => {
//         setShowModal(false);
//         setFormData(null);
//     };

//     return (
//         <div className='contact'>
//             <div className="contact-col">
//                 <h3>Send us a message <img src={msg_icon} alt="" /></h3>
//                 <p>Feel free to reach out through contact form or find our contact information below.</p>
//                 <ul>
//                     <li><img src={mail_icon} alt=""/>enquiry@dolamichest.com</li>
//                     <li><img src={phone_icon} alt="" />+2348131840991, +2349075515381</li>
//                     <li><img src={location_icon} alt="" />Suite 1, LSDPC Commercial Complex, Bode Thomas Extension by Western Avenue, <br/> Iponri, Lagos</li>
//                 </ul>
//             </div>
//             <div className="contact-col">
//                 <form onSubmit={onSubmit}>
//                     <label>Your name*</label>
//                     <input type="text" name='name' placeholder='Enter your name' required/>
//                     <label>Email*</label>
//                     <input type="email" name='email' placeholder='Enter your email' required/>
//                     <label>Phone Number*</label>
//                     <input type="tel" name='phone' placeholder='Enter your phone number' required/>
//                     <label>Write your message here*</label>
//                     <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
//                     <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
//                 </form>
//                 <span>{result}</span>
//             </div>

//             {/* Confirmation Modal */}
//             {showModal && (
//                 <div className="modal-overlay">
//                     <div className="modal-content">
//                         <h3>Confirm Submission</h3>
//                         <p>Are you sure you want to submit this message?</p>
//                         <div className="form-preview">
//                             <p><strong>Name:</strong> {formData?.name}</p>
//                             <p><strong>Email:</strong> {formData?.email}</p>
//                             <p><strong>Phone:</strong> {formData?.phone}</p>
//                             <p><strong>Message:</strong> {formData?.message}</p>
//                         </div>
//                         <div className="modal-buttons">
//                             <button 
//                                 className="btn cancel-btn" 
//                                 onClick={handleCancelSubmit}
//                             >
//                                 Cancel
//                             </button>
//                             <button 
//                                 className="btn confirm-btn" 
//                                 onClick={handleConfirmSubmit}
//                             >
//                                 Yes, Submit
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     )
// }

// export default Contact




// import React, { useState } from 'react'
// import './Contact.css'
// import msg_icon from '../../assets/msg-icon.png'
// import mail_icon from '../../assets/email-icon8.png'
// import phone_icon from '../../assets/phone-icon8.png'
// import location_icon from '../../assets/location-icon8.png'
// import white_arrow from '../../assets/white-arrow.png'

// const Contact = () => {
//     const [result, setResult] = useState("");
//     const [showModal, setShowModal] = useState(false);
//     const [formData, setFormData] = useState(null);

//     const onSubmit = async (event) => {
//         event.preventDefault();
        
//         // Store form data and show modal instead of submitting immediately
//         const data = new FormData(event.target);
//         const formObject = {
//             name: data.get('name'),
//             email: data.get('email'),
//             phone: data.get('phone'),
//             message: data.get('message')
//         };
        
//         setFormData(formObject);
//         setShowModal(true);
//     };

//     const handleConfirmSubmit = async () => {
//         setShowModal(false);
//         setResult("Sending....");

//         try {
//             // Send to Web3Forms for email
//             const web3FormData = new FormData();
//             web3FormData.append("name", formData.name);
//             web3FormData.append("email", formData.email);
//             web3FormData.append("phone", formData.phone);
//             web3FormData.append("message", formData.message);
//             web3FormData.append("access_key", "869c0be6-3fa2-4fe1-9988-4fbb4d4de96e");

//             // Send to Laravel backend for database storage
//             const laravelResponse = await fetch("/api/contact", {
//                 method: "POST",
//                 headers: {
//                     'Content-Type': 'application/json',
//                     // 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
//                     'Accept': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const laravelData = await laravelResponse.json();

//             if (!laravelResponse.ok) {
//                 throw new Error(laravelData.message || 'Failed to save to database');
//             }

//             // Also send to Web3Forms for email
//             const web3Response = await fetch("https://api.web3forms.com/submit", {
//                 method: "POST",
//                 body: web3FormData
//             });

//             const web3Data = await web3Response.json();

//             if (web3Data.success) {
//                 setResult("Message sent successfully!");
//                 document.querySelector('form').reset();
//             } else {
//                 // Even if email fails, if database save was successful, show partial success
//                 if (laravelResponse.ok) {
//                     setResult("Message saved! But there was an issue sending the email notification.");
//                 } else {
//                     setResult(web3Data.message || "Failed to send message.");
//                 }
//             }

//         } catch (error) {
//             console.log("Error", error);
//             setResult("Failed to send message. Please try again.");
//         }
//     };

//     const handleCancelSubmit = () => {
//         setShowModal(false);
//         setFormData(null);
//     };

//     return (
//         <div className='contact'>
//             <div className="contact-col">
//                 <h3>Send us a message <img src={msg_icon} alt="" /></h3>
//                 <p>Feel free to reach out through contact form or find our contact information below.</p>
//                 <ul>
//                     <li><img src={mail_icon} alt=""/>enquiry@dolamichest.com</li>
//                     <li><img src={phone_icon} alt="" />+2348131840991, +2349075515381</li>
//                     <li><img src={location_icon} alt="" />Suite 1, LSDPC Commercial Complex, Bode Thomas Extension by Western Avenue, <br/> Iponri, Lagos</li>
//                 </ul>
//             </div>
//             <div className="contact-col">
//                 <form onSubmit={onSubmit}>
//                     <label>Your name*</label>
//                     <input type="text" name='name' placeholder='Enter your name' required/>
//                     <label>Email*</label>
//                     <input type="email" name='email' placeholder='Enter your email' required/>
//                     <label>Phone Number*</label>
//                     <input type="tel" name='phone' placeholder='Enter your phone number' required/>
//                     <label>Write your message here*</label>
//                     <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
//                     <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
//                 </form>
//                 <span>{result}</span>
//             </div>

//             {/* Confirmation Modal */}
//             {showModal && (
//                 <div className="modal-overlay">
//                     <div className="modal-content">
//                         <h3>Confirm Submission</h3>
//                         <p>Are you sure you want to submit this message?</p>
//                         <div className="form-preview">
//                             <p><strong>Name:</strong> {formData?.name}</p>
//                             <p><strong>Email:</strong> {formData?.email}</p>
//                             <p><strong>Phone:</strong> {formData?.phone}</p>
//                             <p><strong>Message:</strong> {formData?.message}</p>
//                         </div>
//                         <div className="modal-buttons">
//                             <button 
//                                 className="btn cancel-btn" 
//                                 onClick={handleCancelSubmit}
//                             >
//                                 Cancel
//                             </button>
//                             <button 
//                                 className="btn confirm-btn" 
//                                 onClick={handleConfirmSubmit}
//                             >
//                                 Yes, Submit
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     )
// }

// export default Contact




import React, { useState } from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/email-icon8.png'
import phone_icon from '../../assets/phone-icon8.png'
import location_icon from '../../assets/location-icon8.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {
    const [result, setResult] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState(null);

    const onSubmit = async (event) => {
        event.preventDefault();
        
        // Store form data and show modal instead of submitting immediately
        const data = new FormData(event.target);
        const formObject = {
            name: data.get('name'),
            email: data.get('email'),
            phone: data.get('phone'),
            message: data.get('message')
        };
        
        setFormData(formObject);
        setShowModal(true);
    };

    const handleConfirmSubmit = async () => {
        setShowModal(false);
        setResult("Sending....");

        try {
            // Send to Laravel backend for database storage FIRST
            console.log('Sending to Laravel backend...');
            const laravelResponse = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                body: JSON.stringify(formData)
            });

            console.log('Laravel response status:', laravelResponse.status);
            
            let laravelData;
            try {
                laravelData = await laravelResponse.json();
                console.log('Laravel response data:', laravelData);
            } catch (jsonError) {
                console.error('Error parsing Laravel JSON response:', jsonError);
                throw new Error('Invalid response from server');
            }

            if (!laravelResponse.ok) {
                throw new Error(laravelData.message || `Server error: ${laravelResponse.status}`);
            }

            // Then send to Web3Forms for email
            console.log('Sending to Web3Forms...');
            const web3FormData = new FormData();
            web3FormData.append("name", formData.name);
            web3FormData.append("email", formData.email);
            web3FormData.append("phone", formData.phone);
            web3FormData.append("message", formData.message);
            web3FormData.append("access_key", "869c0be6-3fa2-4fe1-9988-4fbb4d4de96e");

            const web3Response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: web3FormData
            });

            const web3Data = await web3Response.json();
            console.log('Web3Forms response:', web3Data);

            if (web3Data.success) {
                setResult("Message sent successfully!");
            } else {
                setResult("Message saved to database! But there was an issue sending the email notification.");
            }

            document.querySelector('form').reset();

        } catch (error) {
            console.error("Full error details:", error);
            setResult(`Failed to send message: ${error.message}`);
        }
    };

    const handleCancelSubmit = () => {
        setShowModal(false);
        setFormData(null);
    };

    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Feel free to reach out through contact form or find our contact information below.</p>
                <ul>
                    <li><img src={mail_icon} alt=""/>enquiry@dolamichest.com</li>
                    <li><img src={phone_icon} alt="" />+2348131840991, +2349075515381</li>
                    <li><img src={location_icon} alt="" />Suite 1, LSDPC Commercial Complex, Bode Thomas Extension by Western Avenue, <br/> Iponri, Lagos</li>
                </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label>Your name*</label>
                    <input type="text" name='name' placeholder='Enter your name' required/>
                    <label>Email*</label>
                    <input type="email" name='email' placeholder='Enter your email' required/>
                    <label>Phone Number*</label>
                    <input type="tel" name='phone' placeholder='Enter your phone number' required/>
                    <label>Write your message here*</label>
                    <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
                    <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
                </form>
                <span>{result}</span>
            </div>

            {/* Confirmation Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Confirm Submission</h3>
                        <p>Are you sure you want to submit this message?</p>
                        <div className="form-preview">
                            <p><strong>Name:</strong> {formData?.name}</p>
                            <p><strong>Email:</strong> {formData?.email}</p>
                            <p><strong>Phone:</strong> {formData?.phone}</p>
                            <p><strong>Message:</strong> {formData?.message}</p>
                        </div>
                        <div className="modal-buttons">
                            <button 
                                className="btn cancel-btn" 
                                onClick={handleCancelSubmit}
                            >
                                Cancel
                            </button>
                            <button 
                                className="btn confirm-btn" 
                                onClick={handleConfirmSubmit}
                            >
                                Yes, Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Contact