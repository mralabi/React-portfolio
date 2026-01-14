import React from "react";

function Testimonial() {
    return(
        <section id="testimonial" className="testimonial-section">
        <div className="section-container">
            <h4 className="section-tag">Client Feedback</h4>
            
            {/* <!-- Testimonial Grid Container --> */}
            <div className="testimonial-grid">
            
                {/* <!-- Testimonial 1: James Kinsley (Original) --> */}
                <div className="testimonial-item">
                    <blockquote className="testimonial-quote">
                        Lekan delivered far beyond our expectations. The new platform is intuitive, fast, and exactly what our users needed. His product strategy insights were invaluable, turning a good idea into an exceptional product.
                    </blockquote>
                    <div className="testimonial-attribution">
                        <img src="https://placehold.co/56x56/FFD700/333?text=JK" alt="James Kinsley Avatar" className="testimonial-avatar" loading="lazy"/>
                        <div className="testimonial-details">
                            <p className="testimonial-name">James Kinsley</p>
                            <p className="testimonial-title">CEO, Tech Innovate Inc.</p>
                        </div>
                    </div>
                </div>

                {/* <!-- Testimonial 2: Sarah Chen --> */}
                <div className="testimonial-item">
                    <blockquote className="testimonial-quote">
                        The turnaround time was incredible, and the quality of the front-end code was spotless. Albert's work immediately streamlined our internal operations and boosted site performance by 30%.
                    </blockquote>
                    <div className="testimonial-attribution">
                        <img src="https://placehold.co/56x56/FFD700/333?text=SC" alt="Sarah Chen Avatar" className="testimonial-avatar" loading="lazy"/>
                        <div className="testimonial-details">
                            <p className="testimonial-name">Sarah Chen</p>
                            <p className="testimonial-title">Head of Product, NextGen Retail</p>
                        </div>
                    </div>
                </div>

                {/* <!-- Testimonial 3: Michael Davis --> */}
                <div className="testimonial-item">
                    <blockquote className="testimonial-quote">
                        We saw a significant rise in user retention within the first quarter after implementing the new design system. Albert isn't just a designer; he's a strategic partner who understands market impact.
                    </blockquote>
                    <div className="testimonial-attribution">
                        <img src="https://placehold.co/56x56/FFD700/333?text=MD" alt="Michael Davis Avatar" className="testimonial-avatar" loading="lazy"/>
                        <div className="testimonial-details">
                            <p className="testimonial-name">Michael Davis</p>
                            <p className="testimonial-title">VP of Marketing, Global Solutions</p>
                        </div>
                    </div>
                </div>
                
                {/* <!-- Testimonial 4: Emily Rodriguez --> */}
                <div className="testimonial-item">
                    <blockquote className="testimonial-quote">
                        The entire process was seamless and highly collaborative. Albert always communicated clearly and was receptive to feedback, making the development phase incredibly smooth and enjoyable.
                    </blockquote>
                    <div className="testimonial-attribution">
                        <img src="https://placehold.co/56x56/FFD700/333?text=ER" alt="Emily Rodriguez Avatar" className="testimonial-avatar" loading="lazy"/>
                        <div className="testimonial-details">
                            <p className="testimonial-name">Emily Rodriguez</p>
                            <p className="testimonial-title">Founder, Creative Hub</p>
                        </div>
                    </div>
                </div>

            </div>
            {/* <!-- End Testimonial Grid Container --> */}

        </div>
    </section>

    )
}

export default Testimonial;