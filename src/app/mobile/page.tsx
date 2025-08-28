'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const scaleUp = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1
  }
};

export default function MobilePage() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primaryLighter to-white">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8"
        >
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Renee Wallet <span className="text-primary">Mobile</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Take your crypto portfolio wherever you go with our feature-rich mobile app. Enjoy the same powerful features as our desktop version, optimized for your mobile device.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-black px-5 py-3 text-white hover:bg-gray-800 transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span>App Store</span>
              </a>
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-primary px-5 py-3 text-white hover:bg-primaryDark transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3.18 20.82c.44.2.88.39 1.31.54.86.3 1.77.46 2.69.46.92 0 1.83-.17 2.69-.46.43-.15.87-.34 1.31-.54.9-.41 1.76-.93 2.58-1.56.8-.63 1.55-1.36 2.2-2.18.65-.82 1.21-1.73 1.67-2.71.46-.98.82-2.03 1.06-3.13.24-1.09.36-2.24.36-3.44 0-1.2-.12-2.35-.36-3.44-.24-1.1-.6-2.15-1.06-3.13-.46-.98-1.02-1.89-1.67-2.71-.65-.82-1.4-1.55-2.2-2.18-.82-.63-1.68-1.15-2.58-1.56-.44-.2-.88-.39-1.31-.54-.86-.3-1.77-.46-2.69-.46-.92 0-1.83.17-2.69.46-.43.15-.87.34-1.31.54-.9.41-1.76.93-2.58 1.56-.8.63-1.55 1.36-2.2 2.18-.65.82-1.21 1.73-1.67 2.71-.46.98-.82 2.03-1.06 3.13C.12 5.65 0 6.8 0 8c0 1.2.12 2.35.36 3.44.24 1.1.6 2.15 1.06 3.13.46.98 1.02 1.89 1.67 2.71.65.82 1.4 1.55 2.2 2.18.82.63 1.68 1.15 2.58 1.56zM5 7.47l5.88 5.88L5 19.24v-2.36l3.88-3.53L5 9.83V7.47zm7-1.53v2.12l-2.12 2.13L12 12.32V5.94z" />
                </svg>
                <span>Google Play</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Features section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Mobile Features</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Powerful crypto wallet in your pocket
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our mobile app provides all the features you need to manage your cryptocurrency assets on the go.
          </p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h6v-2H4v2zM4 15h6v-2H4v2zM4 11h6V9H4v2zM4 7h6V5H4v2zM10 3v2H4V3h6z" />
                  </svg>
                </div>
                <span>Portfolio Management</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  View and manage your crypto portfolio with real-time updates, detailed analytics, and performance tracking.
                </p>
              </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Staking & Rewards</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Stake your assets directly from your mobile device and earn rewards with our intuitive staking interface.
                </p>
              </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span>dApp Browser</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Connect to any dApp on the Cosmos ecosystem directly from your mobile wallet with our built-in browser.
                </p>
              </dd>
            </motion.div>
          </dl>
        </div>
      </motion.div>

      {/* Mobile screenshot section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative bg-primaryLighter py-24 sm:py-32 mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2 lg:items-center">
              <motion.div variants={fadeIn} className="lg:pr-8">
                <h2 className="text-base font-semibold leading-7 text-primary">Beautiful Interface</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Designed for mobile</p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Our mobile app features a clean, intuitive interface that makes managing your crypto assets simple and enjoyable.
                </p>
                <div className="mt-8">
                  <Link
                    href="/download"
                    className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-primaryDark transition-colors duration-200"
                  >
                    Download Now
                  </Link>
                </div>
              </motion.div>
              <motion.div variants={scaleUp} className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                  <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-primaryLighter to-secondaryLight p-8">
                    <div className="text-xl font-semibold text-gray-700">Mobile App Screenshot</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl sm:mt-56 sm:px-6 lg:px-8"
      >
        <motion.div variants={fadeIn} className="relative isolate overflow-hidden bg-gradient-to-r from-primary to-secondary px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to take your crypto on the go?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">
            Download Renee Wallet mobile app today and manage your crypto portfolio from anywhere.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Download Mobile App
            </a>
            <Link href="/support" className="text-sm font-semibold leading-6 text-white">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
          <svg
            viewBox="0 0 1024 1024"
            className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            aria-hidden="true"
          >
            <circle cx={512} cy={512} r={512} fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)" fillOpacity="0.7" />
            <defs>
              <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
                <stop stopColor="#32DA6D" />
                <stop offset={1} stopColor="#7421FC" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}