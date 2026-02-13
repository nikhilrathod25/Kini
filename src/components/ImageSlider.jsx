import React from 'react';
import { motion } from 'framer-motion';
import './ImageSlider.css';

const images = [
    { id: 1, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-45.jpeg` },
    { id: 2, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-2.jpeg` },
    { id: 3, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-6.jpeg` },
    { id: 4, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-8.jpeg` },
    { id: 5, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-16.jpeg` },
    { id: 6, src: `${import.meta.env.BASE_URL}assets/nk-img/nk-36.jpeg` },
];

const ImageSlider = () => {
    // Duplicate images for infinite loop
    const duplicatedImages = [...images, ...images];

    return (
        <section className="slider-section">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Stories in Motion
                </motion.h2>
                <p>A continuous journey through our favorite snapshots.</p>
            </div>

            <div className="zipline-container">
                <motion.div
                    className="zipline-track"
                    animate={{ x: [0, -1800] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedImages.map((image, idx) => (
                        <div key={`${image.id}-${idx}`} className="zipline-item">
                            <img src={image.src} alt={`Moment ${image.id}`} />
                            <div className="zipline-overlay" />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ImageSlider;
