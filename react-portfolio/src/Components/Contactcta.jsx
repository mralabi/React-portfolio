import React from "react";

function Contactcta() {
    return(
        <section id="contact-and-cta" className="contact-cta-section">
        <div className="contact-cta-grid" id="contact">
            
            {/* <!-- Column 1 (Left on desktop): Let Me Know Here (Form) --> */}
            <div className="contact-card">
                <h2 className="form-title">Let Me Know Here</h2>
                
                <form action="#" method="POST">
                    <div className="form-group">
                        <label for="name">Your Name</label>
                        <input type="text" id="name" name="name" placeholder="John Doe" required/>
                    </div>
                    
                    <div className="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" placeholder="john@example.com" required/>
                    </div>
                    
                    <div className="form-group">
                        <label for="message">Project Details</label>
                        <textarea id="message" name="message" rows="4" placeholder="Tell me about your project, budget, and timeline." required></textarea>
                    </div>
                    
                    <button type="submit" className="submit-button">Send Message</button>
                </form>
            </div>
            
            {/* <!-- Column 2 (Right on desktop): Get In Touch (CTA) --> */}
            <div className="cta-card">
                <h2 className="cta-title">Start a Project?</h2>
                <p className="cta-subtitle">
                    I'm currently available for freelance projects and partnerships. Let's discuss your next big idea.
                </p>
                <a href="#" className="cta-button">
                    Get In Touch
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
            </div>
            
        </div>
    </section>
    )
}

export default Contactcta;