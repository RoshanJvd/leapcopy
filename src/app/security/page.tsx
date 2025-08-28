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

export default function SecurityPage() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-accent2Light to-white">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8"
        >
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Security <span className="text-accent2">First</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
                We&apos;ve built Renee Wallet with security as our top priority. Your private keys never leave your device, and our advanced encryption keeps your assets safe.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Security features section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-accent2">Security Features</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your assets, protected
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
            Renee Wallet employs industry-leading security measures to protect your cryptocurrency assets.
          </p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent2/10">
                  <svg className="h-6 w-6 text-accent2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                <span>Non-Custodial</span>
                </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Your private keys are encrypted and never leave your device. You have full control over your assets at all times.
                </p>
                </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent2/10">
                  <svg className="h-6 w-6 text-accent2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                <span>Audited & Secure</span>
                </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Our codebase undergoes regular security audits by leading blockchain security experts to ensure maximum protection.
                </p>
                </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent2/10">
                  <svg className="h-6 w-6 text-accent2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                <span>Open Source</span>
                </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Our code is open source, allowing the community to review, audit, and contribute to improving security.
                </p>
                </dd>
            </motion.div>
            </dl>
        </div>
      </motion.div>

      {/* Security illustration section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative bg-accent2Light py-24 sm:py-32 mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2 lg:items-center">
              <motion.div variants={fadeIn} className="lg:pr-8">
                <h2 className="text-base font-semibold leading-7 text-accent2">Advanced Protection</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Multi-layered security</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
                  Renee Wallet uses multiple layers of security including encryption, secure key generation, and hardware security module integration.
                </p>
                <div className="mt-8">
                  <Link
                    href="/download"
                    className="rounded-md bg-accent2 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent2/90 transition-colors duration-200"
                  >
                    Download Secure Wallet
                  </Link>
          </div>
              </motion.div>
              <motion.div variants={scaleUp} className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                  <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-accent2Light to-primaryLighter p-8">
                    <div className="text-xl font-semibold text-gray-700">Security Features Illustration</div>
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
        <motion.div variants={fadeIn} className="relative isolate overflow-hidden bg-gradient-to-r from-accent2 to-primary px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to secure your crypto assets?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">
            Download Renee Wallet today and experience the highest level of security for your cryptocurrency.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
              href="/download"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-accent2 shadow-sm hover:bg-gray-100 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
              Download Now
              </Link>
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
                <stop stopColor="#FDBF5C" />
                <stop offset={1} stopColor="#32DA6D" />
                </radialGradient>
              </defs>
            </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}