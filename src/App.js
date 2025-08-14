import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Components
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyAgriCarbonX from './components/WhyAgriCarbonX';
import HowItWorks from './components/HowItWorks';
import TerraVision from './components/TerraVision';
import ProductsGrid from './components/ProductsGrid';
import UseCases from './components/UseCases';
import DashboardPreview from './components/DashboardPreview';
import ScienceMRV from './components/ScienceMRV';
import GlobalImpact from './components/GlobalImpact';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import CTAStrip from './components/CTAStrip';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Handle loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    // Handle scroll for header
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Skip loading if user prefers reduced motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLoading(false);
    }
  }, []);

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Header isScrolled={isScrolled} />
          
          <main>
            <Hero />
            <WhyAgriCarbonX />
            <HowItWorks />
            <TerraVision />
            <ProductsGrid />
            <UseCases />
            <DashboardPreview />
            <ScienceMRV />
            <GlobalImpact />
            <Testimonials />
            <Partners />
            <CTAStrip />
          </main>
          
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;