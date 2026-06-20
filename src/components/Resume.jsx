import React from 'react'
import resumePDF from "./assets/karri_Resume.pdf";
const Resume = () => {
  return (
    <div className='Resume'>
       <div className='resumechild'>
         <p>Resume</p>
          <a
          href={resumePDF}
          download="Karri_Naga_Sai_Manikanta_Resume.pdf"
          className="resume-btn1"
        >
          <i className="fa-solid fa-download"></i> Download Resume
        </a>
       </div>
    </div>
  )
}

export default Resume