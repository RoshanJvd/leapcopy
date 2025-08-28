"use client";

import React from 'react';
import Link from 'next/link';

export default function ChainsPage() {
  // Sample data for supported chains
  const chains = [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      description: 'The original cryptocurrency and the world\'s largest blockchain by market capitalization.',
      icon: '₿',
      color: 'bg-orange-500',
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      description: 'A decentralized platform that enables smart contracts and decentralized applications.',
      icon: 'Ξ',
      color: 'bg-purple-600',
    },
    {
      id: 'litecoin',
      name: 'Litecoin',
      description: 'A peer-to-peer cryptocurrency that enables instant, near-zero cost payments to anyone in the world.',
      icon: 'Ł',
      color: 'bg-gray-500',
    },
    {
      id: 'tron',
      name: 'TRON',
      description: 'A blockchain-based operating system that aims to ensure this technology is suitable for daily use.',
      icon: 'TRX',
      color: 'bg-red-600',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-14">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Supported Blockchains
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet supports multiple blockchain networks, allowing you to manage various cryptocurrencies in one secure place.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Launch Dashboard
              </Link>
              <Link
                href="/ecosystem/dApps"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Explore dApps <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Chains grid */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Multi-Chain Support</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Manage multiple cryptocurrencies
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet supports a growing list of blockchain networks, allowing you to manage all your assets in one secure place.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-7xl">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
              {chains.map((chain) => (
                <div key={chain.id} className="relative p-8 rounded-2xl border border-gray-200 hover:border-blue-500 transition-colors duration-300">
                  <div className="flex items-center gap-x-4">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-lg ${chain.color} text-white text-2xl font-bold`}>
                      {chain.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">{chain.name}</h3>
                      <p className="mt-2 text-base leading-7 text-gray-600">{chain.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Cross-Chain Features</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Seamless multi-chain experience
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our wallet is designed to provide a consistent experience across all supported blockchains.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
                    </svg>
                  </div>
                  Real-time Market Data
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Get up-to-date price information and market trends for all supported cryptocurrencies.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                    </svg>
                  </div>
                  Cross-Chain Transfers
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Easily transfer assets between different blockchain networks with our integrated cross-chain functionality.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  Unified Security Model
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Our security architecture provides consistent protection across all supported blockchain networks.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </div>
                  Fast Transaction Processing
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Experience quick transaction confirmations across all supported blockchain networks.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to manage your crypto assets?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Start using Renee Wallet today and take control of your cryptocurrency portfolio across multiple blockchains.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Launch Dashboard
              </Link>
              <Link
                href="/ecosystem/dApps"
                className="text-sm font-semibold leading-6 text-white"
              >
                Explore dApps <span aria-hidden="true">→</span>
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
                  <stop stopColor="#3b82f6" />
                  <stop offset={1} stopColor="#1d4ed8" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}