import React from 'react';
import { motion } from 'framer-motion';
import './Soulmates.css';

const Soulmates = () => {
    // Array to create a long enough track for seamless looping
    const snapshots = [...Array(10)];

    return (
        <section id="soulmates">
            <div className="soulmates-section">
                <div className="infinite-together-container">
                    <div className="soulmates-title-overlay">
                        <h3>One Heart, Infinite Love</h3>
                        <p>Meant to be, forever and always.</p>
                    </div>

                    <motion.div
                        className="together-track"
                        animate={{ x: [0, -1500] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 25,
                                ease: "linear",
                            },
                        }}
                    >
                        {snapshots.map((_, i) => (
                            <div key={i} className="together-pair">
                                <div className="snap-card girl-snap">
                                    <img src="assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.40 PM.jpeg" alt="Her" />
                                </div>
                                <div className="snap-card boy-snap">
                                    <img src="assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.42 PM.jpeg" alt="Him" />
                                </div>
                                <div className="snap-heart">❤️</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Gradient Fades */}
                    <div className="track-fade left" />
                    <div className="track-fade right" />
                </div>

                {/* Ambient Particles */}
                <div className="soulmates-particles">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="particle"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                                opacity: [0, 0.6, 0],
                                scale: [0, 1, 0],
                                x: (Math.random() - 0.5) * 800,
                                y: -200 - Math.random() * 400
                            }}
                            transition={{
                                duration: 5 + Math.random() * 3,
                                repeat: Infinity,
                                delay: i * 0.3
                            }}
                        >
                            {['❤️', '💖', '✨'][i % 3]}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Soulmates;
