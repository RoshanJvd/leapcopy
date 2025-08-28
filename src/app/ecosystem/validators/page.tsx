import React from 'react';
import Link from 'next/link';

export default function ValidatorsPage() {
  // Sample data for featured validators
  const featuredValidators = [
    {
      id: 'validator-1',
      name: 'Secure Node',
      network: 'Bitcoin',
      description: 'Highly secure and reliable Bitcoin node with 99.9% uptime.',
      icon: '₿',
      color: 'bg-orange-500',
    },
    {
      id: 'validator-2',
      name: 'Ethereum Staker',
      network: 'Ethereum',
      description: 'Professional Ethereum validator with high performance and security.',
      icon: 'Ξ',
      color: 'bg-purple-600',
    },
    {
      id: 'validator-3',
      name: 'Litecoin Validator',
      network: 'Litecoin',
      description: 'Dedicated Litecoin validator with proven track record.',
      icon: 'Ł',
      color: 'bg-gray-500',
    },
    {
      id: 'validator-4',
      name: 'TRON Power',
      network: 'TRON',
      description: 'High-performance TRON validator with excellent community support.',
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
              Validators Network
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet connects to trusted validators across multiple blockchain networks to ensure secure and reliable transactions.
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

      {/* What are validators section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Blockchain Security</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What are validators?
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Validators are essential participants in blockchain networks that help secure the network, validate transactions, and maintain consensus.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <div className="rounded-lg bg-gray-50 p-8">
              <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900 mb-4">The Role of Validators</h3>
              <p className="text-base leading-7 text-gray-600 mb-6">
                Validators play a crucial role in maintaining the integrity and security of blockchain networks. They are responsible for:
              </p>
              <ul className="list-disc pl-6 space-y-3 text-base leading-7 text-gray-600">
                <li>Verifying transactions to ensure they follow network rules</li>
                <li>Participating in consensus mechanisms to agree on the state of the blockchain</li>
                <li>Securing the network against attacks and malicious behavior</li>
                <li>Processing and adding new blocks to the blockchain</li>
                <li>Maintaining network stability and performance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Featured validators section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Featured Validators</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Trusted network participants
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet connects to these trusted validators to ensure secure and reliable transactions.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-7xl">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
              {featuredValidators.map((validator) => (
                <div key={validator.id} className="relative p-8 rounded-2xl border border-gray-200 hover:border-blue-500 transition-colors duration-300">
                  <div className="flex items-center gap-x-4">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-lg ${validator.color} text-white text-2xl font-bold`}>
                      {validator.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold leading-8 tracking-tight text-gray-900">{validator.name}</h3>
                      <p className="text-sm text-blue-600">{validator.network}</p>
                      <p className="mt-2 text-base leading-7 text-gray-600">{validator.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Validator selection section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Validator Selection</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How we choose validators
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Renee Wallet carefully selects validators based on strict criteria to ensure the highest levels of security and reliability.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  Security Track Record
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  We evaluate validators based on their security history and practices to ensure they meet our high standards.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </div>
                  Performance Metrics
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  We monitor uptime, response time, and transaction throughput to ensure optimal performance.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                    </svg>
                  </div>
                  Community Reputation
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  We consider feedback from the blockchain community and the validator&apos;s reputation among users.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                  </div>
                  Geographic Distribution
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  We select validators from different regions to ensure network resilience and decentralization.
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
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to experience secure blockchain transactions?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Start using Renee Wallet today and benefit from our network of trusted validators.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Launch Dashboard
              </Link>
              <Link
                href="/security"
                className="text-sm font-semibold leading-6 text-white"
              >
                Learn about security <span aria-hidden="true">→</span>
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