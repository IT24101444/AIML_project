import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
    return (
        <section className="hero-banner">
            {/* Placeholder image spanning full width */}
            <div className="hero-image-placeholder">
                <div className="hero-placeholder-inner">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="80" height="80" rx="8" fill="rgba(255,255,255,0.2)" />
                        <path d="M20 55 L30 40 L40 50 L52 32 L60 55 Z" fill="rgba(255,255,255,0.4)" />
                        <circle cx="28" cy="28" r="8" fill="rgba(255,255,255,0.4)" />
                    </svg>
                    <span className="hero-placeholder-label">Hero Image — Mother & Child</span>
                </div>
            </div>
            <div className="hero-overlay">
                <div className="hero-content">
                    <h1 className="hero-title">සුව සෙවණ<br />Safe Hands for Every Mother and Child</h1>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner;
