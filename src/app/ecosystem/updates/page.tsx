"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const EcosystemUpdates = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const scaleUp = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Hero Section */}
      <motion.section 
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8"
        variants={fadeIn}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            variants={scaleUp}
          >
            Ecosystem Updates
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            variants={fadeIn}
          >
            Stay up to date with the latest developments, partnerships, and innovations across the Cosmos ecosystem and beyond.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={scaleUp}
          >
            <Link 
              href="/download"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Download Renee Wallet
            </Link>
            <Link 
              href="/ecosystem/chains"
              className="border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Explore Chains
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Latest Updates */}
      <motion.section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16"
            variants={fadeIn}
          >
            Latest Updates
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Update Card 1 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🔗</span>
                </div>
                <div>
                  <div className="text-sm text-green-600 font-medium">New Chain</div>
                  <div className="text-lg font-semibold text-gray-900">Celestia Integration</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Celestia is now fully supported in Renee Wallet, enabling modular blockchain interactions and data availability.
              </p>
              <div className="text-sm text-gray-500">December 15, 2024</div>
            </motion.div>

            {/* Update Card 2 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🚀</span>
                </div>
                <div>
                  <div className="text-sm text-purple-600 font-medium">Feature Update</div>
                  <div className="text-lg font-semibold text-gray-900">Enhanced Staking</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                New staking features including auto-compound, validator performance metrics, and improved reward tracking.
              </p>
              <div className="text-sm text-gray-500">December 12, 2024</div>
            </motion.div>

            {/* Update Card 3 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🌐</span>
                </div>
                <div>
                  <div className="text-sm text-blue-600 font-medium">Partnership</div>
                  <div className="text-lg font-semibold text-gray-900">Osmosis Collaboration</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Strategic partnership with Osmosis for enhanced DEX integration and improved swap functionality.
              </p>
              <div className="text-sm text-gray-500">December 10, 2024</div>
            </motion.div>

            {/* Update Card 4 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <div>
                  <div className="text-sm text-yellow-600 font-medium">Performance</div>
                  <div className="text-lg font-semibold text-gray-900">Speed Improvements</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Significant performance improvements with faster transaction processing and reduced loading times.
              </p>
              <div className="text-sm text-gray-500">December 8, 2024</div>
            </motion.div>

            {/* Update Card 5 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🛡️</span>
                </div>
                <div>
                  <div className="text-sm text-red-600 font-medium">Security</div>
                  <div className="text-lg font-semibold text-gray-900">Security Audit</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Completed comprehensive security audit with zero critical vulnerabilities found.
              </p>
              <div className="text-sm text-gray-500">December 5, 2024</div>
            </motion.div>

            {/* Update Card 6 */}
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              variants={scaleUp}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div>
                  <div className="text-sm text-indigo-600 font-medium">Mobile Update</div>
                  <div className="text-lg font-semibold text-gray-900">iOS 18 Support</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Full compatibility with iOS 18 and enhanced mobile experience with new gesture controls.
              </p>
              <div className="text-sm text-gray-500">December 3, 2024</div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Newsletter Section */}
      <motion.section 
        className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50"
        variants={fadeIn}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            variants={scaleUp}
          >
            Stay Updated
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 mb-8"
            variants={fadeIn}
          >
            Get the latest ecosystem updates, feature releases, and Cosmos news delivered to your inbox.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
            variants={scaleUp}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 border-2 border-green-200 rounded-full focus:outline-none focus:border-green-500 text-gray-900"
            />
            <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200">
              Subscribe
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 px-4 sm:px-6 lg:px-8"
        variants={fadeIn}
        initial="initial"
        animate="animate"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            variants={scaleUp}
          >
            Ready to Explore the Interchain?
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 mb-8"
            variants={fadeIn}
          >
            Join thousands of users already exploring the Cosmos ecosystem with Renee Wallet.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={scaleUp}
          >
            <Link 
              href="/download"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Download Now
            </Link>
            <Link 
              href="/ecosystem/chains"
              className="border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white px-8 py-3 rounded-full font-medium transition-colors duration-200"
            >
              Explore Ecosystem
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default EcosystemUpdates;
