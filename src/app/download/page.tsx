'use client';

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

export default function DownloadPage() {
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
              Download <span className="text-primary">Renee Wallet</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Access the Cosmos ecosystem from any device. Choose your platform below to get started.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Download options */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {/* Mobile App */}
          <motion.div variants={scaleUp} className="flex flex-col items-center text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Mobile App</h2>
            <p className="mt-4 text-gray-600">
              Take your crypto on the go with our mobile app for iOS and Android.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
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

          {/* Browser Extension */}
          <motion.div variants={scaleUp} className="flex flex-col items-center text-center">
            <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
              <svg className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Browser Extension</h2>
            <p className="mt-4 text-gray-600">
              Connect to dApps and manage your assets directly from your browser.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-secondary px-5 py-3 text-white hover:bg-secondary/90 transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.003h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.366zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z" />
                </svg>
                <span>Chrome</span>
              </a>
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.612 21.8c.264.094.54.143.814.143 1.003 0 1.964-.579 2.438-1.547L12 13.8l3.136 6.596c.474.968 1.435 1.547 2.438 1.547.274 0 .55-.049.814-.143 1.344-.479 2.04-1.969 1.554-3.332L16.5 9.562l5.346-5.69c.895-1.085.736-2.694-.356-3.595-1.091-.9-2.696-.736-3.595.356l-5.344 5.689L7.206.633c-.9-1.091-2.504-1.246-3.595-.356-1.092.9-1.251 2.51-.356 3.595l5.346 5.69-3.442 8.905c-.486 1.363.21 2.853 1.553 3.332z" />
                </svg>
                <span>Firefox</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop App */}
          <motion.div variants={scaleUp} className="flex flex-col items-center text-center">
            <div className="h-16 w-16 rounded-full bg-accent1/10 flex items-center justify-center mb-6">
              <svg className="h-8 w-8 text-accent1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Desktop App</h2>
            <p className="mt-4 text-gray-600">
              Manage your crypto portfolio with our full-featured desktop application.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-accent1 px-5 py-3 text-white hover:bg-accent1/90 transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
                </svg>
                <span>Windows</span>
              </a>
              <a 
                href="#" 
                className="flex items-center justify-center rounded-md bg-gray-800 px-5 py-3 text-white hover:bg-gray-900 transition-colors"
              >
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  <path d="M11 11h2v6h-2zm0-4h2v2h-2z" />
                </svg>
                <span>macOS</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* FAQ Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="bg-gray-50 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">FAQ</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Frequently Asked Questions</p>
          </motion.div>
          <div className="mx-auto mt-16 max-w-2xl divide-y divide-gray-200 rounded-xl bg-white p-8 shadow-lg ring-1 ring-gray-200 sm:mt-20">
            <motion.div variants={fadeIn} className="py-6">
              <h3 className="text-lg font-semibold leading-7 text-gray-900">Is Renee Wallet free to use?</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Yes, Renee Wallet is completely free to download and use. We may charge small fees for certain premium features or transactions in the future.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="py-6">
              <h3 className="text-lg font-semibold leading-7 text-gray-900">Which cryptocurrencies does Renee Wallet support?</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Renee Wallet supports all major Cosmos ecosystem tokens and chains, including ATOM, OSMO, JUNO, and many more. We&apos;re constantly adding support for new chains.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="py-6">
              <h3 className="text-lg font-semibold leading-7 text-gray-900">How secure is Renee Wallet?</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Renee Wallet employs industry-leading security measures. Your private keys never leave your device, and we use advanced encryption to protect your assets. We also undergo regular security audits.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="py-6">
              <h3 className="text-lg font-semibold leading-7 text-gray-900">Can I use Renee Wallet on multiple devices?</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">Yes, you can use your recovery phrase to access your wallet on multiple devices. Simply download the app on your new device and restore your wallet using your recovery phrase.</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* CTA section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="bg-white py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Ready to get started?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Join thousands of users who trust Renee Wallet for their cryptocurrency management needs.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-primaryDark transition-colors duration-200"
              >
                Download Now
              </a>
              <Link href="/support" className="text-sm font-semibold leading-6 text-gray-900">
                Get Support <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}