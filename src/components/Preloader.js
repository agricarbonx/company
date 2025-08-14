import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CarbonParticle = ({ delay = 0 }) => (
  <motion.div
    className="absolute w-1 h-1 bg-agri-green rounded-full"
    style={{
      left: `${Math.random() * 100}%`,
      animationDelay: `${delay}s`
    }}
    initial={{ y: '100vh', opacity: 0 }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 1, 1, 0],
      rotate: 360
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'linear',
      delay: delay
    }}
  />
);

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Show logo after initial delay
    setTimeout(() => setLogoVisible(true), 500);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-agri-background flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Carbon Particles Background */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }, (_, i) => (
          <CarbonParticle key={i} delay={i * 0.4} />
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center z-10">
        {/* Logo Animation */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ 
            scale: logoVisible ? 1 : 0.5, 
            opacity: logoVisible ? 1 : 0 
          }}
          transition={{ 
            duration: 1.2, 
            ease: [0.22, 1, 0.36, 1] 
          }}
        >
          <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40">
            {/* Animated Logo Placeholder - will be replaced with actual logo */}
            <motion.div
              className="w-full h-full bg-gradient-to-br from-agri-green to-agri-brown-mid rounded-2xl"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            
            {/* Logo Text */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <span className="text-white font-heading font-bold text-lg md:text-xl">
                ACX
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Company Name */}
        <motion.h1
          className="text-2xl md:text-3xl font-heading font-bold text-agri-charcoal mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          AgriCarbonX
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-agri-charcoal/70 text-lg mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          Turning Soil into Wealth
        </motion.p>

        {/* Progress Bar */}
        <motion.div
          className="w-64 mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-agri-green to-agri-brown-mid rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <p className="text-sm text-agri-charcoal/60 mt-2">
            {Math.round(progress)}%
          </p>
        </motion.div>
      </div>

      {/* Skip Animation Button */}
      <motion.button
        className="absolute bottom-8 right-8 px-4 py-2 text-sm text-agri-charcoal/60 hover:text-agri-charcoal transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        onClick={onComplete}
      >
        Skip Animation
      </motion.button>
    </motion.div>
  );
};

export default Preloader;