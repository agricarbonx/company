import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MagnifyingGlassIcon, 
  ShieldCheckIcon, 
  CurrencyDollarIcon,
  SatelliteIcon,
  BeakerIcon,
  WalletIcon
} from '@heroicons/react/24/outline';

const HowItWorks = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: 'Analyze',
      subtitle: 'Satellite + AI Intelligence',
      description: 'Our AI models process satellite imagery, weather data, and soil sensors to estimate soil organic carbon (SOC) levels with 94% accuracy.',
      icon: MagnifyingGlassIcon,
      detailIcon: SatelliteIcon,
      color: 'from-blue-500 to-blue-600',
      details: [
        'Sentinel-2, Landsat & Planet imagery',
        'RandomForest + CNN ensemble models',
        'Real-time NDVI and moisture analysis',
        'Historical time-series analysis'
      ],
      image: 'https://images.unsplash.com/photo-1647268772035-85a4cf15d37a'
    },
    {
      id: 2,
      title: 'Verify',
      subtitle: 'Transparent MRV Process',
      description: 'Ground-truth sampling and third-party verification ensure credits meet international standards (Verra, Gold Standard, CAR).',
      icon: ShieldCheckIcon,
      detailIcon: BeakerIcon,
      color: 'from-agri-green to-green-600',
      details: [
        'Stratified ground sampling protocol',
        'IPCC Tier 2 methodology alignment',
        'Third-party auditing process',
        'Blockchain-based traceability'
      ],
      image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf'
    },
    {
      id: 3,
      title: 'Monetize',
      subtitle: 'Fair Carbon Marketplace',
      description: 'Farmers receive direct payments for verified soil carbon improvements while buyers get high-quality, traceable credits.',
      icon: CurrencyDollarIcon,
      detailIcon: WalletIcon,
      color: 'from-agri-brown-mid to-amber-600',
      details: [
        'Direct farmer payments (70% revenue share)',
        'Transparent pricing mechanism',
        'Automated credit issuance',
        'Real-time impact tracking'
      ],
      image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2'
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-agri-background" id="how-it-works">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            How It Works
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Three simple steps to transform soil management into measurable climate impact
          </p>
        </motion.div>

        {/* Steps Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-4 bg-white rounded-2xl p-2 shadow-lg">
            {steps.map((step, index) => (
              <motion.button
                key={step.id}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-agri-green text-white shadow-lg'
                    : 'text-agri-charcoal/70 hover:text-agri-green hover:bg-agri-green/5'
                }`}
                onClick={() => setActiveStep(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold">{step.id}</span>
                  <span>{step.title}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Active Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            className="grid lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* Content Side */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center`}>
                    {React.createElement(steps[activeStep].icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <div>
                    <h3 className="heading-md text-agri-charcoal">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-agri-green font-semibold">
                      {steps[activeStep].subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-large text-agri-charcoal/80 leading-relaxed">
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Technical Details */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-agri-charcoal">
                  {React.createElement(steps[activeStep].detailIcon, { className: "w-5 h-5 text-agri-green" })}
                  <span className="font-semibold">Technical Details:</span>
                </div>
                
                <div className="grid gap-3">
                  {steps[activeStep].details.map((detail, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3 text-agri-charcoal/70"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-agri-green rounded-full" />
                      <span>{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <motion.button
                className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold hover:bg-agri-green/90 transition-all duration-300 btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More About {steps[activeStep].title}
              </motion.button>
            </div>

            {/* Visual Side */}
            <div className="relative">
              <motion.div
                className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute top-4 right-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {React.createElement(steps[activeStep].detailIcon, { className: "w-6 h-6" })}
                </motion.div>

                {activeStep === 0 && (
                  <motion.div
                    className="absolute bottom-4 left-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-sm"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  >
                    <div className="font-semibold">SOC Analysis</div>
                    <div className="opacity-80">Processing...</div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    className="absolute bottom-4 left-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-sm"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  >
                    <div className="font-semibold">Verification</div>
                    <div className="opacity-80">94% Accuracy</div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    className="absolute bottom-4 left-4 glass bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-sm"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  >
                    <div className="font-semibold">Payout Ready</div>
                    <div className="opacity-80">$45/tCO₂e</div>
                  </motion.div>
                )}
              </motion.div>

              {/* Progress Indicator */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  {steps.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === activeStep ? 'bg-agri-green' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default HowItWorks;