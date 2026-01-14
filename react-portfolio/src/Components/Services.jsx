import React from "react";

function Services() {
    return(
            <section id="services" className="service-section">
        <div className="container">
            
            {/* <!-- Section Header --> */}
            <div className="section-header">
                <h4 className="section-tag">My Service</h4>
                <h2 className="section-title">What I Offer to Clients</h2>
                <p className="section-description">
                    A comprehensive suite of design and development services to bring your product vision to life.
                </p>
            </div>

            {/* <!-- Service Cards Grid --> */}
            <div className="service-grid">

                {/* <!-- Service Card 1: UI/UX Design --> */}
                <div className="service-card">
                    {/* <!-- Icon --> */}
                    <div className="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                    </div>
                    
                    <h3 className="card-title">UI/UX Design</h3>
                    <p className="card-description">
                        Crafting intuitive interfaces and exceptional user experiences that drive engagement and conversions.
                    </p>
                    
                    {/* <!-- Discuss Now Button --> */}
                    <a href="#" className="discuss-link">
                        Discuss Now
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                </div>

                {/* <!-- Service Card 2: Web Development --> */}
                <div className="service-card">
                    {/* <!-- Icon --> */}
                    <div className="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                    </div>
                    
                    <h3 className="card-title">Web Development</h3>
                    <p className="card-description">
                        Building high-performance, scalable, and fully responsive modern web applications.
                    </p>
                    
                    {/* <!-- Discuss Now Button --> */}
                    <a href="#" className="discuss-link">
                        Discuss Now
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                </div>

                {/* <!-- Service Card 3: Product Strategy --> */}
                <div className="service-card">
                    {/* <!-- Icon --> */}
                    <div className="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7-7.2 7.2"/></svg>
                    </div>
                    
                    <h3 className="card-title">Product Strategy</h3>
                    <p className="card-description">
                        Defining clear product roadmaps and aligning design efforts with core business objectives.
                    </p>
                    
                    {/* <!-- Discuss Now Button --> */}
                    <a href="#" className="discuss-link">
                        Discuss Now
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                </div>
                
                 {/* Service Card 4: Design Systems  */}
                <div className="service-card">
                    {/* <!-- Icon --> */}
                    <div className="card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                    </div>
                    
                    <h3 className="card-title">Design Systems</h3>
                    <p className="card-description">
                        Creating scalable, reusable component libraries to ensure consistency and speed up development.
                    </p>
                    
                    {/* <!-- Discuss Now Button --> */}
                    <a href="#" className="discuss-link">
                        Discuss Now
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                </div>

            </div>
        </div>
    </section>
    )
}

export default Services;