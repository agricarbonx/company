import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import mapboxgl from 'mapbox-gl';
import { 
  MapIcon, 
  EyeIcon, 
  ChartBarIcon, 
  DocumentTextIcon,
  CalendarIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

// Set Mapbox access token
mapboxgl.accessToken = 'pk.eyJ1IjoiYWdyaWNhcmJvbngiLCJhIjoiY21hMWNnazdhMHJ5MDJrc2Y1MXZ6dzIwdiJ9.LxpYompIDRrTAUJoSf3Ivw';

const TerraVision = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const mapContainer = useRef(null);
  const map = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState('ndvi');
  const [timeSliderValue, setTimeSliderValue] = useState(2024);
  const [selectedPlot, setSelectedPlot] = useState(null);

  const features = [
    {
      icon: EyeIcon,
      title: 'Remote SOC Estimation',
      description: 'Accurate soil organic carbon measurement using advanced satellite imagery and AI models.'
    },
    {
      icon: MapIcon,
      title: 'Geo-referenced Reporting',
      description: 'Precise field boundary mapping with detailed plot-level carbon analysis and reporting.'
    },
    {
      icon: DocumentTextIcon,
      title: 'Frictionless MRV',
      description: 'Automated monitoring, reporting, and verification that meets international standards.'
    }
  ];

  const overlayOptions = [
    { id: 'ndvi', name: 'NDVI', color: 'from-red-500 to-green-500', description: 'Vegetation Health' },
    { id: 'soc', name: 'SOC Density', color: 'from-yellow-400 to-amber-600', description: 'Soil Carbon' },
    { id: 'moisture', name: 'Moisture', color: 'from-yellow-200 to-blue-500', description: 'Soil Moisture' },
    { id: 'boundaries', name: 'Field Boundaries', color: 'from-purple-400 to-purple-600', description: 'Plot Borders' }
  ];

  const mockPlotData = [
    { id: 1, name: 'Plot A-1', soc: 2.4, confidence: 94, tco2e: 12.5, lat: 40.7128, lng: -74.0060 },
    { id: 2, name: 'Plot A-2', soc: 1.8, confidence: 91, tco2e: 9.2, lat: 40.7228, lng: -74.0160 },
    { id: 3, name: 'Plot B-1', soc: 3.1, confidence: 96, tco2e: 15.8, lat: 40.7328, lng: -74.0260 },
  ];

  useEffect(() => {
    if (inView && mapContainer.current && !map.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/satellite-v9',
        center: [-74.0060, 40.7128], // NYC coordinates for demo
        zoom: 13,
        pitch: 45,
        bearing: -17.6
      });

      map.current.on('load', () => {
        setMapLoaded(true);
        
        // Add mock data points
        mockPlotData.forEach(plot => {
          const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
            <div class="p-3">
              <h3 class="font-bold text-agri-charcoal">${plot.name}</h3>
              <p class="text-sm text-gray-600">SOC: ${plot.soc}%</p>
              <p class="text-sm text-gray-600">tCO₂e: ${plot.tco2e}</p>
              <p class="text-sm text-gray-600">Confidence: ${plot.confidence}%</p>
            </div>
          `);

          new mapboxgl.Marker({
            color: getSocColor(plot.soc),
            scale: 0.8
          })
            .setLngLat([plot.lng, plot.lat])
            .setPopup(popup)
            .addTo(map.current);
        });
      });
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [inView]);

  const getSocColor = (soc) => {
    if (soc >= 3.0) return '#22c55e'; // High SOC - Green
    if (soc >= 2.0) return '#eab308'; // Medium SOC - Yellow
    return '#ef4444'; // Low SOC - Red
  };

  const handleOverlayChange = (overlayId) => {
    setActiveOverlay(overlayId);
    // In a real implementation, this would update the map layers
  };

  return (
    <section ref={ref} className="section-padding bg-white" id="terravision">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            TerraVision — Deep Dive
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Our flagship platform combines satellite imagery, AI, and ground-truth data to deliver precise soil carbon intelligence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Features Side */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex space-x-4 p-6 glass-card rounded-2xl group hover:bg-agri-green/5 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-agri-green rounded-xl flex items-center justify-center group-hover:bg-agri-green/90 transition-colors">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-agri-charcoal mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-agri-charcoal/70">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              className="w-full px-8 py-4 bg-agri-green text-white rounded-xl font-semibold btn-primary group"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Request TerraVision Pilot</span>
              <motion.span
                className="inline-block ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>

          {/* Interactive Map Side */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Map Controls */}
            <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-agri-charcoal">Map Controls</h3>
                <AdjustmentsHorizontalIcon className="w-5 h-5 text-agri-green" />
              </div>

              {/* Overlay Toggles */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {overlayOptions.map((overlay) => (
                  <button
                    key={overlay.id}
                    onClick={() => handleOverlayChange(overlay.id)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeOverlay === overlay.id
                        ? 'bg-agri-green text-white'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded mb-1 mx-auto bg-gradient-to-r ${overlay.color}`} />
                    <div>{overlay.name}</div>
                    <div className="text-xs opacity-80">{overlay.description}</div>
                  </button>
                ))}
              </div>

              {/* Time Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Time Period</span>
                  <span className="text-sm text-agri-green font-semibold">{timeSliderValue}</span>
                </div>
                <input
                  type="range"
                  min="2020"
                  max="2024"
                  value={timeSliderValue}
                  onChange={(e) => setTimeSliderValue(e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>2020</span>
                  <span>2024</span>
                </div>
              </div>
            </div>

            {/* Map Container */}
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <div
                ref={mapContainer}
                className="w-full h-full"
                style={{ minHeight: '400px' }}
              />

              {/* Map Loading Overlay */}
              {!mapLoaded && (
                <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-4 border-agri-green border-t-transparent rounded-full mx-auto mb-4" />
                    <p className="text-gray-600">Loading TerraVision...</p>
                  </div>
                </div>
              )}

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs">
                <div className="font-semibold text-gray-800 mb-2">SOC Levels</div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded" />
                    <span>High (≥3.0%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded" />
                    <span>Medium (2.0-3.0%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded" />
                    <span>Low (&lt;2.0%)</span>
                  </div>
                </div>
              </div>

              {/* Active Overlay Indicator */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-sm font-medium text-gray-800">
                Active: {overlayOptions.find(o => o.id === activeOverlay)?.name}
              </div>
            </div>

            {/* Plot Summary */}
            <div className="bg-gradient-to-br from-agri-green/5 to-agri-brown-mid/5 rounded-2xl p-6">
              <h3 className="font-semibold text-agri-charcoal mb-4">Field Summary</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-agri-green">2.4%</div>
                  <div className="text-xs text-gray-600">Avg SOC</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">94%</div>
                  <div className="text-xs text-gray-600">Confidence</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-600">37.5</div>
                  <div className="text-xs text-gray-600">tCO₂e Total</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TerraVision;