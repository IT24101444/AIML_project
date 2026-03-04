import React from 'react';
import './FooterBlock.css';

const FooterBlock = () => {
    return (
        <footer className="footer-block">
            <div className="footer-bg-image-placeholder"></div>
            <div className="footer-content">
                <div className="footer-col">
                    <h4 className="footer-col-title">Contact Information</h4>
                    <p className="footer-contact-subtitle">Maternal and Child Kaduwela</p>
                    <ul className="footer-list">
                        <li>📍 123 Healthcare Lane</li>
                        <li>📍 Kaliwada District</li>
                        <li>📞 (555) 024-5400</li>
                        <li>📧 info@mckaduwela.org</li>
                    </ul>
                    <div className="footer-socials">
                        <a href="#" className="social-icon" aria-label="Facebook">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                        </a>
                        <a href="#" className="social-icon" aria-label="Twitter">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
                        </a>
                        <a href="#" className="social-icon" aria-label="Instagram">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="#1a6264" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" /></svg>
                        </a>
                        <a href="#" className="social-icon" aria-label="YouTube">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-2C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#1a6264" /></svg>
                        </a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="footer-col-title">Our Services</h4>
                    <ul className="footer-list">
                        <li><a href="#">Deliveries</a></li>
                        <li><a href="#">Maternity Support</a></li>
                        <li><a href="#">Post Natal Care</a></li>
                        <li><a href="#">Neonatal Care</a></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-col-title">Quick Links</h4>
                    <ul className="footer-list">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>Copyright © AI G18 Group SLIIT . All rights reserved 2026.</p>
            </div>
        </footer>
    );
};

export default FooterBlock;
