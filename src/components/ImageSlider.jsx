import React from 'react';
import { motion } from 'framer-motion';
import './ImageSlider.css';

const images = [
    { id: 1, src: '/assets/gallery/gallery_1.png' },
    { id: 2, src: '/assets/gallery/gallery_2.png' },
    { id: 3, src: '/assets/gallery/gallery_3.png' },
    { id: 4, src: '/assets/gallery/gallery_4.png' },
    { id: 5, src: '/assets/memories/1.png' },
    { id: 6, src: '/assets/memories/2.png' },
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
