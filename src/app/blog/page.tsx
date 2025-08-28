import React from 'react';
import Link from 'next/link';

export default function BlogPage() {
  // Sample blog posts data
  const blogPosts = [
    {
      id: 'post-1',
      title: 'Introducing Renee Wallet: A Secure Cold Wallet Solution',
      excerpt: 'Learn about our new secure cold wallet solution for Bitcoin, Ethereum, and Litecoin with multi-signature support.',
      date: 'June 15, 2023',
      author: 'Renee Team',
      category: 'Announcements',
      readTime: '5 min read',
    },
    {
      id: 'post-2',
      title: 'Understanding Multi-Signature Wallets',
      excerpt: 'Dive deep into how multi-signature wallets work and why they provide enhanced security for your cryptocurrency assets.',
      date: 'June 10, 2023',
      author: 'Security Team',
      category: 'Security',
      readTime: '8 min read',
    },
    {
      id: 'post-3',
      title: 'Best Practices for Securing Your Crypto Assets',
      excerpt: 'Follow these essential security practices to keep your cryptocurrency safe from threats and unauthorized access.',
      date: 'June 5, 2023',
      author: 'Security Team',
      category: 'Security',
      readTime: '6 min read',
    },
    {
      id: 'post-4',
      title: 'The Future of Cryptocurrency in Turkey',
      excerpt: 'Explore the growing adoption of cryptocurrency in Turkey and how Renee Wallet is supporting this emerging market.',
      date: 'May 28, 2023',
      author: 'Market Research Team',
      category: 'Market Insights',
      readTime: '7 min read',
    },
    {
      id: 'post-5',
      title: 'How to Backup and Restore Your Wallet',
      excerpt: 'Learn the step-by-step process to create secure backups of your wallet and how to restore them when needed.',
      date: 'May 20, 2023',
      author: 'Support Team',
      category: 'Tutorials',
      readTime: '4 min read',
    },
    {
      id: 'post-6',
      title: 'Comparing Cold Storage Solutions',
      excerpt: 'A comprehensive comparison of different cold storage solutions for cryptocurrency, including hardware wallets and paper wallets.',
      date: 'May 15, 2023',
      author: 'Research Team',
      category: 'Research',
      readTime: '10 min read',
    },
  ];

  // Sample categories
  const categories = [
    { name: 'All', count: 12 },
    { name: 'Announcements', count: 3 },
    { name: 'Security', count: 4 },
    { name: 'Tutorials', count: 2 },
    { name: 'Market Insights', count: 2 },
    { name: 'Research', count: 1 },
  ];

  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-50 to-white pt-14">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Renee Wallet Blog
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Stay updated with the latest news, tutorials, and insights about cryptocurrency security and Renee Wallet.
            </p>
          </div>
        </div>
      </div>

      {/* Blog content */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-7xl">
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-4">
              {/* Categories sidebar */}
              <div className="lg:col-span-1">
                <h2 className="text-lg font-semibold leading-8 tracking-tight text-gray-900">Categories</h2>
                <ul className="mt-4 space-y-4">
                  {categories.map((category) => (
                    <li key={category.name} className="flex items-center justify-between">
                      <Link href={`#${category.name.toLowerCase()}`} className="text-base leading-7 text-gray-600 hover:text-blue-600">
                        {category.name}
                      </Link>
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                        {category.count}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10">
                  <h2 className="text-lg font-semibold leading-8 tracking-tight text-gray-900">Subscribe to our newsletter</h2>
                  <p className="mt-4 text-base leading-7 text-gray-600">
                    Get the latest updates and news delivered to your inbox.
                  </p>
                  <form className="mt-6">
                    <div className="flex max-w-md gap-x-4">
                      <label htmlFor="email-address" className="sr-only">Email address</label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="min-w-0 flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                        placeholder="Enter your email"
                      />
                      <button
                        type="submit"
                        className="flex-none rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        Subscribe
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Blog posts */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {blogPosts.map((post) => (
                    <article key={post.id} className="flex flex-col items-start">
                      <div className="rounded-lg bg-gray-100 w-full h-48 mb-4"></div>
                      <div className="flex items-center gap-x-4 text-xs">
                        <time dateTime={post.date} className="text-gray-500">
                          {post.date}
                        </time>
                        <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                          {post.category}
                        </span>
                      </div>
                      <div className="group relative">
                        <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                          <Link href={`#${post.id}`}>
                            <span className="absolute inset-0" />
                            {post.title}
                          </Link>
                        </h3>
                        <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{post.excerpt}</p>
                      </div>
                      <div className="relative mt-8 flex items-center gap-x-4">
                        <div className="text-sm leading-6">
                          <p className="font-semibold text-gray-900">
                            <span className="absolute inset-0" />
                            {post.author}
                          </p>
                          <p className="text-gray-600">{post.readTime}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-16 flex items-center justify-between border-t border-gray-200 pt-8">
                  <div className="flex flex-1 justify-between sm:hidden">
                    <a
                      href="#"
                      className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Previous
                    </a>
                    <a
                      href="#"
                      className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Next
                    </a>
                  </div>
                  <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">1</span> to <span className="font-medium">6</span> of{' '}
                        <span className="font-medium">12</span> results
                      </p>
                    </div>
                    <div>
                      <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                        <a
                          href="#"
                          className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                        >
                          <span className="sr-only">Previous</span>
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                          </svg>
                        </a>
                        <a
                          href="#"
                          aria-current="page"
                          className="relative z-10 inline-flex items-center bg-blue-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                          1
                        </a>
                        <a
                          href="#"
                          className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                        >
                          2
                        </a>
                        <a
                          href="#"
                          className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                        >
                          <span className="sr-only">Next</span>
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                          </svg>
                        </a>
                      </nav>
                    </div>
                  </div>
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
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Stay informed about cryptocurrency security</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Subscribe to our newsletter to receive the latest updates, security tips, and insights about cryptocurrency and Renee Wallet.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <div className="flex max-w-md gap-x-4">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="min-w-0 flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6"
                  placeholder="Enter your email"
                />
                <button
                  type="submit"
                  className="flex-none rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Subscribe
                </button>
              </div>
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