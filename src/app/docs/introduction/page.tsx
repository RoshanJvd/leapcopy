import React from 'react';
import Link from 'next/link';

export default function DocsIntroductionPage() {
  return (
    <div className="bg-white">
      {/* Documentation header */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-14">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Renee Wallet Documentation
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Everything you need to know about using and integrating with Renee Wallet.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="#getting-started"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Get Started
              </Link>
              <Link href="/support" className="text-sm font-semibold leading-6 text-gray-900">
                Need Help? <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Documentation content */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Introduction section */}
          <div className="py-12 border-b border-gray-200">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Introduction</h2>
            <p className="mt-6 text-lg text-gray-600">
              Renee Wallet is a secure, web-based cold wallet that supports Bitcoin, Ethereum, and Litecoin. 
              Our wallet provides a comprehensive solution for managing your cryptocurrency assets with 
              advanced security features, multi-signature support, and backup options.
            </p>
            <p className="mt-4 text-lg text-gray-600">
              This documentation will guide you through setting up and using Renee Wallet, as well as 
              integrating with our APIs and developer tools.
            </p>
          </div>

          {/* Getting started section */}
          <div id="getting-started" className="py-12 border-b border-gray-200">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Getting Started</h2>
            <p className="mt-6 text-lg text-gray-600">
              Follow these steps to start using Renee Wallet:
            </p>

            <div className="mt-8 space-y-8">
              {/* Step 1 */}
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Create an Account</h3>
                <p className="mt-2 text-base text-gray-600">
                  Visit the <Link href="/dashboard" className="text-blue-600 hover:text-blue-500">Renee Wallet Dashboard</Link> and 
                  click on &ldquo;Create Account&rdquo;. Follow the instructions to set up your wallet.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Secure Your Wallet</h3>
                <p className="mt-2 text-base text-gray-600">
                  Create a strong password and backup your recovery phrase. Store your recovery phrase in a 
                  secure location, as it&apos;s the only way to recover your wallet if you lose access.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Add Funds</h3>
                <p className="mt-2 text-base text-gray-600">
                  Deposit cryptocurrency to your wallet by sending it to your wallet address or by purchasing 
                  directly through our fiat on-ramp partners. For Turkish Lira deposits, use the bank transfer 
                  option in your dashboard.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative pl-16">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                  4
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Manage Your Assets</h3>
                <p className="mt-2 text-base text-gray-600">
                  Use the dashboard to view your portfolio, send and receive cryptocurrency, and track your 
                  transaction history. Enable additional security features like multi-signature support for 
                  enhanced protection.
                </p>
              </div>
            </div>
          </div>

          {/* Key Features section */}
          <div className="py-12 border-b border-gray-200">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Key Features</h2>
            
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {/* Feature 1 */}
              <div className="rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900">Secure Storage</h3>
                <p className="mt-2 text-base text-gray-600">
                  Your private keys are encrypted and never leave your device. We use industry-standard 
                  encryption to protect your assets.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900">Multi-Signature Support</h3>
                <p className="mt-2 text-base text-gray-600">
                  Require multiple signatures to authorize transactions, adding an extra layer of security 
                  for your funds.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900">Backup & Restore</h3>
                <p className="mt-2 text-base text-gray-600">
                  Easily backup your wallet with a recovery phrase and restore it on any device if needed.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900">Fiat Conversion</h3>
                <p className="mt-2 text-base text-gray-600">
                  Deposit Turkish Lira via bank transfer and automatically convert it to USDT (TRC20) for 
                  seamless crypto purchases.
                </p>
              </div>
            </div>
          </div>

          {/* Supported Cryptocurrencies section */}
          <div className="py-12 border-b border-gray-200">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Supported Cryptocurrencies</h2>
            <p className="mt-6 text-lg text-gray-600">
              Renee Wallet currently supports the following cryptocurrencies:
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {/* Bitcoin */}
              <div className="flex items-center space-x-4 rounded-lg border border-gray-200 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-6 w-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.4s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Bitcoin (BTC)</h3>
                  <p className="text-sm text-gray-500">The original cryptocurrency</p>
                </div>
              </div>

              {/* Ethereum */}
              <div className="flex items-center space-x-4 rounded-lg border border-gray-200 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <svg className="h-6 w-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Ethereum (ETH)</h3>
                  <p className="text-sm text-gray-500">Smart contract platform</p>
                </div>
              </div>

              {/* Litecoin */}
              <div className="flex items-center space-x-4 rounded-lg border border-gray-200 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <svg className="h-6 w-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-.738 4.8h2.616l-1.65 6.12 3.96-.588-4.158 8.838H5.7l1.65-6.12-3.96.588 4.158-8.838h3.714z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Litecoin (LTC)</h3>
                  <p className="text-sm text-gray-500">Faster Bitcoin alternative</p>
                </div>
              </div>

              {/* USDT */}
              <div className="flex items-center space-x-4 rounded-lg border border-gray-200 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <svg className="h-6 w-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm0 4.529c3.03 0 5.368.572 5.368 1.282 0 .71-2.338 1.283-5.368 1.283-3.03 0-5.368-.572-5.368-1.283 0-.71 2.338-1.282 5.368-1.282zm0 14.286c-3.03 0-5.368-.572-5.368-1.283V7.95c1.285.63 3.156.997 5.368.997 2.21 0 4.083-.367 5.368-.997v9.582c0 .71-2.338 1.283-5.368 1.283z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Tether (USDT)</h3>
                  <p className="text-sm text-gray-500">TRC20 stablecoin</p>
                </div>
              </div>

              {/* TRON */}
              <div className="flex items-center space-x-4 rounded-lg border border-gray-200 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                  <svg className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.454 11.425L9.6 19.4c-.152.152-.35.228-.547.228-.196 0-.395-.076-.546-.228-.303-.303-.303-.79 0-1.093l5.255-5.254-5.255-5.255c-.303-.302-.303-.79 0-1.092.302-.303.79-.303 1.093 0l6.854 6.854c.303.302.303.79 0 1.092z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">TRON (TRX)</h3>
                  <p className="text-sm text-gray-500">High-throughput blockchain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Documentation sections */}
          <div className="py-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Documentation Sections</h2>
            <p className="mt-6 text-lg text-gray-600">
              Explore our comprehensive documentation to learn more about Renee Wallet:
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* User Guide */}
              <Link href="/docs/user-guide" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">User Guide</h3>
                <p className="mt-2 text-base text-gray-600">
                  Learn how to use Renee Wallet&apos;s features and manage your cryptocurrency assets.
                </p>
              </Link>

              {/* Security */}
              <Link href="/docs/security" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">Security</h3>
                <p className="mt-2 text-base text-gray-600">
                  Understand our security measures and best practices for keeping your assets safe.
                </p>
              </Link>

              {/* API Reference */}
              <Link href="/docs/api" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">API Reference</h3>
                <p className="mt-2 text-base text-gray-600">
                  Integrate with Renee Wallet using our comprehensive API documentation.
                </p>
              </Link>

              {/* Developer Tools */}
              <Link href="/docs/developer-tools" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">Developer Tools</h3>
                <p className="mt-2 text-base text-gray-600">
                  Build on top of Renee Wallet with our Elements and Snaps frameworks.
                </p>
              </Link>

              {/* Fiat Integration */}
              <Link href="/docs/fiat-integration" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">Fiat Integration</h3>
                <p className="mt-2 text-base text-gray-600">
                  Learn about depositing Turkish Lira and automatic conversion to USDT.
                </p>
              </Link>

              {/* FAQs */}
              <Link href="/docs/faqs" className="group rounded-lg border border-gray-200 p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">FAQs</h3>
                <p className="mt-2 text-base text-gray-600">
                  Find answers to commonly asked questions about Renee Wallet.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="relative isolate overflow-hidden bg-blue-600 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to get started?</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Create your Renee Wallet account today and start managing your cryptocurrency assets securely.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Create Account
              </Link>
              <Link href="/support" className="text-sm font-semibold leading-6 text-white">
                Contact Support <span aria-hidden="true">→</span>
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
                  <stop stopColor="#1d4ed8" />
                  <stop offset={1} stopColor="#3b82f6" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}