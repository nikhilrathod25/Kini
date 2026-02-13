import React from 'react';
import { motion } from 'framer-motion';
import './MemoriesGrid.css';

const memories = [
    { id: 1, img: 'assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.34 PM (1).jpeg', title: 'A Beautiful Moment', delay: 0.1 },
    { id: 2, img: 'assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.35 PM (1).jpeg', title: 'Serenity & Love', delay: 0.2 },
    { id: 3, img: 'assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.44 PM (1).jpeg', title: 'Forever Together', delay: 0.3 },
];

const MemoriesGrid = () => {
    return (
        <section className="section-container" id="memories">
            <div className="section-header">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Moments To Treasure
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    A glimpse into our beautiful journey together.
                </motion.p>
            </div>

            <div className="memory-grid">
                {memories.map((mem, index) => (
                    <motion.div
                        key={mem.id}
                        className="polaroid"
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05, rotate: 0, zIndex: 100 }}
                        transition={{
                            duration: 0.8,
                            delay: mem.delay,
                            scale: { type: "spring", stiffness: 300, damping: 15 }
                        }}
                    >
                        <img src={mem.img} alt={mem.title} loading="lazy" />
                        <div className="polaroid-caption">{mem.title}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default MemoriesGrid;
