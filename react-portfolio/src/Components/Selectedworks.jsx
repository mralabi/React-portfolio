import React from "react";

function Selectedworks() {
    return(
        // <!-- Seleced works section -->
    <section id="works">
        <div className="section-container work-section-container">
            
            {/* <!-- Section Header (Left-aligned) --> */}
            <div className="work-header-container">
                <h4 className="section-tag">My Selected Work</h4>
            </div>

            {/* <!-- Project Grid --> */}
            <div className="work-grid">

                {/* <!-- Project Card 1: Eduguard E-learning --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-1.jpg" alt="Eduguard E-learning Website Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Eduguard - E-learning Website</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>

                {/* <!-- Project Card 2: Eduguard E-learning --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-2.jpg" alt="Eduguard E-learning Website Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Eduguard - E-learning Website</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>

                {/* <!-- Project Card 3: Huma Marketing --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-3.jpg" alt="Huma Marketing Agency Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Huma Marketing Agency</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>

                {/* <!-- Project Card 4: Huma Marketing --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-1.jpg" alt="Huma Marketing Agency Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Huma Marketing Agency</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>
                
                {/* <!-- Project Card 5: Huma Marketing --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-3.jpg" alt="Huma Marketing Agency Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Huma Marketing Agency</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>

                {/* <!-- Project Card 6: Huma Marketing --> */}
                <div className="project-card">
                    <div className="project-image-container">
                        <img src="/assets/project-img-2.jpg" alt="Huma Marketing Agency Project" loading="lazy"/>
                    </div>
                    <div className="project-content">
                        <h5 className="project-title">
                            <a href="#">Huma Marketing Agency</a>
                        </h5>
                        <a href="#" className="project-link">View Project &rarr;</a>
                    </div>
                </div>

            </div>
        </div>
    </section>
    )
}

export default Selectedworks;