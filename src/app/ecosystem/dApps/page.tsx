import React from 'react';
import Link from 'next/link';

export default function DAppsPage() {
  // Sample data for featured dApps
  const featuredDApps = [
    {
      id: 'defi-1',
      name: 'DeFi Exchange',
      category: 'DeFi',
      description: 'Decentralized exchange for swapping tokens across multiple blockchains.',
      icon: '🔄',
    },
    {
      id: 'nft-1',
      name: 'NFT Marketplace',
      category: 'NFT',
      description: 'Buy, sell, and trade digital collectibles and artwork as NFTs.',
      icon: '🖼️',
    },
    {
      id: 'game-1',
      name: 'Crypto Game',
      category: 'Gaming',
      description: 'Play-to-earn blockchain game with collectible in-game assets.',
      icon: '🎮',
    },
    {
      id: 'social-1',
      name: 'Decentralized Social',
      category: 'Social',
      description: 'Social media platform built on blockchain technology.',
      icon: '👥',
    },
  ];

  // Sample data for dApp categories
  const categories = [
    { id: 'defi', name: 'DeFi', count: 24, icon: '💰' },
    { id: 'nft', name: 'NFT', count: 18, icon: '🎨' },
    { id: 'gaming', name: 'Gaming', count: 15, icon: '🎲' },
    { id: 'social', name: 'Social', count: 9, icon: '💬' },
    { id: 'utility', name: 'Utility', count: 12, icon: '🔧' },
    { id: 'marketplace', name: 'Marketplace', count: 8, icon: '🛒' },
  ];

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-14">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Explore Decentralized Applications
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Connect to your favorite dApps securely with Renee Wallet and explore the world of decentralized applications.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Launch Dashboard
              </Link>
              <Link
                href="/ecosystem/chains"
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                View Supported Chains <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Categories section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">dApp Categories</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Discover dApps by category
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Explore a wide range of decentralized applications across various categories.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-7xl">
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
              {categories.map((category) => (
                <div key={category.id} className="group relative">
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-100 group-hover:opacity-75">
                    <div className="h-full w-full flex items-center justify-center text-6xl">
                      {category.icon}
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        <Link href={`#${category.id}`}>
                          <span aria-hidden="true" className="absolute inset-0" />
                          {category.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">{category.count} dApps</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured dApps section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Featured dApps</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Popular decentralized applications
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Connect to these popular dApps directly from your Renee Wallet.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-7xl">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
              {featuredDApps.map((dapp) => (
                <div key={dapp.id} className="relative p-8 rounded-2xl border border-gray-200 hover:border-blue-500 transition-colors duration-300">
                  <div className="flex items-center gap-x-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-blue-600 text-white text-2xl font-bold">
                      {dapp.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">{dapp.name}</h3>
                      <p className="text-sm text-blue-600">{dapp.category}</p>
                      <p className="mt-2 text-base leading-7 text-gray-600">{dapp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Integration section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Seamless Integration</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Connect to dApps with ease
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet makes it simple to connect to your favorite decentralized applications.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                  </div>
                  One-Click Connection
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Connect to dApps with a single click, no complicated setup required.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                  </div>
                  Secure Transactions
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  All dApp interactions are secured with the same high-level security as your wallet.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  Permission Control
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Granular control over what information and access you grant to each dApp.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </div>
                  Cross-Chain Support
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Connect to dApps across multiple blockchain networks from a single wallet interface.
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
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to explore the world of dApps?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Start using Renee Wallet today and connect to your favorite decentralized applications securely.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Launch Dashboard
              </Link>
              <Link
                href="/ecosystem/validators"
                className="text-sm font-semibold leading-6 text-white"
              >
                Explore Validators <span aria-hidden="true">→</span>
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