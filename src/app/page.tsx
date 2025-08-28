'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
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

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primaryLighter to-white">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto max-w-7xl px-6 pb-24 pt-32 sm:pb-32 lg:flex lg:px-8 lg:py-40"
        >
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
            <motion.div variants={fadeIn} className="mt-24 sm:mt-32 lg:mt-16">
              <a href="/mobile" className="inline-flex space-x-6">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold leading-6 text-primary ring-1 ring-inset ring-primary/10">
                  New Release
                </span>
                <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-600">
                  <span>Just launched mobile app</span>
                </span>
              </a>
            </motion.div>
            <motion.h1 variants={fadeIn} className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              The Wallet That <span className="text-primary">Understands</span> You
            </motion.h1>
            <motion.p variants={fadeIn} className="mt-6 text-lg leading-8 text-gray-600">
              Meet the wallet that understands you, & the Cosmos. With Renee Wallet, explore staking for rewards, show off your NFTs, manage your portfolio, collect airdrops, and more.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-10 flex items-center gap-x-6">
              <Link
                href="/download"
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-black shadow-sm hover:bg-primaryDark transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Download Now
              </Link>
              <Link href="/security" className="text-sm font-semibold leading-6 text-gray-900">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
          <motion.div 
            variants={scaleUp}
            className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32"
          >
            <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                <div className="w-[48rem] h-[30rem] rounded-md bg-gray-50 p-8 flex items-center justify-center overflow-hidden relative">
                  <Image
                    src="/leap dashboard actual.avif"
                    alt="Renee Wallet Dashboard"
                    width={800}
                    height={600}
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Go all in, your way section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Go all in, your way.
          </h2>
        </motion.div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Staking Feature */}
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <div className="relative h-full w-full">
                  <Image
                    src="/1.avif"
                    alt="Staking Feature"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">
                      Stake your assets, earn rewards, rinse & repeat
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Swaps Feature */}
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <div className="relative h-full w-full">
                  <Image
                    src="/2.avif"
                    alt="Swaps Feature"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">
                      Swap between 100+ tokens on 50+ chains
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Additional Features Row */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Notifications Feature */}
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <div className="relative h-full w-full">
                  <Image
                    src="/3.avif"
                    alt="Swaps Feature"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">
                    Curated mobile notifications for you
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* NFT Feature */}
            <motion.div variants={fadeIn} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <div className="relative h-full w-full">
                  <Image
                    src="/4.avif"
                    alt="Swaps Feature"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">
                    Buy, trade, show off & explore new NFTs
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      {/* Mobile App Showcase Section */}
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
                <div className="mb-4">
                  <p className="text-sm font-semibold text-primary">MOBILE APP</p>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Take the interchain with you!
                </h2>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Experience the full power of Leap Wallet on your mobile device with instant notifications, secure transactions, and seamless cross-chain functionality.
                </p>
                
                {/* Download Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="https://play.google.com/store/apps/details?id=io.leapwallet.cosmos"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-full text-base font-medium text-black bg-primary hover:bg-primaryDark transition-colors duration-200 shadow-lg"
                  >
                    <Image
                      src="/playstore.avif"
                      alt="Google Play Store"
                      width={24}
                      height={24}
                      className="mr-2"
                    />
                    Android
                  </Link>
                  
                  <Link
                    href="https://apps.apple.com/us/app/leap-cosmos/id1642465549"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-full text-base font-medium text-black bg-primary hover:bg-primaryDark transition-colors duration-200 shadow-lg"
                  >
                    <Image
                      src="/IOS.avif"
                      alt="App Store"
                      width={24}
                      height={24}
                      className="mr-2"
                    />
                    iOS
                  </Link>
                </div>
                
                {/* Feature Highlight */}
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Instant notifications
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Receive push notifications for wallet activity, governance, staking, &amp; more.
                  </p>
                  <Link
                    href="/mobile"
                    className="text-primary font-medium hover:text-primaryDark transition-colors duration-200"
                  >
                    Learn more →
                  </Link>
                </div>
              </motion.div>
              
              <motion.div variants={scaleUp} className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                  <Image
                    src="/mobile.avif"
                    alt="Mobile App Screenshot"
                    width={600}
                    height={800}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Security Features Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2 lg:items-center">
            <motion.div variants={scaleUp} className="relative order-last lg:order-first">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <Image
                  src="/frog security.avif"
                  alt="Security Features"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div variants={fadeIn} className="lg:pl-8">
              <h2 className="text-base font-semibold leading-7 text-accent2">Security First</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Your Assets, Protected</p>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                We&apos;ve built Renee Wallet with security as our top priority. Your private keys never leave your device, and our advanced encryption keeps your assets safe.
              </p>
              <div className="mt-8">
                <Link
                  href="/security"
                  className="rounded-md bg-accent2 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent2/90 transition-colors duration-200"
                >
                  Learn About Our Security
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      {/* Browser Extension Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-2 lg:items-center">
            <motion.div variants={fadeIn} className="lg:pr-8">
              <h2 className="text-base font-semibold leading-7 text-secondary">Browser Extension</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Seamless Web3 Integration</p>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Connect to your favorite dApps and Web3 services directly from your browser. Our extension makes interacting with blockchain applications simple and secure.
              </p>
              <div className="mt-8">
                <Link
                  href="/extension"
                  className="rounded-md bg-secondary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-secondary/90 transition-colors duration-200"
                >
                  Get Browser Extension
                </Link>
              </div>
            </motion.div>
            <motion.div variants={scaleUp} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50 shadow-lg">
                <div className="grid grid-cols-3 gap-2 p-8">
                  <Image
                    src="/chrome.avif"
                    alt="Chrome Extension"
                    width={80}
                    height={80}
                    className="w-full h-auto"
                  />
                  <Image
                    src="/brave.avif"
                    alt="Brave Extension"
                    width={80}
                    height={80}
                    className="w-full h-auto"
                  />
                  <Image
                    src="/edge.avif"
                    alt="Edge Extension"
                    width={80}
                    height={80}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      {/* Ecosystem Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative bg-accent3Light py-24 sm:py-32 mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-accent3">Ecosystem</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Explore the Cosmos</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
            Renee Wallet is your gateway to the entire Cosmos ecosystem. Access multiple chains, stake with validators, and interact with dApps all from one wallet.
            </p>
          </motion.div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <motion.div variants={fadeIn} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                    <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span>Multiple Chains</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">Access all your favorite Cosmos chains in one place, with seamless cross-chain transactions.</p>
                </dd>
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                    <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>Staking Rewards</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">Earn passive income by staking your assets with trusted validators directly from your wallet.</p>
                </dd>
              </motion.div>
              <motion.div variants={fadeIn} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent3/10">
                    <svg className="h-6 w-6 text-accent3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <span>dApp Integration</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">Connect to your favorite decentralized applications with just a few clicks.</p>
                </dd>
              </motion.div>
            </dl>
          </div>
        </div>
      </motion.div>
      
      {/* NFT Showcase Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-accent1">NFT Gallery</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Showcase Your Digital Collectibles</p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Display and manage your NFT collection with our beautiful gallery view. Renee Wallet makes it easy to view, send, and receive NFTs across multiple chains.
          </p>
        </motion.div>
        <motion.div variants={scaleUp} className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex flex-col overflow-hidden rounded-lg shadow-lg">
              <div className="flex-shrink-0">
                <Image
                  src={`/${item}.avif`}
                  alt={`NFT Preview ${item}`}
                  width={400}
                  height={300}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div className="flex-1">
                  <p className="text-sm font-medium text-accent1">Collection Name</p>
                  <p className="mt-2 text-xl font-semibold text-gray-900">Digital Artwork #{item}</p>
                  <p className="mt-3 text-base text-gray-500">A unique digital collectible from the popular collection.</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
      
      {/* For Builders Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
      >
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-secondary">For Builders</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Build on Leap Wallet</p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Integrate your dApp with Renee Wallet and reach thousands of active users. Our developer tools make it easy to build on the Cosmos ecosystem.
          </p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-secondary/10">
                  <svg className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span>Elements</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">UI components and tools for developers to build beautiful and functional dApps.</p>
                <p className="mt-6">
                  <Link href="/for-builders/elements" className="text-sm font-semibold leading-6 text-secondary">
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </dd>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-secondary/10">
                  <svg className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span>Snaps</span>
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Extend wallet functionality with custom plugins that enhance the user experience.</p>
                <p className="mt-6">
                  <Link href="/for-builders/snaps" className="text-sm font-semibold leading-6 text-secondary">
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </dd>
            </motion.div>
          </dl>
        </div>
      </motion.div>
      
      {/* Community Section */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative bg-primaryLighter py-24 sm:py-32 mt-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div variants={fadeIn} className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">Community</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Join the Renee Community</p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Connect with other Renee Wallet users, get support, and stay updated on the latest features and developments.
            </p>
          </motion.div>
          <motion.div variants={fadeIn} className="mx-auto mt-10 flex max-w-lg flex-wrap justify-center gap-5">
            {['Twitter', 'Discord', 'Telegram', 'GitHub'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
              >
                {platform}
              </a>
            ))}
          </motion.div>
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
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Start using Renee Wallet today</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">
            Join thousands of users who trust Renee Wallet for their cryptocurrency management needs.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/download"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary shadow-sm hover:bg-gray-100 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
