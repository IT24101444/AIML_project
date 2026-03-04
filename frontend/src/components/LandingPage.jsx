import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

/* ─────────────────────────────────────────
   NAVIGATION BAR
───────────────────────────────────────── */
const NavigationBar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <nav className="lp-navbar">
            {/* Logo */}
            <div className="lp-navbar-logo">
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="19" cy="19" r="19" fill="white" />
                    <path d="M19 7 C14 7, 9 12, 9 17 C9 24, 19 31, 19 31 C19 31, 29 24, 29 17 C29 12, 24 7, 19 7Z" fill="#00b8a9" />
                    <line x1="19" y1="13" x2="19" y2="25" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
                    <line x1="13" y1="19" x2="25" y2="19" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
            </div>

            {/* Links */}
            <ul className="lp-navbar-links">
                <li><a href="#">Home</a></li>
                <li
                    className="lp-dropdown-parent"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                >
                    <a href="#">About Us ▾</a>
                    {dropdownOpen && (
                        <ul className="lp-dropdown-menu">
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Team</a></li>
                        </ul>
                    )}
                </li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Contact Us</a></li>
            </ul>

            {/* Login */}
            <div className="lp-navbar-actions">
                <button className="lp-btn-login" onClick={() => navigate('/login')}>
                    Log In
                </button>
            </div>
        </nav>
    );
};

/* ─────────────────────────────────────────
   HERO BANNER
───────────────────────────────────────── */
const HeroBanner = () => (
    <section className="lp-hero">
        <div className="lp-hero-placeholder" />
        <div className="lp-hero-overlay">
            <h1 className="lp-hero-title">
                Safe Hands for<br />Every Mother and Child
            </h1>
        </div>
    </section>
);

/* ─────────────────────────────────────────
   WELCOME BLOCK
───────────────────────────────────────── */
const WelcomeBlock = () => (
    <section className="lp-welcome">
        <div className="lp-welcome-inner">
            {/* Icon */}
            <div className="lp-welcome-icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="32" fill="#e0f7f4" />
                    <path d="M32 14 C25 14, 18 21, 18 28 C18 38, 32 50, 32 50 C32 50, 46 38, 46 28 C46 21, 39 14, 32 14Z" fill="#00b8a9" />
                    <line x1="32" y1="22" x2="32" y2="42" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="22" y1="32" x2="42" y2="32" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
            </div>
            {/* Text */}
            <div className="lp-welcome-text">
                <h2 className="lp-welcome-heading">Welcome</h2>
                <h3 className="lp-welcome-subheading">Ministry of Health - Kaduwela Division</h3>
                <p className="lp-welcome-desc">
                    We are dedicated to providing exceptional maternal and child healthcare services.
                    Our compassionate team of specialists works together to ensure the safety and
                    wellbeing of every mother and child in our care, delivering personalized
                    treatment and support throughout the journey to motherhood.
                </p>
            </div>
        </div>
    </section>
);

/* ─────────────────────────────────────────
   VISION & MISSION BLOCK
───────────────────────────────────────── */
const VisionMissionBlock = () => (
    <section className="lp-vm">
        <div className="lp-vm-inner">
            <div className="lp-vm-section">
                <h2 className="lp-vm-title">Our Vision</h2>
                <p className="lp-vm-text">
                    A healthful tomorrow — be committed to our community to access advanced maternal
                    and child healthcare with dignity and trust for all families.
                </p>
            </div>
            <div className="lp-vm-section">
                <h2 className="lp-vm-title lp-vm-mission">Our Mission</h2>
                <p className="lp-vm-text">
                    To provide accessible and quality maternal-child healthcare that empowers mothers,
                    embraces children, and strengthens families. We are committed to offering
                    compassionate services with the latest medical techniques and the highest
                    standards of safety — ensuring every mother and child thrives in a nurturing,
                    dignified environment.
                </p>
            </div>
        </div>
    </section>
);

/* ─────────────────────────────────────────
   SERVICES BLOCK
───────────────────────────────────────── */
const services = [
    {
        id: 1,
        title: 'Deliveries',
        desc: 'Safe and healthy birthing care for every mother, ensuring a smooth and supported delivery experience.',
    },
    {
        id: 2,
        title: 'Maternity Support Program',
        desc: 'Personalized support throughout your pregnancy and into early motherhood for a healthier journey.',
    },
    {
        id: 3,
        title: 'Post Natal Services',
        desc: 'Recovery and care services after delivery to support mothers and newborns through postnatal wellbeing.',
    },
    {
        id: 4,
        title: 'Neonatal Care & Infant Development',
        desc: 'Specialized care for newborns and infants to ensure healthy growth and early development milestones.',
    },
];

const ServiceCard = ({ service }) => (
    <div className="lp-service-card">
        <div className="lp-service-img-placeholder">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 36 L16 22 L22 30 L30 16 L40 36 Z" fill="#00b8a9" opacity="0.5" />
                <circle cx="13" cy="14" r="6" fill="#00b8a9" opacity="0.4" />
            </svg>
            <span className="lp-service-img-label">Photo Placeholder</span>
        </div>
        <div className="lp-service-info">
            <h4 className="lp-service-title">{service.title}</h4>
            <p className="lp-service-desc">{service.desc}</p>
        </div>
    </div>
);

const ServicesBlock = () => (
    <section className="lp-services">
        <h2 className="lp-services-heading">Our Services</h2>
        <div className="lp-services-grid">
            {services.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
    </section>
);

/* ─────────────────────────────────────────
   FOOTER BLOCK
───────────────────────────────────────── */
const FooterBlock = () => (
    <footer className="lp-footer">
        <div className="lp-footer-content">
            {/* Col 1 – Contact */}
            <div className="lp-footer-col">
                <h4 className="lp-footer-col-title">Contact Information</h4>
                <p className="lp-footer-subtitle">Maternal and Child Kaduwela</p>
                <ul className="lp-footer-list">
                    <li>123 Healthcare Avenue</li>
                    <li>Kaduwela, Western Province</li>
                    <li>+94 11 234 5678</li>
                    <li>info@mckaduwela.org</li>
                </ul>
                <div className="lp-socials">
                    {/* Facebook */}
                    <a href="#" className="lp-social-icon" aria-label="Facebook">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                    </a>
                    {/* Twitter */}
                    <a href="#" className="lp-social-icon" aria-label="Twitter">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
                    </a>
                    {/* Instagram */}
                    <a href="#" className="lp-social-icon" aria-label="Instagram">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <circle cx="12" cy="12" r="4" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                    </a>
                    {/* YouTube */}
                    <a href="#" className="lp-social-icon" aria-label="YouTube">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-2C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0f3e52" /></svg>
                    </a>
                </div>
            </div>

            {/* Col 2 – Our Services */}
            <div className="lp-footer-col">
                <h4 className="lp-footer-col-title">Our Services</h4>
                <ul className="lp-footer-list">
                    <li><a href="#">Deliveries</a></li>
                    <li><a href="#">Maternity Support</a></li>
                    <li><a href="#">Post Natal Care</a></li>
                    <li><a href="#">Neonatal Care</a></li>
                </ul>
            </div>

            {/* Col 3 – Quick Links */}
            <div className="lp-footer-col">
                <h4 className="lp-footer-col-title">Quick Links</h4>
                <ul className="lp-footer-list">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Contact Us</a></li>
                </ul>
            </div>
        </div>

        <div className="lp-footer-bottom">
            <p>Copyright © AI G18 Group SLIIT. All rights reserved 2026.</p>
        </div>
    </footer>
);

/* ─────────────────────────────────────────
   LANDING PAGE (assembled)
───────────────────────────────────────── */
const LandingPage = () => (
    <div className="lp-root">
        <NavigationBar />
        <HeroBanner />
        <WelcomeBlock />
        <VisionMissionBlock />
        <ServicesBlock />
        <FooterBlock />
    </div>
);

export default LandingPage;
