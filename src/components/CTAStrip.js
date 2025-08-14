import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ArrowRightIcon,
  SparklesIcon,
  RocketLaunchIcon,
  HandRaisedIcon
} from '@heroicons/react/24/outline';

const CTAStrip = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const ctaOptions = [
    {
      title: 'Join as Farmer',
      subtitle: 'Start Your Carbon Journey',
      description: 'Transform your soil management and earn additional revenue from carbon sequestration.',
      icon: SparklesIcon,
      color: 'from-agri-green to-green-600',
      buttonText: 'Get Started Free',
      benefits: ['$30-60/acre potential', 'Free soil analysis', 'No upfront costs']
    },
    {
      title: 'Request Demo',
      subtitle: 'For Corporates & Buyers',
      description: 'Discover how our verified carbon credits can help achieve your net-zero goals.',
      icon: RocketLaunchIcon,
      color: 'from-blue-500 to-blue-600',
      buttonText: 'Schedule Demo',
      benefits: ['94% accuracy guarantee', 'Full traceability', 'Custom solutions']
    },
    {
      title: 'Partner with Us',
      subtitle: 'Strategic Collaboration',
      description: 'Join our ecosystem as a technology partner, research collaborator, or distribution ally.',
      icon: HandRaisedIcon,
      color: 'from-purple-500 to-purple-600',
      buttonText: 'Explore Partnership',
      benefits: ['Global reach', 'Cutting-edge tech', 'Proven methodology']
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-agri-charcoal overflow-hidden" id="cta">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-agri-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-agri-brown-mid/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-agri-green/20 text-agri-green px-4 py-2 rounded-full mb-6"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <SparklesIcon className="w-5 h-5" />
            <span className="text-sm font-medium">Ready to Transform Agriculture?</span>
          </motion.div>
          
          <h2 className="heading-lg text-white mb-4">
            Start Your Soil Carbon Journey Today
          </h2>
          <p className="text-large text-white/80 max-w-2xl mx-auto">
            Choose your path to sustainable agriculture and measurable climate impact
          </p>
        </motion.div>

        {/* CTA Options Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {ctaOptions.map((cta, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="relative glass-dark rounded-3xl p-8 h-full border border-white/10 overflow-hidden group-hover:border-white/20 transition-all duration-300">
                {/* Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cta.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cta.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <cta.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {cta.title}
                  </h3>
                  <p className="text-agri-green font-semibold mb-4">
                    {cta.subtitle}
                  </p>
                  <p className="text-white/80 mb-6 leading-relaxed">
                    {cta.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-8">
                    {cta.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-3 text-white/70">
                        <div className="w-2 h-2 bg-agri-green rounded-full" />
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className={`w-full px-6 py-4 bg-gradient-to-r ${cta.color} text-white rounded-xl font-semibold btn-primary group/btn flex items-center justify-center space-x-2`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{cta.buttonText}</span>
                    <ArrowRightIcon className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-sm group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-agri-green/20 to-transparent rounded-full blur-sm group-hover:scale-125 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-4">
              Still have questions?
            </h3>
            <p className="text-white/70 mb-6">
              Our team is here to help you understand how AgriCarbonX can transform your operations
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-8 py-3 bg-white text-agri-charcoal rounded-xl font-semibold hover:bg-white/90 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Our Experts
              </motion.button>
              <motion.button
                className="px-8 py-3 border-2 border-white/30 text-white rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Info Pack
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Floating Action Elements */}
        <motion.div
          className="absolute top-1/4 right-8 hidden lg:block"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-8 h-8 bg-agri-green/20 rounded-full blur-sm" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 left-8 hidden lg:block"
          animate={{
            y: [0, -15, 0],
            rotate: [0, -5, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          <div className="w-6 h-6 bg-agri-sand/20 rounded-full blur-sm" />
        </motion.div>
      </div>
    </section>
  );
};

export default CTAStrip;