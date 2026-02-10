import React, { useState, useEffect } from 'react';
import { Gift, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Footer.css';

const Footer = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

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
                            <button
                                className="footer-gift-button"
                                onClick={() => setIsModalOpen(true)}
                            >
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

            <AnimatePresence>
                {isModalOpen && (
                    <div className="gift-modal-overlay" onClick={() => setIsModalOpen(false)}>
                        <motion.div
                            className="gift-modal-content"
                            initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0.5, opacity: 0, rotate: 5 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close" onClick={() => setIsModalOpen(false)}>&times;</button>

                            <div className="letter-header">

                                <div className="letter-names">
                                    <h2 className="letter-heading-side">Kin</h2>
                                    <Heart className="letter-heart" size={24} fill="#ff4d6d" stroke="#ff4d6d" />
                                    <h2 className="letter-heading-side">Nik</h2>
                                </div>
                            </div>

                            <div className="letter-body">
                                <p>To my dearest Kin,</p>
                                <p>
                                    Every moment we share is a gift I never expected. You are the light that turns my every day into something extraordinary.
                                </p>
                                <p>
                                    From our first hello to this very second, my heart has known only one thing: that you are my forever. Thank you for being you, for loving me, and for making life a beautiful adventure.
                                </p>
                                <p>
                                    I promise to always hold your hand, to laugh with you, and to cherish every single memory we build together.
                                </p>
                                <p className="letter-signature">Forever yours, <br />Nik ❤️</p>
                            </div>


                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </footer>
    );
};

export default Footer;
