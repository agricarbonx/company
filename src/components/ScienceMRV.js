import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  BeakerIcon, 
  SatelliteIcon, 
  ChartBarIcon, 
  ShieldCheckIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const ScienceMRV = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [expandedSection, setExpandedSection] = useState(null);

  const methodologySteps = [
    {
      title: 'Satellite Data Sources',
      icon: SatelliteIcon,
      description: 'Multi-spectral imagery from leading satellite constellations',
      details: [
        'Sentinel-2: 10m resolution, 5-day revisit cycle',
        'Landsat 8/9: 30m resolution, 16-day cycle',
        'Planet Labs: 3m resolution daily imagery',
        'MODIS: 250m resolution for large-scale trends'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'AI Model Pipeline',
      icon: ChartBarIcon,
      description: 'Advanced machine learning for SOC estimation',
      details: [
        'RandomForest + CNN ensemble architecture',
        'Multi-temporal analysis with LSTM networks',
        'Transfer learning from global soil databases',
        'Uncertainty quantification and confidence intervals'
      ],
      color: 'from-agri-green to-green-600'
    },
    {
      title: 'Ground-truth Validation',
      icon: BeakerIcon,
      description: 'Stratified sampling protocol for model calibration',
      details: [
        'Soil sampling at 0-30cm depth (IPCC guidelines)',
        'Dry combustion method for SOC analysis',
        'GPS-referenced sample locations',
        'Quality control with certified reference materials'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Standards Alignment',
      icon: ShieldCheckIcon,
      description: 'Compliance with international carbon standards',
      details: [
        'Verra VM0017 methodology alignment',
        'Gold Standard requirements compliance',
        'Climate Action Reserve protocols',
        'IPCC 2019 Refinement guidelines'
      ],
      color: 'from-amber-500 to-amber-600'
    }
  ];

  const partners = [
    { name: 'UC Davis', role: 'Soil Science Research', logo: 'UC', status: 'active' },
    { name: 'CIMMYT', role: 'Agricultural Research', logo: 'CIM', status: 'active' },
    { name: 'Rothamsted Research', role: 'Long-term Experiments', logo: 'RR', status: 'active' },
    { name: 'ISRIC', role: 'Soil Information', logo: 'ISR', status: 'active' },
    { name: 'FAO', role: 'Global Monitoring', logo: 'FAO', status: 'collaboration' },
    { name: 'NASA GISS', role: 'Climate Modeling', logo: 'NASA', status: 'collaboration' }
  ];

  const accuracyMetrics = [
    { metric: 'Model Accuracy', value: '94.2%', description: 'R² on validation dataset' },
    { metric: 'RMSE', value: '0.18%', description: 'Root mean square error' },
    { metric: 'Bias', value: '±0.05%', description: 'Systematic error' },
    { metric: 'Confidence', value: '95%', description: 'Statistical confidence interval' }
  ];

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  return (
    <section ref={ref} className="section-padding bg-white" id="science">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Science & MRV
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-3xl mx-auto">
            Our methodology combines cutting-edge remote sensing, machine learning, and ground-truth validation to deliver the world's most accurate soil carbon measurements.
          </p>
        </motion.div>

        {/* Methodology Flow */}
        <div className="mb-16">
          <motion.h3
            className="text-2xl font-semibold text-agri-charcoal text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our Methodology
          </motion.h3>

          <div className="space-y-6">
            {methodologySteps.map((step, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-lg font-semibold text-agri-charcoal">
                        {step.title}
                      </h4>
                      <p className="text-agri-charcoal/70">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedSection === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDownIcon className="w-6 h-6 text-agri-charcoal/50" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedSection === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6">
                        <div className="bg-white rounded-xl p-4 border-l-4 border-l-agri-green">
                          <div className="space-y-3">
                            {step.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start space-x-3">
                                <CheckCircleIcon className="w-5 h-5 text-agri-green mt-0.5 flex-shrink-0" />
                                <span className="text-agri-charcoal/80 text-sm">
                                  {detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Accuracy Metrics */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-agri-charcoal text-center mb-8">
            Validation Results
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {accuracyMetrics.map((metric, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-agri-green/5 to-green-50 rounded-2xl border border-green-100"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-agri-green mb-2">
                  {metric.value}
                </div>
                <div className="font-semibold text-agri-charcoal mb-1">
                  {metric.metric}
                </div>
                <div className="text-sm text-agri-charcoal/70">
                  {metric.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Data Flow Diagram */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <h3 className="text-2xl font-semibold text-agri-charcoal text-center mb-8">
            Data Flow Process
          </h3>
          
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-8">
              {/* Satellite */}
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <SatelliteIcon className="w-10 h-10 text-white" />
                </div>
                <h4 className="font-semibold text-agri-charcoal mb-2">Satellite Data</h4>
                <p className="text-sm text-agri-charcoal/70">Multi-spectral imagery</p>
              </div>

              <ArrowRightIcon className="w-8 h-8 text-agri-green hidden lg:block" />
              
              {/* AI Model */}
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-agri-green to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <ChartBarIcon className="w-10 h-10 text-white" />
                </div>
                <h4 className="font-semibold text-agri-charcoal mb-2">AI Processing</h4>
                <p className="text-sm text-agri-charcoal/70">ML model inference</p>
              </div>

              <ArrowRightIcon className="w-8 h-8 text-agri-green hidden lg:block" />
              
              {/* Ground Truth */}
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BeakerIcon className="w-10 h-10 text-white" />
                </div>
                <h4 className="font-semibold text-agri-charcoal mb-2">Validation</h4>
                <p className="text-sm text-agri-charcoal/70">Ground-truth sampling</p>
              </div>

              <ArrowRightIcon className="w-8 h-8 text-agri-green hidden lg:block" />
              
              {/* Registry */}
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <DocumentTextIcon className="w-10 h-10 text-white" />
                </div>
                <h4 className="font-semibold text-agri-charcoal mb-2">Registry</h4>
                <p className="text-sm text-agri-charcoal/70">Credit issuance</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Research Partners */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <h3 className="text-2xl font-semibold text-agri-charcoal mb-8">
            Research Partners
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
              >
                <div className={`w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center font-bold text-white transition-all duration-300 group-hover:scale-110 ${
                  partner.status === 'active' 
                    ? 'bg-gradient-to-br from-agri-green to-green-600' 
                    : 'bg-gradient-to-br from-gray-400 to-gray-500'
                }`}>
                  {partner.logo}
                </div>
                <h4 className="font-semibold text-agri-charcoal text-sm mb-1">
                  {partner.name}
                </h4>
                <p className="text-xs text-agri-charcoal/70">
                  {partner.role}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.button
            className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Read Our Research Papers</span>
            <ArrowRightIcon className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ScienceMRV;