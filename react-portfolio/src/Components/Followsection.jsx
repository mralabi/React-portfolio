import React from "react";

function Followsection() {
    return(
    <section className="follow-section">
        <div className="container">
    <p className="follow-text">Follow me on</p>
    <div className="social-links">
      
      <a href="https://dribbble.com/" target="_blank" className="social-link dribbble"><img src="/assets/dribble.svg" alt="Dribbble"/></a>
      <a href="https://www.behance.net/lekanalabi2" target="_blank" className="social-link behance"><img src="/assets/behance.svg" alt="Behance"/></a>
      <a href="https://www.facebook.com/olalekan.alabi" target="_blank" className="social-link facebook"><img src="/assets/facebook.svg" alt="Facebook"/></a>
      <a href="https://x.com/mrlakeside" target="_blank" className="social-link twitter"><img src="/assets/twitter.svg" alt="Twitter"/></a>
    </div>
  </div>
    </section>
    )
}

export default Followsection