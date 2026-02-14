import React from 'react';

const Impact = () => {
    return (
        <section className="impact-section">
            <div className="impact-container">
                <div className="section-header">
                    <h2>Real Impact, Real Stories</h2>
                    <p>See how Oxxy is transforming healthcare for thousands of Indian families</p>
                </div>
                
                <div className="impact-content">
                    <div className="video-wrapper">
                        <video 
                            className="impact-video"
                            controls
                            poster="/favicon.png"
                            preload="metadata"
                        >
                            <source src="/oxxy_video.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                    
                    <div className="impact-stats">
                        <div className="stat-card">
                            <div className="stat-number">10,000+</div>
                            <div className="stat-label">Families Protected</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">₹2.5Cr+</div>
                            <div className="stat-label">Healthcare Savings</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">50,000+</div>
                            <div className="stat-label">Claims Processed</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">4.8★</div>
                            <div className="stat-label">Customer Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Impact;
