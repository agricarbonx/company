import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MapIcon, 
  ChartBarIcon, 
  GlobeAltIcon, 
  BeakerIcon,
  ScannerIcon,
  DocumentChartBarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const ProductsGrid = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [flippedCard, setFlippedCard] = useState(null);

  const products = [
    {
      name: 'TerraVision',
      icon: MapIcon,
      category: 'Satellite Intelligence',
      shortDesc: 'AI-powered soil carbon mapping',
      longDesc: 'Advanced satellite imagery analysis with machine learning models for accurate soil organic carbon estimation and field monitoring.',
      features: ['Real-time SOC mapping', 'NDVI analysis', 'Field boundary detection', 'Historical trends'],
      color: 'from-agri-green to-green-600',
      image: 'https://images.unsplash.com/photo-1647268772035-85a4cf15d37a'
    },
    {
      name: 'CarbonScope',
      icon: ChartBarIcon,
      category: 'Analytics Platform',
      shortDesc: 'Comprehensive carbon analytics',
      longDesc: 'Enterprise-grade dashboard for carbon project management, analytics, and reporting with real-time insights.',
      features: ['Project tracking', 'ROI analysis', 'Custom reports', 'Team collaboration'],
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.unsplash.com/photo-1721545351803-4d2ff6b13c96'
    },
    {
      name: 'EcoImpact',
      icon: GlobeAltIcon,
      category: 'Impact Measurement',
      shortDesc: 'Ecosystem services quantification',
      longDesc: 'Measure and monetize broader ecosystem services beyond carbon including biodiversity and water retention.',
      features: ['Biodiversity scoring', 'Water retention metrics', 'Soil health index', 'Ecosystem valuation'],
      color: 'from-emerald-500 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1720335980168-f60657da3696'
    },
    {
      name: 'ReMilk',
      icon: BeakerIcon,
      category: 'Dairy Sustainability',
      shortDesc: 'Dairy farm carbon tracking',
      longDesc: 'Specialized solution for dairy operations to measure and reduce carbon footprint while improving sustainability.',
      features: ['Methane monitoring', 'Feed optimization', 'Pasture management', 'Sustainability scoring'],
      color: 'from-amber-500 to-amber-600',
      image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf'
    },
    {
      name: 'TerraScan',
      icon: ScannerIcon,
      category: 'Field Verification',
      shortDesc: 'Ground-truth validation system',
      longDesc: 'Mobile app and IoT sensors for field verification and ground-truth data collection to validate satellite estimates.',
      features: ['Mobile soil testing', 'IoT sensor network', 'GPS mapping', 'Data validation'],
      color: 'from-purple-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1692369584496-3216a88f94c1'
    },
    {
      name: 'Sustainability Scorecard',
      icon: DocumentChartBarIcon,
      category: 'ESG Reporting',
      shortDesc: 'Comprehensive ESG metrics',
      longDesc: 'Automated ESG reporting and sustainability scorecards for corporate clients and supply chain transparency.',
      features: ['ESG compliance', 'Supply chain tracking', 'Automated reporting', 'Stakeholder dashboards'],
      color: 'from-agri-brown-mid to-amber-600',
      image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2'
    }
  ];

  const handleCardClick = (index) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <section ref={ref} className="section-padding bg-agri-background" id="products">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Our Product Suite
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Comprehensive tools for measuring, verifying, and monetizing soil carbon across the entire value chain
          </p>
        </motion.div>

        {/* Products Bento Grid */}
        <div className="bento-grid">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer perspective-1000"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handleCardClick(index)}
            >
              <motion.div
                className="relative w-full h-80 card-3d transform-gpu"
                animate={{
                  rotateY: flippedCard === index ? 180 : 0
                }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front of Card */}
                <div 
                  className="absolute inset-0 glass-card rounded-2xl overflow-hidden backface-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-between p-6 text-white">
                    <div>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <product.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-medium opacity-80 mb-2 block">
                        {product.category}
                      </span>
                      <h3 className="text-xl font-bold mb-2">
                        {product.name}
                      </h3>
                    </div>

                    <div>
                      <p className="text-sm opacity-90 mb-4">
                        {product.shortDesc}
                      </p>
                      <div className="flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform duration-300">
                        <span>Learn More</span>
                        <ArrowRightIcon className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Back of Card */}
                <div 
                  className="absolute inset-0 glass-card rounded-2xl p-6 backface-hidden bg-white border"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div className="h-full flex flex-col">
                    <div className="flex items-center mb-4">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${product.color} flex items-center justify-center mr-3`}>
                        <product.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-agri-charcoal">
                          {product.name}
                        </h3>
                        <span className="text-sm text-agri-charcoal/60">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    <p className="text-agri-charcoal/80 text-sm mb-4 flex-grow">
                      {product.longDesc}
                    </p>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-agri-charcoal text-sm">
                        Key Features:
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {product.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center text-xs text-agri-charcoal/70"
                          >
                            <div className="w-2 h-2 bg-agri-green rounded-full mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="w-full mt-4 px-4 py-2 bg-agri-green text-white rounded-lg text-sm font-medium hover:bg-agri-green/90 transition-colors">
                      Request Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-xl font-semibold text-agri-charcoal mb-4">
            Ready to transform your soil management?
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Product Demo
            </motion.button>
            <motion.button
              className="px-8 py-3 border-2 border-agri-green text-agri-green rounded-xl font-semibold hover:bg-agri-green hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Product Guide
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsGrid;