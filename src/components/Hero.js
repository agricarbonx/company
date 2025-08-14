import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlayIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { useInView } from 'react-intersection-observer';

const TypewriterText = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50 + delay);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay]);

  return <span>{displayText}</span>;
};

const FloatingElement = ({ children, delay = 0 }) => (
  <motion.div
    className="absolute"
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: delay,
    }}
  >
    {children}
  </motion.div>
);

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [showVideo, setShowVideo] = useState(false);

  const bulletPoints = [
    {
      icon: '🌱',
      title: 'Farmers Earn',
      description: 'New revenue from soil carbon'
    },
    {
      icon: '✅',
      title: 'Buyers Get Verified',
      description: 'Traceable MRV credits'
    },
    {
      icon: '🔬',
      title: 'Science-led MRV',
      description: 'IPCC-aligned verification'
    }
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center gradient-hero overflow-hidden"
      id="hero"
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement delay={0}>
          <div className="w-32 h-32 bg-agri-green/10 rounded-full blur-xl top-20 left-10" />
        </FloatingElement>
        <FloatingElement delay={2}>
          <div className="w-48 h-48 bg-agri-brown-mid/10 rounded-full blur-xl top-40 right-20" />
        </FloatingElement>
        <FloatingElement delay={4}>
          <div className="w-24 h-24 bg-agri-sand/20 rounded-full blur-xl bottom-32 left-1/4" />
        </FloatingElement>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="hero-grid">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main Headline */}
            <div className="space-y-2">
              <motion.h1
                className="heading-xl text-agri-charcoal text-glow"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <TypewriterText 
                  text="Turn Soil into the World's New Wealth." 
                  delay={inView ? 0 : 1000}
                />
              </motion.h1>
              
              <motion.p
                className="text-large text-agri-charcoal/80 max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                AI-powered soil carbon intelligence — measure, verify and monetize soil carbon at scale.
              </motion.p>
            </div>

            {/* Value Bullets */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {bulletPoints.map((bullet, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4 glass-card p-4 rounded-xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-2xl">{bullet.icon}</div>
                  <div>
                    <h3 className="font-semibold text-agri-charcoal">
                      {bullet.title}
                    </h3>
                    <p className="text-sm text-agri-charcoal/70">
                      {bullet.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <motion.button
                className="px-8 py-4 bg-agri-green text-white rounded-xl font-semibold btn-primary group flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#pilot')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Start Your Carbon Journey</span>
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                className="px-8 py-4 border-2 border-agri-green text-agri-green rounded-xl font-semibold hover:bg-agri-green hover:text-white transition-all duration-300 group flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#terravision')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <PlayIcon className="w-5 h-5" />
                <span>See TerraVision Demo</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Visual Container */}
              <motion.div
                className="relative w-full h-full glass-card rounded-3xl overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                onClick={() => setShowVideo(true)}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 gradient-earth opacity-80" />
                
                {/* Overlay Pattern */}
                <div className="absolute inset-0">
                  <svg className="w-full h-full opacity-20" viewBox="0 0 400 400">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Central Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <motion.div
                      className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-white/30 transition-all duration-300"
                      whileHover={{ scale: 1.1 }}
                    >
                      <PlayIcon className="w-8 h-8 ml-1" />
                    </motion.div>
                    <p className="text-sm font-medium">Watch Demo</p>
                    <p className="text-xs opacity-80">TerraVision in Action</p>
                  </div>
                </div>

                {/* Floating Data Points */}
                <motion.div
                  className="absolute top-4 right-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-2 text-white text-xs"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <div className="font-semibold">NDVI: 0.78</div>
                  <div className="opacity-80">High Carbon</div>
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-2 text-white text-xs"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                >
                  <div className="font-semibold">SOC: 2.4%</div>
                  <div className="opacity-80">Above Average</div>
                </motion.div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-agri-green rounded-full opacity-60"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-agri-sand rounded-full opacity-60"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-agri-charcoal/30 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-3 bg-agri-green rounded-full mt-2"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;