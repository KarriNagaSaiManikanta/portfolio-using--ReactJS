import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className='parent'>
      <div className='ParentNav'>
      <h1><span className='k'>K</span>arri</h1>

     
        
        <nav className={open ? "active" : "nav"}>
        <Link className="nav-link" to="/">About</Link>
        <Link className="nav-link" to="/edu">Education</Link>
        <Link className="nav-link" to="/contact">Contact</Link>
      </nav>

      <Link className="resume" to="/resume">Resume</Link>

      <p className='menu' onClick={() => setOpen(!open)}>
        <i className="fa-solid fa-bars"></i>
      </p>
    </div>
    </div>
  )
}

export default Navbar