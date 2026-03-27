import React from 'react'
import './hero.css'
import heroImage from "../../assets/download (1).png";
const Hero = () => {
  return (
    <>
      <section className="hero">
      <div className="hero-container">
        
        {/* Text */}
        <div className="hero-text">
          <h1>Build Your Website</h1>
          <p>
            Create modern UI with React. Responsive and reusable components for faster development.
          </p>
          <button className="hero-btn">Get Started</button>
        </div>

        {/* Image */}
        <div className="hero-image">
          <img src={heroImage} alt="" />
        </div>

      </div>
    </section>
    </>
  )
}

export default Hero
