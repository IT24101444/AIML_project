import React from 'react';
import './VisionMissionBlock.css';

const VisionMissionBlock = () => {
    return (
        <section className="vision-mission-block">
            <div className="vm-overlay">
                <div className="vm-content">
                    <div className="vm-section">
                        <h2 className="vm-title">Our Vision</h2>
                        <p className="vm-text">
                            A healthful tomorrow — be made for our community to access advanced maternal and child healthcare with dignity and trust.
                        </p>
                    </div>
                    <div className="vm-section">
                        <h2 className="vm-title vm-mission">Our Mission</h2>
                        <p className="vm-text">
                            To provide accessible and quality maternal-child healthcare that empowers mothers, embraces children, and strengthens families. We are committed to offering compassionate services with the latest medical techniques and the highest standards of safety to ensure every mother and child thrives in a nurturing, dignified environment.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionMissionBlock;
