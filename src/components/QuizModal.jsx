import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './QuizModal.css';

const QuizModal = ({ onClose, onReveal }) => {
    const [selected, setSelected] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (!selected) {
            setError("Please select an answer, my love! ❤️");
            return;
        }
        if (selected === 'correct') {
            onReveal();
            onClose();
        } else {
            setError("That's sweet, but try again deeper! 💔");
        }
    };

    return (
        <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="quiz-modal glass-card"
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
                <button className="close-btn" onClick={onClose}>&times;</button>

                <h2>A Little Love Quiz...</h2>
                <p className="quiz-intro">Prove your love to unlock our memories!</p>

                <div className="quiz-options">
                    {[
                        { id: 'more', text: 'More than anything in the world!' },
                        { id: 'infinity', text: 'To infinity and beyond! ✨' },
                        { id: 'correct', text: 'Even more than my favorite pizza! 🍕' }
                    ].map((option) => (
                        <label
                            key={option.id}
                            className={`quiz-option ${selected === option.id ? 'active' : ''}`}
                        >
                            <input
                                type="radio"
                                name="loveQuiz"
                                value={option.id}
                                onChange={(e) => {
                                    setSelected(e.target.value);
                                    setError('');
                                }}
                            />
                            {option.text}
                        </label>
                    ))}
                </div>

                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="quiz-error">{error}</motion.p>}

                <button className="btn-3d btn-primary" onClick={handleSubmit}>
                    Unlock Memories ❤️
                </button>
            </motion.div>
        </motion.div>
    );
};

export default QuizModal;
