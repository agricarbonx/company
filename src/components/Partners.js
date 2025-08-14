import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ShieldCheckIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const Partners = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const partnerCategories = [
    {
      title: 'Standards & Certification',
      icon: ShieldCheckIcon,
      color: 'from-green-500 to-green-600',
      partners: [
        { name: 'Verra', description: 'VCS Standard', status: 'verified' },
        { name: 'Gold Standard', description: 'Climate+ Certification', status: 'verified' },
        { name: 'Climate Action Reserve', description: 'CAR Protocol', status: 'verified' },
        { name: 'American Carbon Registry', description: 'ACR Standard', status: 'verified' },
        { name: 'Plan Vivo', description: 'Community Standards', status: 'partner' },
        { name: 'SOCIALCARBON', description: 'Social Benefits', status: 'partner' }
      ]
    },
    {
      title: 'Research Institutions',
      icon: AcademicCapIcon,
      color: 'from-blue-500 to-blue-600',
      partners: [
        { name: 'UC Davis', description: 'Soil Science Research', status: 'active' },
        { name: 'CIMMYT', description: 'Agricultural Research', status: 'active' },
        { name: 'Rothamsted Research', description: 'Long-term Experiments', status: 'active' },
        { name: 'ISRIC', description: 'World Soil Information', status: 'active' },
        { name: 'CGIAR', description: 'Agricultural Innovation', status: 'collaboration' },
        { name: 'Woods Hole Research', description: 'Climate Science', status: 'collaboration' }
      ]
    },
    {
      title: 'Technology Partners',
      icon: BuildingOfficeIcon,
      color: 'from-purple-500 to-purple-600',
      partners: [
        { name: 'Planet Labs', description: 'Satellite Imagery', status: 'active' },
        { name: 'Google Earth Engine', description: 'Geospatial Platform', status: 'active' },
        { name: 'Microsoft AI', description: 'Machine Learning', status: 'active' },
        { name: 'AWS', description: 'Cloud Infrastructure', status: 'active' },
        { name: 'Mapbox', description: 'Mapping Platform', status: 'partner' },
        { name: 'Esri', description: 'GIS Solutions', status: 'partner' }
      ]
    },
    {
      title: 'Global Organizations',
      icon: GlobeAltIcon,
      color: 'from-amber-500 to-amber-600',
      partners: [
        { name: 'FAO', description: 'Food & Agriculture', status: 'collaboration' },
        { name: 'UNEP', description: 'Environment Programme', status: 'collaboration' },
        { name: 'World Bank', description: 'Climate Finance', status: 'collaboration' },
        { name: 'USAID', description: 'Development Programs', status: 'partner' },
        { name: 'European Space Agency', description: 'Satellite Data', status: 'partner' },
        { name: 'CGIAR', description: 'Research Consortium', status: 'partner' }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'partner': return 'bg-purple-100 text-purple-800';
      case 'collaboration': return 'bg-amber-100 text-amber-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'verified': return 'Verified Partner';
      case 'active': return 'Active Collaboration';
      case 'partner': return 'Technology Partner';
      case 'collaboration': return 'Strategic Alliance';
      default: return 'Partner';
    }
  };

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-gray-50 to-white" id="partners">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Trusted Partners
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Collaborating with leading organizations worldwide to ensure the highest standards of scientific rigor and global impact
          </p>
        </motion.div>

        {/* Partner Categories */}
        <div className="space-y-12">
          {partnerCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-agri-charcoal">
                  {category.title}
                </h3>
              </div>

              {/* Partners Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.partners.map((partner, partnerIndex) => (
                  <motion.div
                    key={partnerIndex}
                    className="group p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: categoryIndex * 0.2 + partnerIndex * 0.1 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                  >
                    {/* Partner Logo Placeholder */}
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-gray-600 font-bold text-lg">
                        {partner.name.split(' ').map(word => word[0]).join('').slice(0, 3)}
                      </span>
                    </div>

                    {/* Partner Info */}
                    <div>
                      <h4 className="font-semibold text-agri-charcoal text-lg mb-2 group-hover:text-agri-green transition-colors">
                        {partner.name}
                      </h4>
                      <p className="text-agri-charcoal/70 text-sm mb-3">
                        {partner.description}
                      </p>
                      
                      {/* Status Badge */}
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(partner.status)}`}>
                        {getStatusLabel(partner.status)}
                      </span>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-agri-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-agri-charcoal mb-6">
              Industry Recognition & Certifications
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'ISO 14064-2', description: 'GHG Quantification' },
                { label: 'IPCC Guidelines', description: 'Climate Standards' },
                { label: 'SBTi Validated', description: 'Science-based Targets' },
                { label: 'UN SDG Aligned', description: 'Sustainable Goals' }
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-agri-green to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <ShieldCheckIcon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-agri-charcoal text-sm mb-1">
                    {cert.label}
                  </h4>
                  <p className="text-xs text-agri-charcoal/70">
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Partnership CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <h3 className="text-xl font-semibold text-agri-charcoal mb-4">
            Interested in partnering with us?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Become a Partner
            </motion.button>
            <motion.button
              className="px-8 py-3 border-2 border-agri-green text-agri-green rounded-xl font-semibold hover:bg-agri-green hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Partnership Overview
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;