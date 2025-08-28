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

export default function SupportPage() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-accent3Light to-white">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8"
        >
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              We&apos;re Here to <span className="text-accent3">Help</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Get the support you need to make the most of Renee Wallet. Our team is here to help you with any questions or issues.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Support options section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-accent3">Support Options</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Multiple ways to get help
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Choose the support option that works best for you. We&apos;re committed to providing excellent customer service.
          </p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                  <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span>Help Center</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Browse our comprehensive knowledge base with articles, tutorials, and frequently asked questions.
                </p>
                <p className="mt-6">
                  <Link href="/docs" className="text-sm font-semibold leading-6 text-accent3">
                    Visit Help Center <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                  <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span>Email Support</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Send us a detailed message and we&apos;ll get back to you within 24 hours with a comprehensive response.
                </p>
                <p className="mt-6">
                  <a href="mailto:support@Reneewallet.io" className="text-sm font-semibold leading-6 text-accent3">
                    Contact Support <span aria-hidden="true">→</span>
                  </a>
                </p>
              </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                  <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <span>Live Chat</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">
                  Chat with our support team in real-time for immediate assistance with urgent issues.
                </p>
                <p className="mt-6">
                  <a href="#" className="text-sm font-semibold leading-6 text-accent3">
                    Start Chat <span aria-hidden="true">→</span>
                  </a>
                </p>
              </dd>
            </motion.div>
          </dl>
        </div>
      </motion.div>

      {/* Contact form section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative bg-accent3Light py-24 sm:py-32 mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2 lg:items-center">
              <motion.div variants={fadeIn} className="lg:pr-8">
                <h2 className="text-base font-semibold leading-7 text-accent3">Contact Us</h2>
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Get in touch</p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Have a specific question or need personalized help? Fill out the form and we&apos;ll get back to you as soon as possible.
                </p>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-5 w-5 rounded-full bg-accent3/20 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-accent3"></div>
                    </div>
                    <span className="text-sm text-gray-600">Response within 24 hours</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-5 w-5 rounded-full bg-accent3/20 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-accent3"></div>
                    </div>
                    <span className="text-sm text-gray-600">Expert support team</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-5 w-5 rounded-full bg-accent3/20 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-accent3"></div>
                    </div>
                    <span className="text-sm text-gray-600">Available 7 days a week</span>
                  </div>
                </div>
              </motion.div>
              <motion.div variants={scaleUp} className="relative">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent3 focus:ring-accent3 sm:text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent3 focus:ring-accent3 sm:text-sm"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                      Subject
                    </label>
                    <select
                      name="subject"
                      id="subject"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent3 focus:ring-accent3 sm:text-sm"
                    >
                      <option>General Inquiry</option>
                      <option>Technical Support</option>
                      <option>Account Issue</option>
                      <option>Feature Request</option>
                      <option>Bug Report</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent3 focus:ring-accent3 sm:text-sm"
                      placeholder="Describe your issue or question..."
                    />
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="w-full rounded-md bg-accent3 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent3/90 transition-colors duration-200"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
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
        <motion.div variants={fadeIn} className="relative isolate overflow-hidden bg-gradient-to-r from-accent3 to-primary px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Still need help?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">
            Our support team is here to help you get the most out of Renee Wallet.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="mailto:support@Reneewallet.io"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-accent3 shadow-sm hover:bg-gray-100 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Support
            </a>
            <Link href="/docs" className="text-sm font-semibold leading-6 text-white">
              Browse Help Center <span aria-hidden="true">→</span>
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
                <stop stopColor="#3DA5FF" />
                <stop offset={1} stopColor="#32DA6D" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}