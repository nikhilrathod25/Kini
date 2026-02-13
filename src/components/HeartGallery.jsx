import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './HeartGallery.css';

const HeartGallery = () => {
    const [selectedImg, setSelectedImg] = React.useState(null);
    const [hoveringId, setHoveringId] = React.useState(null);
    const timeoutRef = React.useRef(null);

    // Block scroll when lightbox is open
    React.useEffect(() => {
        if (selectedImg) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [selectedImg]);

    const handleMouseEnter = (item) => {
        // Cancel previous timer
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setHoveringId(item.id);

        // Start new 0.5s timer
        timeoutRef.current = setTimeout(() => {
            setSelectedImg(item.img);
            setHoveringId(null);
        }, 500);
    };

    const handleMouseLeave = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setHoveringId(null);
    };

    // List of images from nk-img folder (49 images)
    const galleryImages = [
        "WhatsApp Image 2026-02-13 at 12.58.26 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.27 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.27 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.28 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.28 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.28 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.29 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.33 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.33 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.34 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.34 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.34 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.35 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.35 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.35 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.36 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.36 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.36 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.37 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.37 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.37 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.38 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.38 PM (2).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.38 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.39 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.39 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.40 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.40 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.41 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.41 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.42 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.42 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.43 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.43 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.44 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.44 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.45 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.45 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.46 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.47 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.48 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.48 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.49 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.49 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.50 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.50 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.51 PM (1).jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.51 PM.jpeg",
        "WhatsApp Image 2026-02-13 at 12.58.52 PM.jpeg"
    ];

    // Array of 70 items for a fuller heart grid, cycling through the 49 images
    const items = Array.from({ length: 70 }, (_, i) => ({
        id: i + 1,
        img: `assets/nk-img/${galleryImages[i % galleryImages.length]}`
    }));

    return (
        <section id="heart-gallery" className={`heart-gallery-section ${selectedImg ? 'has-lightbox' : ''}`}>
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Our Heart of Many Colors
                </motion.h2>
                <p>70 cherished moments forming our eternal heart.</p>
            </div>

            <div className="heart-grid-wrapper">
                <div className="heart-shape-border">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="var(--primary-pink)" />
                                <stop offset="50%" stopColor="var(--deep-blush)" />
                                <stop offset="100%" stopColor="var(--primary-pink)" />
                            </linearGradient>
                        </defs>
                        <path d="M 50 15 C 35 -5, 0 10, 0 35 C 0 65, 35 90, 50 100 C 65 90, 100 65, 100 35 C 100 10, 65 -5, 50 15" />
                    </svg>
                </div>
                <div className="heart-grid">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className={`mini-polaroid-heart p${item.id}`}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.4, zIndex: 100, rotate: 0 }}
                            onMouseEnter={() => handleMouseEnter(item)}
                            onMouseLeave={handleMouseLeave}
                            onClick={() => setSelectedImg(item.img)}
                            transition={{
                                delay: index * 0.005,
                                scale: { type: "spring", stiffness: 260, damping: 20 }
                            }}
                        >
                            <img src={item.img} alt={`Moment ${item.id}`} />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                    >
                        <motion.div
                            className="lightbox-content"
                            initial={{ scale: 0.5, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        >
                            <button className="lightbox-close" onClick={() => setSelectedImg(null)}>&times;</button>
                            <img src={selectedImg} alt="Enlarged Moment" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default HeartGallery;
