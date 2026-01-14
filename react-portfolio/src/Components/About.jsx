import React from "react";

function About() {
    return (
<section id="about" className="about-section">
  <div className="container">
    <div className="about-content">
      <div className="about-text">
        <h1>Hello</h1>
        <h3>I'm <span className="highlight">Lekan Alabi</span></h3>
        <p>
          I'm a Full Stack Developer with a strong focus on creating
          engaging, responsive, and visually appealing web interfaces.
          I specialize in HTML, CSS, JavaScript, and modern frameworks like React.
        </p>
        <p>
          My mission is to turn ideas into beautiful, user-friendly experiences that make
          an impact. Let’s build something amazing together.
        </p>
        <a href="#contact" className="btn1">HIRE ME</a>
        <a href="#contact" className="btn2">VIEW WORKS</a>
      </div>
      <div className="about-image">
      <img src="/assets/Profilepic.jpg" alt="Lekan Alabi" />
      </div>
    </div>
  </div>
</section>
    )
}

export default About;