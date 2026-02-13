import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import QuizModal from './components/QuizModal';
import MemoriesGrid from './components/MemoriesGrid';
import StorySection from './components/StorySection';
import ImageSlider from './components/ImageSlider';
import HeartGallery from './components/HeartGallery';
import Proposal from './components/Proposal';
import SoulmateTransition from './components/SoulmateTransition';
import Footer from './components/Footer';
import FloatingHearts from './components/FloatingHearts';
import Loader from './components/Loader';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleStartTransition = () => {
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    const storySection = document.getElementById('memories');
    if (storySection) {
      storySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 8000); // 8 seconds loader

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Custom Heart Cursor logic
    const cursor = document.getElementById('cursor-heart');
    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="app">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10000 }}
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>

      {
        !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <FloatingHearts />
            <div id="cursor-heart" className="cursor-heart">❤️</div>

            <Hero onStartTransition={handleStartTransition} />

            <main>
              <MemoriesGrid />

              <StorySection
                id="story-start-section"
                title="Our Beautiful Start"
                text="Every story has a beginning, but ours felt like a scene from a dream where time stood still and the world faded away, leaving just us."
                image="assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.26 PM.jpeg"
                isHeartBg={true}
              />

              <StorySection
                id="story-today-section"
                title="Building Our Forever"
                text="Today, every moment with you is a treasure I hold dear. From the simple morning coffees to our grand adventures, I'm grateful for every second."
                image="assets/nk-img/WhatsApp Image 2026-02-13 at 12.58.35 PM (2).jpeg"
                reverse={true}
                isHeartBg={true}
              />

              <ImageSlider />

              <HeartGallery />

              <Proposal />
            </main>

            <Footer />

            <AnimatePresence>
              {isTransitioning && (
                <SoulmateTransition onComplete={handleTransitionComplete} />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {success && (
                <motion.div
                  className="success-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSuccess(false)}
                >
                  <motion.div
                    className="success-content"
                    initial={{ scale: 0.5, y: 100 }}
                    animate={{ scale: 1, y: 0 }}
                  >
                    <h1>Perfectly Correct! ❤️</h1>
                    <p>You know my heart better than anyone.</p>
                    <div className="success-emoji">💖✨🦋</div>
                    <button className="btn-3d" onClick={() => setSuccess(false)}>Continue Journey 🌹</button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      }
    </div >
  );
}

export default App;
