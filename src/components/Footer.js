import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const footerSections = [
    {
      title: 'Products',
      links: [
        { name: 'TerraVision', href: '#terravision' },
        { name: 'CarbonScope', href: '#products' },
        { name: 'EcoImpact', href: '#products' },
        { name: 'ReMilk', href: '#products' },
        { name: 'TerraScan', href: '#products' },
        { name: 'Sustainability Scorecard', href: '#products' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'For Farmers', href: '#use-cases' },
        { name: 'For Corporates', href: '#use-cases' },
        { name: 'For NGOs', href: '#use-cases' },
        { name: 'For Researchers', href: '#use-cases' },
        { name: 'Custom Solutions', href: '#contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#' },
        { name: 'API Reference', href: '#' },
        { name: 'Research Papers', href: '#science' },
        { name: 'Case Studies', href: '#testimonials' },
        { name: 'Blog', href: '#' },
        { name: 'Webinars', href: '#' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#why' },
        { name: 'Our Team', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Press', href: '#' },
        { name: 'Partners', href: '#partners' },
        { name: 'Contact', href: '#contact' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: 'LI' },
    { name: 'Twitter', href: '#', icon: 'TW' },
    { name: 'YouTube', href: '#', icon: 'YT' },
    { name: 'GitHub', href: '#', icon: 'GH' }
  ];

  return (
    <footer ref={ref} className="bg-agri-charcoal text-white" id="footer">
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Company Info */}
            <motion.div
              className="lg:col-span-4"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-agri-green to-agri-brown-mid rounded-xl flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-lg">
                    ACX
                  </span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl">
                    AgriCarbonX
                  </h3>
                  <p className="text-sm text-white/60">
                    Soil Carbon Intelligence
                  </p>
                </div>
              </div>

              <p className="text-white/80 mb-6 leading-relaxed">
                Transforming agriculture through AI-powered soil carbon measurement, verification, and monetization. Join the revolution in sustainable farming.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white/70">
                  <EnvelopeIcon className="w-5 h-5" />
                  <span>hello@agricarbonx.com</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <PhoneIcon className="w-5 h-5" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-white/70">
                  <MapPinIcon className="w-5 h-5" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {footerSections.map((section, sectionIndex) => (
                  <motion.div
                    key={sectionIndex}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + sectionIndex * 0.1 }}
                  >
                    <h4 className="font-semibold text-white mb-4">
                      {section.title}
                    </h4>
                    <ul className="space-y-3">
                      {section.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <a
                            href={link.href}
                            className="text-white/70 hover:text-agri-green transition-colors duration-300 text-sm"
                          >
                            {link.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          className="py-12 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Stay Updated on Soil Carbon Innovation
            </h3>
            <p className="text-white/70 mb-6">
              Get the latest insights on soil carbon science, market trends, and AgriCarbonX updates.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-agri-green focus:bg-white/15 transition-all duration-300"
              />
              <motion.button
                className="px-6 py-3 bg-agri-green text-white rounded-xl font-semibold btn-primary whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          className="py-8 border-t border-white/10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-white/60 text-sm">
              © 2024 AgriCarbonX. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-agri-green transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-agri-green transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-white/60 hover:text-agri-green transition-colors">
                Cookie Policy
              </a>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-agri-green transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xs font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Back to Top */}
        <motion.button
          className="fixed bottom-8 right-8 w-12 h-12 bg-agri-green rounded-full flex items-center justify-center text-white shadow-lg hover:bg-agri-green/90 transition-all duration-300 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <ArrowTopRightOnSquareIcon className="w-6 h-6 rotate-90" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;