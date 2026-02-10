import React from 'react';
import { Gift } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-wave">
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path
                        d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
                        fill="white"
                    ></path>
                </svg>
            </div>

            <div className="section-container">
                <div className="footer-simple-content">
                    <div className="footer-brand-simple">
                        <h2 className="footer-logo">Forever<span>US</span></h2>
                        <p className="footer-tagline-simple">Your love story, beautifully told.</p>
                        <div className="footer-gift-container">
                            <button className="footer-gift-button">
                                <Gift className="gift-icon" size={24} />
                                <span>Click me!</span>
                            </button>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom-simple">
                    <p>&copy; {new Date().getFullYear()} Forever US. Made with Love ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
