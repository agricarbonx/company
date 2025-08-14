import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { 
  ChartBarIcon, 
  ArrowTrendingUpIcon, 
  CurrencyDollarIcon, 
  MapIcon,
  CalendarIcon,
  DocumentArrowDownIcon,
  Bars3BottomLeftIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const DashboardPreview = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeMetric, setActiveMetric] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'Total Carbon Sequestered', value: 1247, unit: 'tCO₂e', change: '+12.5%', color: 'text-green-600' },
    { label: 'Active Projects', value: 89, unit: '', change: '+8', color: 'text-blue-600' },
    { label: 'Revenue Generated', value: 156750, unit: '$', change: '+18.2%', color: 'text-emerald-600' },
    { label: 'Farmer Partners', value: 234, unit: '', change: '+15', color: 'text-purple-600' },
  ];

  const recentActivity = [
    { action: 'New soil sample processed', location: 'Farm A-12', time: '2 min ago', status: 'completed' },
    { action: 'Carbon credit verification', location: 'Farm B-5', time: '15 min ago', status: 'pending' },
    { action: 'Payout processed', location: 'Farm C-8', time: '1 hour ago', status: 'completed' },
    { action: 'Field boundary updated', location: 'Farm D-3', time: '2 hours ago', status: 'completed' },
  ];

  const chartData = [
    { month: 'Jan', carbon: 120, revenue: 15200 },
    { month: 'Feb', carbon: 135, revenue: 16800 },
    { month: 'Mar', carbon: 165, revenue: 19500 },
    { month: 'Apr', carbon: 190, revenue: 22800 },
    { month: 'May', carbon: 210, revenue: 25600 },
    { month: 'Jun', carbon: 245, revenue: 28900 },
  ];

  return (
    <section ref={ref} className="section-padding bg-gradient-to-br from-gray-50 to-white" id="dashboard">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="heading-lg text-agri-charcoal mb-4">
            Live Dashboard Preview
          </h2>
          <p className="text-large text-agri-charcoal/70 max-w-2xl mx-auto">
            Real-time insights into your soil carbon projects with comprehensive analytics and automated reporting
          </p>
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-agri-green to-green-600 px-6 py-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <ChartBarIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">AgriCarbonX Dashboard</h3>
                  <p className="text-sm opacity-80">Welcome back, John Farmer</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm opacity-80">Last Updated</p>
                  <p className="text-sm font-medium">
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <BellIcon className="w-6 h-6 opacity-80" />
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 border border-gray-100 cursor-pointer hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  onClick={() => setActiveMetric(index)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${metric.color === 'text-green-600' ? 'bg-green-100' : 
                      metric.color === 'text-blue-600' ? 'bg-blue-100' :
                      metric.color === 'text-emerald-600' ? 'bg-emerald-100' : 'bg-purple-100'
                    } flex items-center justify-center`}>
                      {index === 0 && <ArrowTrendingUpIcon className="w-5 h-5 text-green-600" />}
                      {index === 1 && <MapIcon className="w-5 h-5 text-blue-600" />}
                      {index === 2 && <CurrencyDollarIcon className="w-5 h-5 text-emerald-600" />}
                      {index === 3 && <Bars3BottomLeftIcon className="w-5 h-5 text-purple-600" />}
                    </div>
                    <span className={`text-xs font-medium ${metric.color} bg-opacity-10 px-2 py-1 rounded-full`}>
                      {metric.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-agri-charcoal mb-1">
                    {inView && (
                      <>
                        {metric.unit === '$' && '$'}
                        <CountUp
                          end={metric.value}
                          duration={2}
                          separator=","
                        />
                        {metric.unit && metric.unit !== '$' && ` ${metric.unit}`}
                      </>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 leading-tight">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Chart Section */}
              <div className="lg:col-span-2">
                <motion.div
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-agri-charcoal">
                      Carbon Sequestration Trends
                    </h3>
                    <div className="flex space-x-2">
                      <button className="text-xs px-3 py-1 bg-agri-green text-white rounded-full">
                        6M
                      </button>
                      <button className="text-xs px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-full">
                        1Y
                      </button>
                    </div>
                  </div>
                  
                  {/* Simple Chart Visualization */}
                  <div className="relative h-48">
                    <svg className="w-full h-full" viewBox="0 0 400 200">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#2FB24E" stopOpacity="0.3"/>
                          <stop offset="100%" stopColor="#2FB24E" stopOpacity="0.05"/>
                        </linearGradient>
                      </defs>
                      
                      {/* Grid Lines */}
                      {[40, 80, 120, 160].map((y, i) => (
                        <line key={i} x1="0" y1={y} x2="400" y2={y} stroke="#e5e7eb" strokeWidth="1" />
                      ))}
                      
                      {/* Chart Area */}
                      <motion.path
                        d="M 0 180 Q 67 160, 80 140 T 160 120 T 240 100 T 320 80 T 400 60 L 400 200 L 0 200 Z"
                        fill="url(#chartGradient)"
                        initial={{ pathLength: 0 }}
                        animate={inView ? { pathLength: 1 } : {}}
                        transition={{ duration: 2, delay: 1 }}
                      />
                      
                      {/* Chart Line */}
                      <motion.path
                        d="M 0 180 Q 67 160, 80 140 T 160 120 T 240 100 T 320 80 T 400 60"
                        stroke="#2FB24E"
                        strokeWidth="3"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={inView ? { pathLength: 1 } : {}}
                        transition={{ duration: 2, delay: 1 }}
                      />
                      
                      {/* Data Points */}
                      {chartData.map((point, index) => (
                        <motion.circle
                          key={index}
                          cx={67 * index}
                          cy={180 - (point.carbon - 100) * 2}
                          r="4"
                          fill="#2FB24E"
                          initial={{ scale: 0 }}
                          animate={inView ? { scale: 1 } : {}}
                          transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                        />
                      ))}
                    </svg>
                    
                    {/* Chart Labels */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 px-2">
                      {chartData.map((point) => (
                        <span key={point.month}>{point.month}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Activity Feed */}
              <div className="space-y-6">
                <motion.div
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100"
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  <h3 className="text-lg font-semibold text-agri-charcoal mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3 p-3 rounded-xl hover:bg-white transition-colors"
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                      >
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-agri-charcoal">
                            {activity.action}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.location} • {activity.time}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  className="bg-gradient-to-br from-agri-green/5 to-green-50 rounded-2xl p-6 border border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.2 }}
                >
                  <h3 className="text-lg font-semibold text-agri-charcoal mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center space-x-3 p-3 bg-white rounded-xl hover:bg-gray-50 transition-colors text-left">
                      <DocumentArrowDownIcon className="w-5 h-5 text-agri-green" />
                      <span className="text-sm font-medium text-agri-charcoal">Export Report</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 bg-white rounded-xl hover:bg-gray-50 transition-colors text-left">
                      <CalendarIcon className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-agri-charcoal">Schedule Survey</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 bg-white rounded-xl hover:bg-gray-50 transition-colors text-left">
                      <MapIcon className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-medium text-agri-charcoal">View Map</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Live Demo
            </motion.button>
            <motion.button
              className="px-8 py-3 border-2 border-agri-green text-agri-green rounded-xl font-semibold hover:bg-agri-green hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Interactive Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;