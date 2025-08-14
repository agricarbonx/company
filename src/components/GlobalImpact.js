import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const GlobalImpact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCountry, setSelectedCountry] = useState(null);

  const globalMetrics = [
    { label: 'Countries Active', value: 15, suffix: '+' },
    { label: 'Farmers Engaged', value: 12500, suffix: '+' },
    { label: 'Acres Monitored', value: 850000, suffix: '+' },
    { label: 'CO₂ Sequestered', value: 125000, suffix: ' tons' },
  ];

  const pilotProjects = [
    { country: 'United States', acres: 325000, farmers: 4200, tco2e: 45000, lat: 39.8283, lng: -98.5795 },
    { country: 'Brazil', acres: 180000, farmers: 2800, tco2e: 28000, lat: -14.2350, lng: -51.9253 },
    { country: 'India', acres: 125000, farmers: 3200, tco2e: 18500, lat: 20.5937, lng: 78.9629 },
    { country: 'Kenya', acres: 95000, farmers: 1800, tco2e: 15200, lat: -0.0236, lng: 37.9062 },
    { country: 'Australia', acres: 85000, farmers: 450, tco2e: 12800, lat: -25.2744, lng: 133.7751 },
    { country: 'Mexico', acres: 65000, farmers: 950, tco2e: 9800, lat: 23.6345, lng: -102.5528 },
  ];

  return (
    <section ref={ref} className="section-padding bg-agri-background" id="impact">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Global Impact
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Scaling soil carbon solutions worldwide with measurable climate impact across continents
          </p>
        </motion.div>

        {/* Global Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {globalMetrics.map((metric, index) => (
            <motion.div
              key={index}
              className="text-center p-8 glass-card rounded-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl font-bold text-agri-green mb-2">
                {inView && (
                  <CountUp
                    end={metric.value}
                    duration={2.5}
                    separator=","
                    suffix={metric.suffix}
                  />
                )}
              </div>
              <div className="text-agri-charcoal/70 font-medium">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* World Map Visualization */}
        <motion.div
          className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-semibold text-agri-charcoal text-center mb-8">
            Active Pilot Projects Worldwide
          </h3>
          
          {/* Simplified World Map */}
          <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 h-96 overflow-hidden">
            {/* Background Map Outline */}
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400">
              {/* Simplified world map paths */}
              <path d="M100 150 Q150 120, 200 150 T300 160 T400 150 T500 160 T600 150 T700 160" 
                    stroke="#2FB24E" strokeWidth="2" fill="none" />
              <path d="M150 200 Q200 180, 250 200 T350 210 T450 200 T550 210 T650 200" 
                    stroke="#2FB24E" strokeWidth="2" fill="none" />
              <path d="M200 280 Q300 260, 400 280 T600 290" 
                    stroke="#2FB24E" strokeWidth="2" fill="none" />
            </svg>

            {/* Pilot Project Dots */}
            {pilotProjects.map((project, index) => (
              <motion.div
                key={index}
                className="absolute cursor-pointer"
                style={{
                  left: `${(project.lng + 180) / 360 * 100}%`,
                  top: `${(90 - project.lat) / 180 * 100}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                onHoverStart={() => setSelectedCountry(project)}
                onHoverEnd={() => setSelectedCountry(null)}
                whileHover={{ scale: 1.5 }}
              >
                <div className="relative">
                  <div className="w-4 h-4 bg-agri-green rounded-full animate-ping absolute" />
                  <div className="w-4 h-4 bg-agri-green rounded-full relative" />
                </div>
                
                {/* Tooltip */}
                {selectedCountry === project && (
                  <motion.div
                    className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 min-w-48 z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h4 className="font-semibold text-agri-charcoal mb-2">
                      {project.country}
                    </h4>
                    <div className="text-sm text-agri-charcoal/70 space-y-1">
                      <div>Acres: {project.acres.toLocaleString()}</div>
                      <div>Farmers: {project.farmers.toLocaleString()}</div>
                      <div>tCO₂e: {project.tco2e.toLocaleString()}</div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center space-x-4 text-sm text-agri-charcoal/70">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-agri-green rounded-full animate-pulse" />
                <span>Active Pilot Projects</span>
              </div>
              <div className="text-agri-charcoal/40">|</div>
              <div>Hover over dots for details</div>
            </div>
          </div>
        </motion.div>

        {/* Impact Stories Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Midwest Corn Belt',
              location: 'Iowa, USA',
              impact: '35% increase in SOC',
              story: 'Cover crop adoption led to significant soil carbon gains',
              image: 'https://images.unsplash.com/photo-1572360463110-18939f36219c'
            },
            {
              title: 'Cerrado Regeneration',
              location: 'Mato Grosso, Brazil',
              impact: '2.4 tCO₂e/ha/year',
              story: 'Silvopasture systems boosting carbon sequestration',
              image: 'https://images.unsplash.com/photo-1623211269755-569fec0536d2'
            },
            {
              title: 'Smallholder Farming',
              location: 'Punjab, India',
              impact: '$450 additional income',
              story: 'Farmers earning from soil health improvements',
              image: 'https://images.unsplash.com/photo-1644101211459-7f9be46fad04'
            }
          ].map((story, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold text-lg mb-1">{story.title}</h3>
                  <p className="text-sm opacity-90">{story.location}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-2xl font-bold text-agri-green mb-2">
                  {story.impact}
                </div>
                <p className="text-agri-charcoal/70">
                  {story.story}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalImpact;