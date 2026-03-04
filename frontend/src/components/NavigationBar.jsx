import React, { useState } from 'react';
import './NavigationBar.css';

const NavigationBar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <div className="navbar-logo-icon">
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="18" cy="18" r="18" fill="white" />
                        <path d="M18 8 C14 8, 10 12, 10 16 C10 22, 18 28, 18 28 C18 28, 26 22, 26 16 C26 12, 22 8, 18 8Z" fill="#00bfa5" />
                        <line x1="18" y1="13" x2="18" y2="23" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="13" y1="18" x2="23" y2="18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            <ul className="navbar-links">
                <li><a href="#">Home</a></li>
                <li
                    className="dropdown-parent"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                >
                    <a href="#">About Us ▾</a>
                    {dropdownOpen && (
                        <ul className="dropdown-menu">
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Team</a></li>
                        </ul>
                    )}
                </li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Contact Us</a></li>
            </ul>

            <div className="navbar-actions">
                <button className="btn-login">Log In</button>
            </div>
        </nav>
    );
};

export default NavigationBar;
