import React from 'react'
import Navbar from './components/Navbar'
import './components/style.css'
import Home from './components/Home'
import { Route, Router, Routes } from 'react-router-dom'
import Education from './components/Education'
import Contact from './components/Contact'
import Resume from './components/Resume'
const App = () => {
  return (
    <div>
      <Navbar />
      
    <Routes>
       
     <Route path='/' element={<Home />} />
    <Route path='edu' element={<Education />} /> 
    <Route path='contact' element={<Contact />} />
    <Route path='resume' element={<Resume />} />
    </Routes>
    </div>
  )
}

export default App