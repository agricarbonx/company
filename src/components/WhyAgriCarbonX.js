import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { CheckCircleIcon, ChartBarIcon, GlobeAltIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const WhyAgriCarbonX = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const trustMetrics = [
    { label: 'Farmers Onboarded', value: 2500, suffix: '+' },
    { label: 'Acres Monitored', value: 150000, suffix: '+' },
    { label: 'tCO₂e Estimated', value: 45000, suffix: '+' },
    { label: 'Accuracy Rate', value: 94, suffix: '%' },
  ];

  const valueCards = [
    {
      icon: CheckCircleIcon,
      title: 'Farmers Earn',
      description: 'New revenue streams from soil carbon sequestration with transparent, fair pricing.',
      color: 'from-agri-green to-green-600'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Buyers Get Verified Credits',
      description: 'Third-party verified carbon credits with complete traceability and MRV compliance.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: ChartBarIcon,
      title: 'Science-led MRV',
      description: 'IPCC-aligned methodology with satellite data and ground-truth validation.',
      color: 'from-agri-brown-mid to-amber-600'
    }
  ];

  const partnerLogos = [
    { name: 'Verra', logo: 'V' },
    { name: 'Gold Standard', logo: 'GS' },
    { name: 'Climate Action Reserve', logo: 'CAR' },
    { name: 'SBTi', logo: 'SBTi' },
    { name: 'UN Global Compact', logo: 'UN' },
    { name: 'FAO', logo: 'FAO' },
  ];

  return (
    <section ref={ref} className="section-padding bg-white" id="why">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Why AgriCarbonX?
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            The world's most advanced soil carbon intelligence platform, trusted by farmers, corporates, and climate organizations globally.
          </p>
        </motion.div>

        {/* Value Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {valueCards.map((card, index) => (
            <motion.div
              key={index}
              className="glass-card group cursor-pointer interactive-hover"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="heading-md text-agri-charcoal mb-3">
                {card.title}
              </h3>
              
              <p className="text-agri-charcoal/70 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Metrics */}
        <motion.div
          className="bg-gradient-to-br from-agri-green/5 to-agri-brown-mid/5 rounded-3xl p-8 md:p-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-8">
            <h3 className="heading-md text-agri-charcoal mb-2">
              Trusted by the Industry
            </h3>
            <p className="text-agri-charcoal/70">
              Real numbers from our growing ecosystem
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustMetrics.map((metric, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-agri-green mb-2">
                  {inView && (
                    <CountUp
                      end={metric.value}
                      duration={2.5}
                      separator=","
                      suffix={metric.suffix}
                    />
                  )}
                </div>
                <div className="text-sm text-agri-charcoal/70 font-medium">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-lg font-semibold text-agri-charcoal/60 mb-8">
            Verified by Leading Standards Organizations
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {partnerLogos.map((partner, index) => (
              <motion.div
                key={index}
                className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center font-bold text-gray-600 hover:opacity-100 hover:bg-agri-green hover:text-white transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.1, y: -4 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 0.6, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
              >
                {partner.logo}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyAgriCarbonX;