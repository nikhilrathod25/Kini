import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './Proposal.css';

const Proposal = () => {
    const [isCelebrated, setIsCelebrated] = useState(false);
    const [noPosition, setNoPosition] = useState({ position: 'static', left: 'auto', top: 'auto' });
    const cardRef = useRef(null);
    const noBtnRef = useRef(null);

    const handleNoHover = () => {
        if (cardRef.current && noBtnRef.current) {
            const cardRect = cardRef.current.getBoundingClientRect();
            const btnRect = noBtnRef.current.getBoundingClientRect();

            const maxX = cardRect.width - btnRect.width - 40;
            const maxY = cardRect.height - btnRect.height - 40;

            const randomX = Math.random() * maxX + 20;
            const randomY = Math.random() * maxY + 20;

            setNoPosition({
                position: 'absolute',
                left: `${randomX}px`,
                top: `${randomY}px`,
                zIndex: 1000
            });
        }
    };

    const handleReset = () => {
        setNoPosition({ position: 'static', left: 'auto', top: 'auto' });
    };

    const celebrate = () => {
        setIsCelebrated(true);
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
        });
    };

    return (
        <section id="proposal">
            <div className="section-container">
                <motion.div
                    ref={cardRef}
                    className="proposal-card"
                    onMouseLeave={handleReset}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100 }}
                >
                    <AnimatePresence mode="wait">
                        {!isCelebrated ? (
                            <motion.div
                                key="question"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="mail-seal">❤️</div>
                                <h3>Final Question...</h3>
                                <p className="proposal-question">Sweetheart, will you be my Valentine?</p>

                                <div className="btn-container">
                                    <button className="btn-3d btn-yes" onClick={celebrate}>
                                        Yes! ❤️
                                    </button>

                                    <div className="no-anchor" style={{ width: '197px', height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <motion.button
                                            ref={noBtnRef}
                                            className="btn-3d btn-no"
                                            onMouseEnter={handleNoHover}
                                            onTouchStart={(e) => {
                                                e.preventDefault(); // Prevent accidental click/zoom
                                                handleNoHover();
                                            }}
                                            style={{
                                                position: noPosition.position,
                                                left: noPosition.left,
                                                top: noPosition.top,
                                                zIndex: noPosition.zIndex,
                                                margin: 0
                                            }}
                                            layout
                                        >
                                            No 💔
                                        </motion.button>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="celebration-text"
                            >
                                <h1>YES! ❤️</h1>
                                <p>You've made me the happiest ever!</p>
                                <div className="celebration-emoji">💖🥳🌹</div>
                                <button className="btn-3d btn-primary" style={{ marginTop: '30px' }} onClick={() => setIsCelebrated(false)}>
                                    See Again 🌹
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Proposal;
