import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ChevronLeftIcon,
  ChevronRightIcon,
  StarIcon,
  ChatBubbleLeftIcon
} from '@heroicons/react/24/outline';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Regenerative Farmer',
      company: 'Green Valley Farms, Iowa',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786',
      rating: 5,
      quote: 'AgriCarbonX transformed our farm operations. We\'ve increased our soil carbon by 15% in just two years and earned $12,000 in additional revenue from carbon credits.',
      metrics: {
        carbonIncrease: '15%',
        revenue: '$12,000',
        timeframe: '2 years'
      },
      category: 'farmer'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      role: 'Sustainability Director',
      company: 'TechCorp Industries',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      rating: 5,
      quote: 'The transparency and accuracy of AgriCarbonX\'s carbon credits gave us confidence in our net-zero commitments. Their blockchain verification is game-changing.',
      metrics: {
        creditsRetired: '10,000 tCO₂e',
        accuracy: '94%',
        verification: 'Blockchain'
      },
      category: 'corporate'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      role: 'Climate Program Manager',
      company: 'Global Conservation Alliance',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      rating: 5,
      quote: 'Working with AgriCarbonX has allowed us to scale our soil carbon projects globally. Their technology makes monitoring and verification seamless across continents.',
      metrics: {
        projectsManaged: '50+',
        countries: '12',
        hectares: '100,000+'
      },
      category: 'ngo'
    },
    {
      id: 4,
      name: 'Prof. James Wilson',
      role: 'Soil Science Researcher',
      company: 'Agricultural University',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      rating: 5,
      quote: 'The scientific rigor of AgriCarbonX\'s methodology is impressive. Their AI models consistently outperform traditional soil sampling methods.',
      metrics: {
        accuracy: '94%',
        samples: '50,000+',
        publications: '15'
      },
      category: 'researcher'
    },
    {
      id: 5,
      name: 'Robert Thompson',
      role: 'Farm Operations Manager',
      company: 'Midwest Grain Co-op',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a',
      rating: 5,
      quote: 'Our co-op members have seen remarkable results. The platform is user-friendly and the support team is exceptional. Highly recommend to any farming operation.',
      metrics: {
        members: '500+',
        avgRevenue: '$8,500',
        satisfaction: '98%'
      },
      category: 'farmer'
    },
    {
      id: 6,
      name: 'Lisa Park',
      role: 'ESG Investment Director',
      company: 'Green Capital Partners',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f',
      rating: 5,
      quote: 'AgriCarbonX provides the transparency and verification our investors demand. Their credits are among the highest quality in the market.',
      metrics: {
        investment: '$50M',
        credits: '500,000 tCO₂e',
        roi: '12%'
      },
      category: 'corporate'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section ref={ref} className="section-padding bg-agri-background overflow-hidden" id="testimonials">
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
            Trusted by farmers, corporations, and researchers worldwide
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="glass bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              {/* Quote Icon */}
              <motion.div
                className="w-16 h-16 bg-agri-green/10 rounded-full flex items-center justify-center mb-8 mx-auto"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ChatBubbleLeftIcon className="w-8 h-8 text-agri-green" />
              </motion.div>

              {/* Rating */}
              <motion.div
                className="flex justify-center mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </motion.div>

              {/* Quote */}
              <motion.blockquote
                className="text-xl md:text-2xl text-agri-charcoal leading-relaxed text-center mb-8 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                "{currentTestimonial.quote}"
              </motion.blockquote>

              {/* Metrics */}
              <motion.div
                className="grid grid-cols-3 gap-6 mb-8 py-6 border-t border-b border-agri-charcoal/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {Object.entries(currentTestimonial.metrics).map(([key, value], index) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold text-agri-green mb-1">
                      {value}
                    </div>
                    <div className="text-sm text-agri-charcoal/60 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Author */}
              <motion.div
                className="flex items-center justify-center space-x-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-center">
                  <div className="font-semibold text-agri-charcoal text-lg">
                    {currentTestimonial.name}
                  </div>
                  <div className="text-agri-green font-medium">
                    {currentTestimonial.role}
                  </div>
                  <div className="text-agri-charcoal/60 text-sm">
                    {currentTestimonial.company}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-agri-green hover:text-white transition-all duration-300 z-10"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-agri-green hover:text-white transition-all duration-300 z-10"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Navigation */}
        <motion.div
          className="flex justify-center space-x-3 mt-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-agri-green scale-125'
                  : 'bg-agri-charcoal/30 hover:bg-agri-charcoal/50'
              }`}
            />
          ))}
        </motion.div>

        {/* Auto-play indicator */}
        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-sm text-agri-charcoal/60 hover:text-agri-charcoal transition-colors duration-300"
          >
            {isAutoPlaying ? 'Pause' : 'Play'} Auto-rotation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;