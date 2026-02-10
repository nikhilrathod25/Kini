import React from 'react';
import { motion } from 'framer-motion';
import './FloatingHearts.css';

const FloatingHearts = () => {
    const hearts = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        size: Math.random() * 30 + 10,
        left: Math.random() * 100 + '%',
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 10
    }));

    return (
        <div className="floating-hearts-container">
            <div className="mesh-gradient" />
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="bg-heart"
                    initial={{ y: '110vh', opacity: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 0.3, 0],
                        x: ['-50px', '50px', '-50px']
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear"
                    }}
                    style={{
                        left: heart.left,
                        fontSize: heart.size
                    }}
                >
                    <span>{['🩷', '💖', '💗', '💓'][heart.id % 4]}</span>
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingHearts;
