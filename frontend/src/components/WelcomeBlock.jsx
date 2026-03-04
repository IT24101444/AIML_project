import React from 'react';
import './WelcomeBlock.css';

const WelcomeBlock = () => {
    return (
        <section className="welcome-block">
            <div className="welcome-content">
                <div className="welcome-logo-area">
                    <div className="welcome-logo-icon">
                        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="28" cy="28" r="28" fill="#e0f7f4" />
                            <path d="M28 12 C22 12, 16 18, 16 24 C16 34, 28 44, 28 44 C28 44, 40 34, 40 24 C40 18, 34 12, 28 12Z" fill="#00bfa5" />
                            <line x1="28" y1="19" x2="28" y2="37" stroke="white" strokeWidth="3" strokeLinecap="round" />
                            <line x1="19" y1="28" x2="37" y2="28" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </div>
                </div>
                <div className="welcome-text">
                    <h2 className="welcome-heading">Welcome</h2>
                    <h3 className="welcome-subheading">Maternal and Child Kaduwela</h3>
                    <p className="welcome-description">
                        We are dedicated to providing exceptional maternal and child healthcare. Our compassionate team of specialists works together to ensure the safety and wellbeing of every mother and child in our care, delivering personalized treatment and support throughout the journey.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WelcomeBlock;
