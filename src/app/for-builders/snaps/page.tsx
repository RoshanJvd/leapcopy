import React from 'react';
import Link from 'next/link';

export default function SnapsPage() {
  // Sample snaps data
  const snaps = [
    {
      id: 'snap-1',
      name: 'Transaction Insights',
      description: 'Provides detailed insights and risk analysis for transactions before signing.',
      category: 'Security',
      author: 'Renee Team',
    },
    {
      id: 'snap-2',
      name: 'NFT Viewer',
      description: 'View and manage your NFT collection directly within Renee Wallet.',
      category: 'Assets',
      author: 'Community',
    },
    {
      id: 'snap-3',
      name: 'DeFi Dashboard',
      description: 'Track your DeFi investments, yields, and liquidity positions.',
      category: 'Finance',
      author: 'DeFi Alliance',
    },
    {
      id: 'snap-4',
      name: 'Multi-Signature Manager',
      description: 'Advanced tools for creating and managing multi-signature wallets.',
      category: 'Security',
      author: 'Renee Team',
    },
    {
      id: 'snap-5',
      name: 'Price Alerts',
      description: 'Set custom price alerts for your cryptocurrency assets.',
      category: 'Notifications',
      author: 'Community',
    },
    {
      id: 'snap-6',
      name: 'Tax Reporter',
      description: 'Generate tax reports for your cryptocurrency transactions.',
      category: 'Finance',
      author: 'CryptoTax',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-14">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Renee Wallet Snaps
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Extend Renee Wallet with custom functionality using our Snaps framework.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="#snaps"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Browse Snaps
              </Link>
              <Link href="#develop" className="text-sm font-semibold leading-6 text-gray-900">
                Develop a Snap <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* What are Snaps section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Extensibility</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What are Renee Wallet Snaps?
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Snaps are extensions that add new features and capabilities to Renee Wallet. They run in a secure, sandboxed environment and can be installed by users to customize their wallet experience.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  Secure Execution
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Snaps run in a secure, isolated environment with limited permissions. Users explicitly approve what each Snap can access.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                    </svg>
                  </div>
                  Customizable
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Developers can create Snaps that add new features, integrate with external services, or enhance existing functionality.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                  </div>
                  User-Controlled
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Users choose which Snaps to install and can enable or disable them at any time. All permissions are explicitly granted by the user.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </div>
                  Powerful APIs
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Snaps can access a variety of APIs to interact with the blockchain, display custom UI, store data securely, and communicate with external services.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Snaps section */}
      <div id="snaps" className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Discover</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Featured Snaps
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Explore our collection of Snaps to enhance your Renee Wallet experience.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {snaps.map((snap) => (
              <article key={snap.id} className="flex flex-col items-start justify-between rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 hover:ring-blue-500 transition-all duration-200">
                <div className="flex items-center gap-x-4 text-xs">
                  <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                    {snap.category}
                  </span>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <Link href={`#${snap.id}`}>
                      <span className="absolute inset-0" />
                      {snap.name}
                    </Link>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{snap.description}</p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-gray-900">
                      By {snap.author}
                    </p>
                    <p className="mt-1">
                      <Link href={`#${snap.id}`} className="text-blue-600 hover:text-blue-500">
                        Install Snap
                      </Link>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Develop a Snap section */}
      <div id="develop" className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Build</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Develop Your Own Snap
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Create custom functionality for Renee Wallet with our developer tools and APIs.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Getting Started</h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                Follow these steps to create your first Renee Wallet Snap.
              </p>
              
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-blue-600">What you&apos;ll need</h4>
                <div className="h-px flex-auto bg-gray-100"></div>
              </div>
              <ul className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6 text-gray-600 sm:grid-cols-2 sm:gap-6">
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  Node.js and npm
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  Basic JavaScript knowledge
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  Renee Wallet installed
                </li>
                <li className="flex gap-x-3">
                  <svg className="h-6 w-5 flex-none text-blue-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                  Renee Wallet Developer Account
                </li>
              </ul>

              <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">Installation</h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                Install the Renee Wallet Snaps CLI to get started.
              </p>
              <div className="mt-6 bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-white">
                  <code>npm install -g @renee-wallet/snaps-cli</code>
                </pre>
              </div>

              <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">Create a New Snap</h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                Use the CLI to create a new Snap project.
              </p>
              <div className="mt-6 bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-white">
                  <code>renee-snaps create my-first-snap</code>
                </pre>
              </div>

              <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">Develop and Test</h3>
              <p className="mt-6 text-base leading-7 text-gray-600">
                Start the development server to test your Snap.
              </p>
              <div className="mt-6 bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-white">
                  <code>cd my-first-snap
npm start</code>
                </pre>
              </div>
            </div>
            <div className="p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50 py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-16">
                <div className="mx-auto max-w-xs px-8">
                  <p className="text-base font-semibold text-gray-600">Ready to publish your Snap?</p>
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">Developer Portal</span>
                  </p>
                  <p className="mt-6 text-xs leading-5 text-gray-600">
                    Submit your Snap for review and publish it to the Renee Wallet Snaps directory.
                  </p>
                  <Link
                    href="/developers/portal"
                    className="mt-10 block w-full rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Access Developer Portal
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Join our developer community</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Connect with other Renee Wallet developers, share your Snaps, and get help from our team.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/support"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Join Discord
              </Link>
              <Link href="/docs" className="text-sm font-semibold leading-6 text-white">
                Read Documentation <span aria-hidden="true">→</span>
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