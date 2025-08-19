import React from 'react'
import Title from '../component/Title'
import contact from "../assets/contact.jpg"
import NewLetterBox from '../component/NewLetterBox'
import "./styles/Contact.css"  // New CSS file

function Contact() {
  return (
    <div className="contact-page">
      <Title text1={'CONTACT'} text2={'US'} />
      
      <div className="contact-content">
        <div className="contact-image">
          <img src={contact} alt="Contact" className="image" />
        </div>
        
        <div className="contact-details">
          <p className="section-title">Our Store</p>
          <div className="section-text">
            <p>12345 Random Station</p>
            <p>Random City, State, India</p>
          </div>

          <div className="section-text">
            <p>Tel: +91-9876543210</p>
            <p>Email: admin@onecart.com</p>
          </div>

          <p className="section-title">Careers at OneCart</p>
          <p className="section-text">Learn more about our teams and job openings</p>

          <button className="explore-btn">Explore Jobs</button>
        </div>
      </div>

      <NewLetterBox />
    </div>
  )
}

export default Contact
