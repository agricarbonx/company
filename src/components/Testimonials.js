import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  PlayIcon,
  StarIcon,
  QuoteIcon
} from '@heroicons/react/24/outline';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Maria Rodriguez',
      role: 'Corn & Soybean Farmer',
      location: 'Iowa, USA',
      image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2',
      quote: 'AgriCarbonX transformed how I think about my soil. Not only am I earning an additional $45 per acre, but my soil health has never been better. The platform makes it so easy to track my progress.',
      rating: 5,
      metric: '$45/acre',
      metricLabel: 'Additional Revenue',
      videoThumbnail: true,
      category: 'farmer'
    },
    {
      id: 2,
      name: 'David Chen',
      role: 'Head of Sustainability',
      location: 'TechCorp Inc.',
      image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf',
      quote: 'The transparency and scientific rigor of AgriCarbonX credits gives our stakeholders complete confidence in our net-zero commitments. Their MRV process is unmatched in the industry.',
      rating: 5,
      metric: '94%',
      metricLabel: 'Verification Accuracy',
      videoThumbnail: false,
      category: 'corporate'
    },
    {
      id: 3,
      name: 'Dr. Sarah Williams',
      role: 'Climate Program Director',
      location: 'GreenFuture NGO',
      image: 'https://images.unsplash.com/photo-1692369584496-3216a88f94c1',
      quote: 'Working with AgriCarbonX has allowed us to scale our soil carbon programs to over 3,000 farmers. Their technology platform makes impact measurement and reporting seamless.',
      rating: 5,
      metric: '3,000+',
      metricLabel: 'Farmers Reached',
      videoThumbnail: false,
      category: 'ngo'
    },
    {
      id: 4,
      name: 'Prof. Michael Thompson',
      role: 'Soil Science Researcher',
      location: 'University of California',
      image: 'https://images.unsplash.com/photo-1647268772035-85a4cf15d37a',
      quote: 'The granular data from AgriCarbonX has enabled breakthrough research in soil carbon dynamics. Their satellite-based approach is revolutionizing how we study soil health at scale.',
      rating: 5,
      metric: '2.4M',
      metricLabel: 'Data Points Analyzed',
      videoThumbnail: true,
      category: 'researcher'
    },
    {
      id: 5,
      name: 'Carlos Mendez',
      role: 'Ranch Owner',
      location: 'São Paulo, Brazil',
      image: 'https://images.unsplash.com/photo-1720335980168-f60657da3696',
      quote: 'Implementing regenerative practices with AgriCarbonX guidance increased our soil carbon by 35%. Our cattle are healthier, our land is more resilient, and we\'re earning carbon credits.',
      rating: 5,
      metric: '35%',
      metricLabel: 'SOC Increase',
      videoThumbnail: false,
      category: 'rancher'
    }
  ];

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [autoPlay, testimonials.length]);

  const nextTestimonial = () => {
    setAutoPlay(false);
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setAutoPlay(false);
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToTestimonial = (index) => {
    setAutoPlay(false);
    setCurrentTestimonial(index);
  };

  return (
    <section ref={ref} className="section-padding bg-white" id="testimonials">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            What Our Partners Say
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Real stories from farmers, corporates, NGOs, and researchers who are transforming agriculture with soil carbon
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-agri-background to-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                className="grid lg:grid-cols-2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6 }}
              >
                {/* Image Side */}
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Video Play Button */}
                  {testimonials[currentTestimonial].videoThumbnail && (
                    <motion.button
                      className="absolute inset-0 flex items-center justify-center group"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
                        <PlayIcon className="w-8 h-8 text-white ml-1" />
                      </div>
                    </motion.button>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                      testimonials[currentTestimonial].category === 'farmer' ? 'bg-agri-green' :
                      testimonials[currentTestimonial].category === 'corporate' ? 'bg-blue-600' :
                      testimonials[currentTestimonial].category === 'ngo' ? 'bg-emerald-600' :
                      testimonials[currentTestimonial].category === 'researcher' ? 'bg-purple-600' :
                      'bg-amber-600'
                    }`}>
                      {testimonials[currentTestimonial].category.charAt(0).toUpperCase() + 
                       testimonials[currentTestimonial].category.slice(1)}
                    </span>
                  </div>

                  {/* Metric Badge */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-agri-green">
                      {testimonials[currentTestimonial].metric}
                    </div>
                    <div className="text-xs text-agri-charcoal/70">
                      {testimonials[currentTestimonial].metricLabel}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  {/* Quote Icon */}
                  <QuoteIcon className="w-12 h-12 text-agri-green/30 mb-6" />
                  
                  {/* Stars */}
                  <div className="flex space-x-1 mb-6">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl text-agri-charcoal leading-relaxed mb-8 italic">
                    "{testimonials[currentTestimonial].quote}"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-agri-green rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-agri-charcoal text-lg">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-agri-charcoal/70">
                        {testimonials[currentTestimonial].role}
                      </p>
                      <p className="text-agri-charcoal/60 text-sm">
                        {testimonials[currentTestimonial].location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg"
            >
              <ChevronLeftIcon className="w-6 h-6 text-agri-charcoal" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 shadow-lg"
            >
              <ChevronRightIcon className="w-6 h-6 text-agri-charcoal" />
            </button>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-agri-green scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-32 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
            <motion.div
              className="h-full bg-agri-green rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ 
                duration: autoPlay ? 6 : 0, 
                ease: 'linear',
                repeat: autoPlay ? Infinity : 0 
              }}
              key={currentTestimonial}
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-agri-charcoal mb-4">
            Ready to join our growing community?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Share Your Story
            </motion.button>
            <motion.button
              className="px-8 py-3 border-2 border-agri-green text-agri-green rounded-xl font-semibold hover:bg-agri-green hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Watch All Videos
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;