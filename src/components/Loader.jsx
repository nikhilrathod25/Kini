import React from 'react';
import './Loader.css';

const Loader = () => {
    return (
        <div className="loader-container">
            <video
                autoPlay
                muted
                playsInline
                className="loader-video"
                onEnded={(e) => e.target.play()} // Loop if needed, though App.jsx handles timing
            >
                <source src="/assets/transitions/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="pink-overlay"></div>
            <div className="loader-overlay">
                <div className="loader-content">
                    <div className="pulse-heart">❤️</div>
                    <p>Preparing something special...</p>
                </div>
            </div>
        </div>
    );
};

export default Loader;
