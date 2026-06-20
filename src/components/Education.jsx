import React from 'react'
import resumePDF from "./assets/karri_Resume.pdf";

const Education = () => {
  return (
    <div className='pedu'>

   <div>
        <a
  href={resumePDF}
  download="Karri_Naga_Sai_Manikanta_Resume.pdf"
  className="resume-btn"
>
  <i className="fa-solid fa-download"></i> Download Resume
</a>
   </div>
        <section id="education">
    <h2>Education</h2>

    <div class="education-item">
        <h3>Bachelor of Technology (B.Tech) in Computer Science and Engineering</h3>
        <p>VKR, VNB & AGK College of Engineering, Gudivada</p>
        <p>2021 – 2025</p>
        <p><strong>CGPA:</strong> 7.94 / 10.0</p>
    </div>
</section>

<section id="skills">
    <h2 className='skill1'>Skills</h2>

    <div class="skill-item">

        <div class="skill-category">
            <h3>Programming Languages</h3>
            <p>Python, Java, JavaScript</p>
        </div>

        <div class="skill-category">
            <h3>Web Technologies</h3>
            <p>HTML5, CSS3, JavaScript</p>
        </div>

        <div class="skill-category">
            <h3>Database</h3>
            <p>MySQL</p>
        </div>

        <div class="skill-category">
            <h3>Tools & Technologies</h3>
            <p>Git, GitHub, VS Code</p>
        </div>

    </div>
</section>
    </div>
  )
}

export default Education