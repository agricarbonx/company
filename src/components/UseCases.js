import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  TruckIcon, 
  BuildingOfficeIcon, 
  AcademicCapIcon, 
  BeakerIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const UseCases = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState(0);

  const personas = [
    {
      id: 'farmers',
      name: 'Farmers',
      icon: TruckIcon,
      color: 'from-agri-green to-green-600',
      tagline: 'Turn Your Soil Into Revenue',
      description: 'Generate new income streams from sustainable farming practices while improving soil health and crop yields.',
      image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2',
      features: [
        { icon: CurrencyDollarIcon, title: 'Additional Revenue', desc: 'Earn $30-60 per acre annually from carbon credits' },
        { icon: ChartBarIcon, title: 'Soil Health Insights', desc: 'Real-time monitoring of soil carbon and nutrient levels' },
        { icon: TruckIcon, title: 'Practice Optimization', desc: 'Data-driven recommendations for sustainable farming' },
        { icon: ShieldCheckIcon, title: 'Risk Mitigation', desc: 'Diversify income with climate-resilient practices' }
      ],
      cta: 'Estimate My Fields',
      testimonial: {
        quote: "AgriCarbonX helped me understand the true value of my soil. I'm now earning an additional $45/acre while improving my land for future generations.",
        author: "Maria Rodriguez",
        role: "Corn & Soybean Farmer, Iowa"
      }
    },
    {
      id: 'buyers',
      name: 'Carbon Buyers',
      icon: BuildingOfficeIcon,
      color: 'from-blue-500 to-blue-600',
      tagline: 'High-Quality Verified Credits',
      description: 'Access premium soil carbon credits with complete traceability, rigorous MRV, and long-term permanence.',
      image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf',
      features: [
        { icon: ShieldCheckIcon, title: 'Verified Quality', desc: '94% accuracy with third-party validation' },
        { icon: GlobeAltIcon, title: 'Full Traceability', desc: 'Blockchain-based tracking from farm to offset' },
        { icon: ChartBarIcon, title: 'Impact Reporting', desc: 'Detailed ESG metrics and impact dashboards' },
        { icon: BeakerIcon, title: 'Scientific Rigor', desc: 'IPCC-aligned methodology and peer review' }
      ],
      cta: 'Get Verified Credits',
      testimonial: {
        quote: "The transparency and scientific rigor of AgriCarbonX credits gives our stakeholders confidence in our net-zero commitments.",
        author: "David Chen",
        role: "Head of Sustainability, TechCorp"
      }
    },
    {
      id: 'ngos',
      name: 'NGOs',
      icon: GlobeAltIcon,
      color: 'from-emerald-500 to-emerald-600',
      tagline: 'Scale Climate Solutions',
      description: 'Leverage technology to accelerate soil carbon projects and maximize environmental impact across communities.',
      image: 'https://images.unsplash.com/photo-1692369584496-3216a88f94c1',
      features: [
        { icon: GlobeAltIcon, title: 'Community Impact', desc: 'Scale programs across thousands of farmers' },
        { icon: ChartBarIcon, title: 'Impact Measurement', desc: 'Quantify environmental and social benefits' },
        { icon: AcademicCapIcon, title: 'Capacity Building', desc: 'Educational resources and farmer training' },
        { icon: CurrencyDollarIcon, title: 'Funding Access', desc: 'Connect projects with climate financing' }
      ],
      cta: 'Partner with Us',
      testimonial: {
        quote: "AgriCarbonX's technology allows us to monitor and verify impact at scale, helping us demonstrate real climate action to our donors.",
        author: "Dr. Sarah Williams",
        role: "Climate Program Director, GreenFuture NGO"
      }
    },
    {
      id: 'researchers',
      name: 'Researchers',
      icon: BeakerIcon,
      color: 'from-purple-500 to-purple-600',
      tagline: 'Advance Soil Science',
      description: 'Access comprehensive datasets and collaborate on cutting-edge research to advance soil carbon science.',
      image: 'https://images.unsplash.com/photo-1647268772035-85a4cf15d37a',
      features: [
        { icon: BeakerIcon, title: 'Research Data', desc: 'Access to extensive soil carbon datasets' },
        { icon: AcademicCapIcon, title: 'Collaboration', desc: 'Partner with leading research institutions' },
        { icon: ChartBarIcon, title: 'Analysis Tools', desc: 'Advanced analytics and modeling capabilities' },
        { icon: GlobeAltIcon, title: 'Field Studies', desc: 'Support for ground-truth validation research' }
      ],
      cta: 'Join Research Network',
      testimonial: {
        quote: "The granular data from AgriCarbonX has enabled breakthrough research in soil carbon dynamics and climate modeling.",
        author: "Prof. Michael Thompson",
        role: "Soil Science, University of California"
      }
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-white" id="use-cases">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Who We Serve
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Tailored solutions for every stakeholder in the soil carbon ecosystem
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap bg-gray-50 rounded-2xl p-2 gap-2">
            {personas.map((persona, index) => (
              <motion.button
                key={persona.id}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === index
                    ? `bg-gradient-to-r ${persona.color} text-white shadow-lg`
                    : 'text-agri-charcoal/70 hover:text-agri-charcoal hover:bg-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <persona.icon className="w-5 h-5" />
                <span className="hidden sm:block">{persona.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Active Persona Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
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
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${personas[activeTab].color} flex items-center justify-center`}>
                    {React.createElement(personas[activeTab].icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <div>
                    <h3 className="heading-md text-agri-charcoal">
                      {personas[activeTab].name}
                    </h3>
                    <p className="text-agri-green font-semibold text-lg">
                      {personas[activeTab].tagline}
                    </p>
                  </div>
                </div>
                
                <p className="text-large text-agri-charcoal/80 leading-relaxed">
                  {personas[activeTab].description}
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {personas[activeTab].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex space-x-3 p-4 glass-card rounded-xl group hover:bg-gray-50 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-agri-green/10 rounded-lg flex items-center justify-center group-hover:bg-agri-green group-hover:text-white transition-all duration-300">
                        <feature.icon className="w-5 h-5 text-agri-green group-hover:text-white" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-agri-charcoal text-sm mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-agri-charcoal/70">
                        {feature.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Testimonial */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6">
                <blockquote className="text-agri-charcoal/80 italic mb-4">
                  "{personas[activeTab].testimonial.quote}"
                </blockquote>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-agri-green rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {personas[activeTab].testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-agri-charcoal text-sm">
                      {personas[activeTab].testimonial.author}
                    </div>
                    <div className="text-xs text-agri-charcoal/60">
                      {personas[activeTab].testimonial.role}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                className={`w-full px-8 py-4 bg-gradient-to-r ${personas[activeTab].color} text-white rounded-xl font-semibold btn-primary`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {personas[activeTab].cta}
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
                  src={personas[activeTab].image}
                  alt={personas[activeTab].name}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
                {/* Floating Badge */}
                <motion.div
                  className={`absolute top-6 right-6 px-4 py-2 bg-gradient-to-r ${personas[activeTab].color} text-white rounded-full text-sm font-semibold shadow-lg`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {personas[activeTab].name}
                </motion.div>

                {/* Bottom Info Card */}
                <div className="absolute bottom-6 left-6 right-6 glass bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
                  <h4 className="font-semibold mb-1">{personas[activeTab].tagline}</h4>
                  <p className="text-sm opacity-90">Transforming {personas[activeTab].name.toLowerCase()}</p>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className={`absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r ${personas[activeTab].color} rounded-full opacity-60`}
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
        </AnimatePresence>
      </div>
    </section>
  );
};

export default UseCases;