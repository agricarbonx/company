import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  BeakerIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  RadioIcon,
  CpuChipIcon,
  ScaleIcon
} from '@heroicons/react/24/outline';

const ScienceMRV = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [expandedSection, setExpandedSection] = useState(null);

  const methodologies = [
    {
      id: 1,
      title: 'Remote Sensing & AI',
      subtitle: 'Satellite-Based SOC Estimation',
      icon: RadioIcon,
      color: 'from-blue-500 to-blue-600',
      accuracy: '94%',
      description: 'Advanced machine learning models process multi-spectral satellite imagery to estimate soil organic carbon with unprecedented accuracy.',
      details: [
        {
          title: 'Data Sources',
          content: 'Sentinel-2 (10m resolution), Landsat-8/9 (30m), Planet Labs (3m), combined with weather data from ECMWF and NOAA.'
        },
        {
          title: 'AI Models',
          content: 'Ensemble of RandomForest, Gradient Boosting, and Convolutional Neural Networks trained on 50,000+ ground truth samples.'
        },
        {
          title: 'Spectral Indices',
          content: 'NDVI, EVI, SAVI, NDWI, and custom soil indices optimized for carbon detection across different soil types.'
        },
        {
          title: 'Temporal Analysis',
          content: 'Time-series analysis of 5+ years of historical data to establish baseline and track changes over time.'
        }
      ]
    },
    {
      id: 2,
      title: 'Ground Truth Validation',
      subtitle: 'Stratified Sampling Protocol',
      icon: BeakerIcon,
      color: 'from-agri-green to-green-600',
      accuracy: '±0.2%',
      description: 'Rigorous field sampling and laboratory analysis following international standards for soil carbon measurement.',
      details: [
        {
          title: 'Sampling Design',
          content: 'Stratified random sampling based on soil type, land use, and predicted SOC variability. Minimum 30 samples per 100 hectares.'
        },
        {
          title: 'Laboratory Analysis',
          content: 'Dry combustion method (LECO TruMac) for total carbon, acid treatment for inorganic carbon removal, following ISO 10694.'
        },
        {
          title: 'Quality Control',
          content: 'Duplicate analysis on 10% of samples, certified reference materials, inter-laboratory comparisons.'
        },
        {
          title: 'Depth Profiling',
          content: 'Sampling at 0-30cm and 30-100cm depths to capture full soil carbon profile and root zone dynamics.'
        }
      ]
    },
    {
      id: 3,
      title: 'MRV Framework',
      subtitle: 'Measurement, Reporting & Verification',
      icon: ShieldCheckIcon,
      color: 'from-purple-500 to-purple-600',
      accuracy: '99.9%',
      description: 'Comprehensive MRV system ensuring transparency, accuracy, and compliance with international carbon standards.',
      details: [
        {
          title: 'Measurement',
          content: 'Automated data collection from satellites, IoT sensors, and field sampling. Real-time quality checks and anomaly detection.'
        },
        {
          title: 'Reporting',
          content: 'Standardized reports following Verra VCS, Gold Standard, and California ARB protocols. Automated generation and submission.'
        },
        {
          title: 'Verification',
          content: 'Third-party auditing by accredited verification bodies. Blockchain-based immutable record keeping.'
        },
        {
          title: 'Uncertainty Analysis',
          content: 'Monte Carlo simulations to quantify uncertainty. Conservative estimates with 95% confidence intervals.'
        }
      ]
    },
    {
      id: 4,
      title: 'Blockchain Traceability',
      subtitle: 'Immutable Carbon Records',
      icon: CpuChipIcon,
      color: 'from-indigo-500 to-indigo-600',
      accuracy: '100%',
      description: 'Blockchain technology ensures complete traceability and prevents double-counting of carbon credits.',
      details: [
        {
          title: 'Smart Contracts',
          content: 'Automated credit issuance based on verified carbon sequestration. Programmable compliance with registry requirements.'
        },
        {
          title: 'Digital Twins',
          content: 'Each field has a digital twin on blockchain containing all measurement data, management practices, and credit history.'
        },
        {
          title: 'Interoperability',
          content: 'Compatible with major carbon registries (Verra, Gold Standard, CAR) and emerging digital MRV platforms.'
        },
        {
          title: 'Transparency',
          content: 'Public dashboard showing real-time carbon sequestration data while protecting farmer privacy.'
        }
      ]
    }
  ];

  const standards = [
    { name: 'Verra VCS', logo: '🌍', status: 'Approved' },
    { name: 'Gold Standard', logo: '🏆', status: 'Certified' },
    { name: 'Climate Action Reserve', logo: '🌿', status: 'Listed' },
    { name: 'IPCC Guidelines', logo: '📊', status: 'Compliant' },
    { name: 'ISO 14064', logo: '✅', status: 'Verified' }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <section ref={ref} className="section-padding bg-agri-charcoal" id="science">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-agri-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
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
            <BeakerIcon className="w-5 h-5" />
            <span className="text-sm font-medium">Science-Based Approach</span>
          </motion.div>
          
          <h2 className="heading-lg text-white mb-4">
            Science & MRV Methodology
          </h2>
          <p className="text-large text-white/80 max-w-3xl mx-auto">
            Our methodology combines cutting-edge remote sensing, AI, and blockchain technology 
            to deliver the most accurate and transparent soil carbon measurement system available.
          </p>
        </motion.div>

        {/* Standards Compliance */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="glass-dark rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-6 text-center">
              Certified & Compliant with International Standards
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {standards.map((standard, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {standard.logo}
                  </div>
                  <div className="text-white font-semibold text-sm mb-1">
                    {standard.name}
                  </div>
                  <div className="text-agri-green text-xs">
                    {standard.status}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Methodology Sections */}
        <div className="space-y-6">
          {methodologies.map((methodology, index) => (
            <motion.div
              key={methodology.id}
              className="glass-dark rounded-2xl border border-white/10 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Header */}
              <div
                className="p-6 cursor-pointer hover:bg-white/5 transition-colors duration-300"
                onClick={() => toggleSection(methodology.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${methodology.color} flex items-center justify-center`}>
                      <methodology.icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {methodology.title}
                      </h3>
                      <p className="text-agri-green font-medium">
                        {methodology.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {methodology.accuracy}
                      </div>
                      <div className="text-white/60 text-sm">
                        Accuracy
                      </div>
                    </div>
                    
                    <motion.div
                      animate={{ rotate: expandedSection === methodology.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDownIcon className="w-6 h-6 text-white/60" />
                    </motion.div>
                  </div>
                </div>
                
                <p className="text-white/80 mt-4 leading-relaxed">
                  {methodology.description}
                </p>
              </div>

              {/* Expandable Content */}
              <AnimatePresence>
                {expandedSection === methodology.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-6 space-y-6">
                      {methodology.details.map((detail, detailIndex) => (
                        <motion.div
                          key={detailIndex}
                          className="flex space-x-4"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: detailIndex * 0.1 }}
                        >
                          <div className="flex-shrink-0 w-2 h-2 bg-agri-green rounded-full mt-2" />
                          <div>
                            <h4 className="text-white font-semibold mb-2">
                              {detail.title}
                            </h4>
                            <p className="text-white/70 leading-relaxed">
                              {detail.content}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-agri-green mb-2">
              50,000+
            </div>
            <div className="text-white/80">
              Ground Truth Samples
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-agri-green mb-2">
              94%
            </div>
            <div className="text-white/80">
              Average Accuracy
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-bold text-agri-green mb-2">
              5+
            </div>
            <div className="text-white/80">
              International Standards
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ScienceMRV;