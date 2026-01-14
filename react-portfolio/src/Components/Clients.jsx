import React from "react";

function Clients() {
    return(
        <section id="clients" className="client-section">
        <div className="section-container client-content-wrapper">
            
            {/* <!-- Left Side: Title (takes up 40% on desktop) --> */}
            <div className="client-header-wrapper">
                 <h2 className="client-main-title">I Worked with 289+ Companies all over the World.</h2>
            </div>
            
            {/* <!-- Right Side: Logos (takes up 60% on desktop) --> */}
            <div className="logo-grid-wrapper">
                
                <div className="logo-grid">
                    
                    {/* <!-- Logo 1: Company A --> */}
                    <div className="logo-item">
                       <a href="https://cosgroveafrica.com/" target="_blank"> <img src="/assets/cosgrove.jpg"  alt="Logo A" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/></a>
                    </div>
                    
                    {/* <!-- Logo 2: Company B --> */}
                    <div className="logo-item">
                        <a href="https://mshelhomes.com/" target="_blank"><img src="/assets/Mshell.jpg" alt="Logo B" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/></a>
                    </div>
                    
                    {/* <!-- Logo 3: Company C --> */}
                    <div className="logo-item">
                        <a href="https://www.instagram.com/crownluxuryproperties/?hl=en" target="_blank"><img src="/assets/Crown.jpg" alt="Logo C" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/></a>
                    </div>
                    
                    {/* <!-- Logo 4: Company D --> */}
                    <div className="logo-item">
                        <a href="https://www.darajaproperty.com/" target="_blank"><img src="/assets/Daraja.jpg" alt="Logo D" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/></a>
                    </div>
                    
                    {/* <!-- Logo 5: Company E -->
                    <div className="logo-item">
                        <img src="https://placehold.co/150x40/1F2937/FFFFFF?text=Logo+E" alt="Logo E" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/>
                    </div> */}
                    
                    {/* <!-- Logo 6: Company F -->
                    <div className="logo-item">
                        <img src="https://placehold.co/150x40/1F2937/FFFFFF?text=Logo+F" alt="Logo F" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/>
                    </div>
                    
                    <!-- Logo 7: Company G -->
                    <div className="logo-item">
                        <img src="https://placehold.co/150x40/1F2937/FFFFFF?text=Logo+G" alt="Logo G" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/>
                    </div>
                    
                    <!-- Logo 8: Company H -->
                    <div className="logo-item">
                        <img src="https://placehold.co/150x40/1F2937/FFFFFF?text=Logo+H" alt="Logo H" onerror="this.onerror=null; this.src='https://placehold.co/150x40/1F2937/FFFFFF?text=Placeholder';" loading="lazy"/>
                    </div> */}
                    
                </div>
                
            </div>
            
        </div>
    </section>
    )
}

export default Clients;