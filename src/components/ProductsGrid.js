import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  MagnifyingGlassIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  CurrencyDollarIcon,
  BeakerIcon
} from '@heroicons/react/24/outline';

const ProductsGrid = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const products = [
    {
      id: 1,
      title: 'TerraVision',
      subtitle: 'Satellite Monitoring Platform',
      description: 'Real-time soil carbon monitoring using advanced satellite imagery and AI-powered analysis.',
      icon: MagnifyingGlassIcon,
      color: 'from-blue-500 to-blue-600',
      features: ['Real-time monitoring', 'AI-powered analysis', 'Historical data'],
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06',
      size: 'large'
    },
    {
      id: 2,
      title: 'CarbonTracker',
      subtitle: 'Field-Level Analytics',
      description: 'Precise carbon sequestration tracking with field-level granularity and predictive modeling.',
      icon: ChartBarIcon,
      color: 'from-agri-green to-green-600',
      features: ['Field-level precision', 'Predictive modeling', 'ROI calculator'],
      image: 'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa',
      size: 'medium'
    },
    {
      id: 3,
      title: 'VerifyPro',
      subtitle: 'MRV Compliance Suite',
      description: 'Comprehensive measurement, reporting, and verification tools for carbon credit certification.',
      icon: ShieldCheckIcon,
      color: 'from-purple-500 to-purple-600',
      features: ['MRV compliance', 'Automated reporting', 'Third-party integration'],
      image: 'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf',
      size: 'medium'
    },
    {
      id: 4,
      title: 'GlobalMarket',
      subtitle: 'Carbon Credit Exchange',
      description: 'Transparent marketplace connecting farmers with carbon credit buyers worldwide.',
      icon: GlobeAltIcon,
      color: 'from-agri-brown-mid to-amber-600',
      features: ['Global marketplace', 'Transparent pricing', 'Instant transactions'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71',
      size: 'large'
    },
    {
      id: 5,
      title: 'FarmFinance',
      subtitle: 'Carbon Revenue Optimizer',
      description: 'Financial planning tools to maximize carbon revenue and optimize farming practices.',
      icon: CurrencyDollarIcon,
      color: 'from-green-500 to-green-600',
      features: ['Revenue optimization', 'Financial planning', 'Practice recommendations'],
      image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2',
      size: 'medium'
    },
    {
      id: 6,
      title: 'SoilLab',
      subtitle: 'Research & Development',
      description: 'Advanced soil analysis and research tools for continuous improvement of carbon models.',
      icon: BeakerIcon,
      color: 'from-indigo-500 to-indigo-600',
      features: ['Advanced analysis', 'Research tools', 'Model improvement'],
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d',
      size: 'medium'
    }
  ];

  const getGridClass = (size, index) => {
    if (size === 'large') {
      return 'lg:col-span-2 lg:row-span-2';
    }
    return 'lg:col-span-1 lg:row-span-1';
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
            Comprehensive tools for soil carbon management, from monitoring to monetization
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-3 lg:grid-rows-3 gap-6 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className={`group relative ${getGridClass(product.size, index)} min-h-[300px]`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative h-full rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <product.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Text Content */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {product.title}
                      </h3>
                      <p className="text-agri-green font-semibold">
                        {product.subtitle}
                      </p>
                    </div>
                    
                    <p className="text-white/90 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2">
                      {product.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2 text-white/80">
                          <div className="w-1.5 h-1.5 bg-agri-green rounded-full" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.button
                      className="mt-4 px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 border border-white/20"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn More
                    </motion.button>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-sm group-hover:scale-150 transition-transform duration-700" />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            className="px-8 py-4 bg-agri-green text-white rounded-xl font-semibold hover:bg-agri-green/90 transition-all duration-300 btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsGrid;