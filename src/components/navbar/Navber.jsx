import React from 'react'
import './navber.css'
const Navber = () => {
  return (
    <>
      <div className="navbar">
        <div className="nav-logo">Medeo</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>
        <button className="nav-btn">Sign Up</button>
      </div>

      {/* Hero */}
      <div className="hero">
        <div className="hero-text">
          <h1>Build Your Website</h1>
          <p>Create modern UI with React</p>
          <button className="hero-btn">Get Started</button>
        </div>

        <div className="hero-img">
          <img src="https://via.placeholder.com/400" alt="" />
        </div>
      </div>
    </>
  )
}

export default Navber
