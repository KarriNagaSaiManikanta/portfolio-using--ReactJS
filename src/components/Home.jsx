import React from "react";
import karri from "./assets/karri.jpeg";

const Home = () => {
  return (
    <div className="home-parent">
      <div className="home-container">
        <div className="about">
        <h3>Hey There! 👋</h3>

        <h1>I'm Karri Naga Sai Manikanta</h1>

        <p className="p">
          A Computer Science and Engineering graduate passionate about
          programming and web development. Skilled in Python, Java, MySQL,
          HTML, CSS, and JavaScript. I enjoy creating user-friendly
          applications, learning modern technologies, and developing
          innovative solutions to real-world problems.
        </p>
      </div>

      <div className="image-container">
        <img src={karri} alt="Karri Naga Sai Manikanta" />
         <p className="p1">
          A Computer Science and Engineering graduate passionate about
          programming and web development. Skilled in Python, Java, MySQL,
          HTML, CSS, and JavaScript. I enjoy creating user-friendly
          applications, learning modern technologies, and developing
          innovative solutions to real-world problems.
        </p>
      </div>
     
      </div>
    </div>
  );
};

export default Home;


