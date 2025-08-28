"use client";

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#E8F8E8] text-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-7 gap-8">
          {/* Logo and Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">🐸</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">Renee</span>
            </div>
            <p className="text-gray-600 mb-2">Built with ❤️ by Renee.</p>
            <p className="text-gray-600">Renee operates under Hyphen Labs.</p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Products</h3>
            <ul className="space-y-2">
              <li><Link href="/mobile" className="text-gray-600 hover:text-gray-900">Mobile App</Link></li>
              <li><Link href="/extension" className="text-gray-600 hover:text-gray-900">Extension</Link></li>
              <li><Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link></li>
              <li><Link href="/ecosystem/validators" className="text-gray-600 hover:text-gray-900">Renee Validator</Link></li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Ecosystem</h3>
            <ul className="space-y-2">
              <li><Link href="/ecosystem/chains" className="text-gray-600 hover:text-gray-900">Chains</Link></li>
              <li><Link href="/ecosystem/dApps" className="text-gray-600 hover:text-gray-900">dApps</Link></li>
              <li><Link href="/ecosystem/validators" className="text-gray-600 hover:text-gray-900">Validators</Link></li>
            </ul>
          </div>

          {/* For Builders */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">For Builders</h3>
            <ul className="space-y-2">
              <li><Link href="/for-builders/elements" className="text-gray-600 hover:text-gray-900">Elements</Link></li>
              <li><Link href="/for-builders/snaps" className="text-gray-600 hover:text-gray-900">Snaps</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/blog" className="text-gray-600 hover:text-gray-900">Blog</Link></li>
              <li><Link href="/support" className="text-gray-600 hover:text-gray-900">Support</Link></li>
              <li><Link href="/security" className="text-gray-600 hover:text-gray-900">Security</Link></li>
              <li><Link href="/docs/introduction" className="text-gray-600 hover:text-gray-900">Changelog</Link></li>
              <li><Link href="/docs/introduction" className="text-gray-600 hover:text-gray-900">Media Kit</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Twitter</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Reddit</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-900">Farcaster</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Link href="#" className="text-gray-600 hover:text-gray-900">Careers</Link>
                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">WE&apos;RE HIRING!</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 text-sm">
            &copy; 2025 Renee Wallet. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Terms of Use</Link>
            <Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;