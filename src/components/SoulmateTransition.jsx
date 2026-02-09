import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './SoulmateTransition.css';

const SoulmateTransition = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 7000); // 7 seconds for the video transition
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="soulmate-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="video-transition-container">
                <video
                    autoPlay
                    muted
                    playsInline
                    className="transition-video"
                    onEnded={onComplete}
                >
                    <source src="/assets/Loader/start.mp4" type="video/mp4" />
                </video>
            </div>

            <motion.div
                className="loading-bar-container"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 7, ease: "linear" }}
            >
                <div className="loading-bar"></div>
            </motion.div>
        </motion.div>
    );
};

export default SoulmateTransition;
