import React from "react";

function Blognews() {
    return(
        <section id="blog" className="blog-section">
        <div className="section-container">
            
            {/* <!-- Section Header --> */}
            <div className="blog-header">
                <h4 className="section-tag">Blog & News</h4>
                <h2 className="section-title">Latest Thoughts and Articles</h2>
                <p className="section-description">
                    Stay up-to-date with my insights on design systems, web development trends, and product strategy.
                </p>
            </div>

            {/* <!-- Blog Posts Grid --> */}
            <div className="blog-grid">

                {/* <!-- Blog Post 1: Design Systems --> */}
                <div className="blog-card">
                    <div className="blog-image-container">
                        <img src="https://placehold.co/600x400/FFD700/333?text=Design+System" alt="Article about Design Systems" loading="lazy"/>
                    </div>
                    <div className="blog-content">
                        <div className="blog-meta">
                            <span>Design Systems</span>
                            <span>Jan 11, 2026</span>
                        </div>
                        <h3 className="blog-title">
                            <a href="#">The Atomic Approach to Scaling Your UI/UX Workflow</a>
                        </h3>
                        <a href="#" className="blog-link">
                            Read Article
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>

                {/* <!-- Blog Post 2: Development Trends --> */}
                <div className="blog-card">
                    <div className="blog-image-container">
                        <img src="https://placehold.co/600x400/333/FFD700?text=Web+Dev+Trends" alt="Article about Web Development Trends" loading="lazy"/>
                    </div>
                    <div className="blog-content">
                        <div className="blog-meta">
                            <span>Development</span>
                            <span>Dec 20, 2025</span>
                        </div>
                        <h3 className="blog-title">
                            <a href="#">Why Frontend Frameworks Are Getting Smaller and Faster</a>
                        </h3>
                        <a href="#" className="blog-link">
                            Read Article
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>

                {/* <!-- Blog Post 3: Product Strategy --> */}
                <div className="blog-card">
                    <div className="blog-image-container">
                        <img src="https://placehold.co/600x400/777/FFD700?text=Product+Strategy" alt="Article about Product Strategy" loading="lazy"/>
                    </div>
                    <div className="blog-content">
                        <div className="blog-meta">
                            <span>Strategy</span>
                            <span>Mar 15, 2025</span>
                        </div>
                        <h3 className="blog-title">
                            <a href="#">Bridging the Gap: Design Thinking for Non-Designers</a>
                        </h3>
                        <a href="#" className="blog-link">
                            Read Article
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>

            </div>
        </div>
    </section>
    )
}

export default Blognews;