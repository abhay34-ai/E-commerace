import React from 'react'
import Title from '../component/Title'
import about from '../assets/about.jpg'
import NewLetterBox from '../component/NewLetterBox'
import './styles/About.css'

function About() {
  return (
    <div className="about-container">
      <Title text1="ABOUT" text2="US" />
      <div className="about-content">
        <div className="about-image-wrapper">
          <img src={about} alt="About OneCart" className="about-image" />
        </div>
        <div className="about-text">
          <p>
            OneCart born for smart, seamless shopping—created to deliver quality
            products, trending styles, and everyday essentials in one place. With
            reliable service, fast delivery, and great value, OneCart makes your
            online shopping experience simple, satisfying, and stress-free.
          </p>
          <p>
            Modern shoppers—combining style, convenience, and affordability.
            Whether it’s fashion, essentials, or trends, we bring everything you
            need to one trusted platform with fast delivery, easy returns, and a
            customer-first shopping experience you’ll love.
          </p>
          <h3>Our Mission</h3>
          <p>
            Our mission is to redefine online shopping by delivering quality,
            affordability, and convenience. OneCart connects customers with
            trusted products and brands, offering a seamless, customer-focused
            experience that saves time, adds value, and fits every lifestyle and
            need.
          </p>
        </div>
      </div>

      <div className="why-choose-us">
        <Title text1="WHY" text2="CHOOSE US" />
        <div className="choose-cards">
          <div className="choose-card">
            <b>Quality Assurance</b>
            <p>
              We guarantee quality through strict checks, reliable sourcing, and a
              commitment to customer satisfaction always.
            </p>
          </div>
          <div className="choose-card">
            <b>Convenience</b>
            <p>
              Shop easily with fast delivery, simple navigation, secure checkout,
              and everything you need in one place.
            </p>
          </div>
          <div className="choose-card">
            <b>Exceptional Customer Service</b>
            <p>
              Our dedicated support team ensures quick responses, helpful
              solutions, and a smooth shopping experience every time.
            </p>
          </div>
        </div>
      </div>

      <NewLetterBox />
    </div>
  )
}

export default About
