import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = ({ onStartTransition }) => {
    const ref = useRef(null);
    const [isMobile, setIsMobile] = React.useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["0%", "50%"]);
    const textY = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["0%", "100%"]);

    return (
        <section className="hero" ref={ref}>
            <motion.div
                className="hero-video-container"
                style={{ y: backgroundY }}
            >
                <video
                    key={isMobile ? 'mobile-v' : 'desktop-v'}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="hero-video"
                >
                    <source
                        src={`${import.meta.env.BASE_URL}assets/hero/${isMobile ? 'MicrosoftTeams-video.mp4' : 'hero-video-new.mp4'}`}
                        type="video/mp4"
                    />
                </video>
            </motion.div>
            <div className="hero-overlay" />

            <motion.div
                className="hero-content"
                style={{ y: textY }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <h1>Happy Valentine's <br />Day</h1>
                <div className="hero-bottom-content">
                    <p>Every moment with you is a cherished memory in the gallery of my heart.</p>
                    <div className="hero-actions">
                        <button className="btn-3d btn-primary" onClick={onStartTransition}>
                            Start Our Journey ✨
                        </button>
                    </div>
                </div>
            </motion.div>

            <div className="hero-scroll-indicator">
                <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    ↓
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
