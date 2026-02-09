import React from 'react';
import { motion } from 'framer-motion';
import './StorySection.css';

const StorySection = ({ id, title, text, image, reverse = false, isHeartBg = false }) => {
    return (
        <section
            id={id}
            className={`story-section ${isHeartBg ? 'heart-pattern' : ''}`}
        >
            <div className={`section-container split-section ${reverse ? 'reverse' : ''}`}>
                <motion.div
                    className="split-image"
                    initial={{ opacity: 0, x: reverse ? 100 : -100, scale: 0.9 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <img src={image} alt={title} />
                </motion.div>

                <motion.div
                    className="split-text"
                    initial={{ opacity: 0, x: reverse ? -100 : 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                >
                    <h3>{title}</h3>
                    <p>{text}</p>
                </motion.div>
            </div>
        </section>
    );
};

export default StorySection;
