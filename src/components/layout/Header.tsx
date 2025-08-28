"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
// ...existing code...
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/20/solid';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed w-full bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-10">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <Link href="/" className="flex items-center">
              <span className="sr-only">Renee Wallet</span>
              <div className="h-8 w-auto sm:h-10 text-2xl font-bold text-primary">Renee Wallet</div>
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 -my-2 md:hidden">
            <button
              type="button"
              className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={toggleMenu}
            >
              <span className="sr-only">Open menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          
          {/* Desktop menu */}
          <nav className="hidden md:flex space-x-10" ref={dropdownRef}>
            {/* For Explorers Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('explorers')} 
                className="flex items-center text-base font-medium text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                For Explorers
                <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === 'explorers' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'explorers' && (
                <div className="absolute z-10 -ml-4 mt-3 w-screen max-w-2xl transform px-2 sm:px-0 lg:ml-0 lg:left-1/2 lg:-translate-x-1/2">
                  <div className="rounded-[20px] shadow-[rgba(0,0,0,0.055)_0px_0.711334px_0.711334px_-0.2px,rgba(0,0,0,0.063)_0px_1.93715px_1.93715px_-0.4px,rgba(0,0,0,0.08)_0px_4.25329px_4.25329px_-0.6px,rgba(0,0,0,0.11)_0px_9.44132px_9.44132px_-0.8px,rgba(0,0,0,0.2)_0px_24px_24px_-1px] bg-white border border-[#dedede] overflow-hidden">
                    <div className="flex">
                      {/* Left Side - Main Buttons */}
                      <div className="w-1/2 p-6 border-r border-[#ededed]">
                        <div className="space-y-4">
                          {/* Renee Button */}
                          <button 
                            className="w-full text-left p-4 rounded-[10px] bg-[#d7f5e0] hover:bg-[#c0e8d0] transition-colors duration-200"
                            onMouseEnter={() => setActiveSubDropdown('Renee')}
                          >
                            <div className="w-10 h-10 rounded-[6px] bg-gradient-to-br from-green-400 to-green-600 mb-3"></div>
                            <p className="text-base font-semibold text-black">Renee</p>
                          </button>
                          
                          {/* Ecosystem Button */}
                          <button 
                            className="w-full text-left p-4 rounded-[10px] bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                            onMouseEnter={() => setActiveSubDropdown('ecosystem')}
                          >
                            <div className="w-10 h-10 rounded-[6px] bg-gradient-to-br from-blue-400 to-blue-600 mb-3"></div>
                            <p className="text-base font-semibold text-black">Ecosystem</p>
                          </button>
                        </div>
                      </div>
                      
                      {/* Right Side - Sub Buttons */}
                      <div className="w-1/2 p-6">
                        {/* Renee Sub-buttons */}
                        {activeSubDropdown === 'Renee' && (
                          <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-black mb-4">Renee Suite</h3>
                            
                            <Link href="/mobile" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-green-400 to-green-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Mobile App</p>
                                  <p className="text-xs text-gray-600 mt-1">Explore interchain on-the-go</p>
                                </div>
                              </div>
                            </Link>
                            
                            <Link href="/extension" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Browser Extension</p>
                                  <p className="text-xs text-gray-600 mt-1">Power up your interchain interactions</p>
                                </div>
                              </div>
                            </Link>
                            
                            <Link href="/dashboard" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-purple-400 to-purple-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Renee Dashboard</p>
                                  <p className="text-xs text-gray-600 mt-1">The one-stop dashboard for power users</p>
                                </div>
                              </div>
                            </Link>
                          </div>
                        )}
                        
                        {/* Ecosystem Sub-buttons */}
                        {activeSubDropdown === 'ecosystem' && (
                          <div className="space-y-3">
                            <h3 className="text-lg font-semibold text-black mb-4">Ecosystem</h3>
                            
                            <Link href="/ecosystem/chains" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Chains</p>
                                  <p className="text-xs text-gray-600 mt-1">Explore supported blockchain networks</p>
                                </div>
                              </div>
                            </Link>
                            
                            <Link href="/ecosystem/dapps" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-purple-400 to-purple-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">dApps</p>
                                  <p className="text-xs text-gray-600 mt-1">Discover decentralized applications</p>
                                </div>
                              </div>
                            </Link>
                            
                            <Link href="/ecosystem/validators" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-green-400 to-green-600 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Validators</p>
                                  <p className="text-xs text-gray-600 mt-1">Learn about staking options</p>
                                </div>
                              </div>
                            </Link>
                            
                            {/* Horizontal Line */}
                            <div className="h-px bg-[#ededed] my-4"></div>
                            
                            {/* Ecosystem Updates News */}
                            <Link href="/ecosystem/updates" className="block w-full rounded-[12px] hover:bg-gray-50 transition-colors duration-200">
                              <div className="flex items-start space-x-3 p-3">
                                <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-yellow-400 to-orange-500 flex-shrink-0"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-black">Ecosystem Updates</p>
                                  <p className="text-xs text-gray-600 mt-1">Stay updated with latest developments</p>
                                </div>
                              </div>
                            </Link>
                          </div>
                        )}
                        
                        {/* Default State */}
                        {activeSubDropdown !== 'Renee' && activeSubDropdown !== 'ecosystem' && (
                          <div className="text-center text-gray-500 py-8">
                            <p className="text-sm">Hover over a main button to see options</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* For Builders Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('builders')} 
                className="flex items-center text-base font-medium text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                For Builders
                <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === 'builders' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'builders' && (
                <div className="absolute z-10 -ml-4 mt-3 w-screen max-w-md transform px-2 sm:px-0 lg:ml-0 lg:left-1/2 lg:-translate-x-1/2">
                  <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                    <div className="relative grid gap-6 bg-white px-5 py-6 sm:gap-8 sm:p-8">
                      <Link href="/for-builders/elements" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-purple-400 to-purple-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Elements</p>
                          <p className="mt-1 text-sm text-gray-500">UI components and tools for developers</p>
                        </div>
                      </Link>
                      <Link href="/for-builders/snaps" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-green-400 to-green-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Snaps</p>
                          <p className="mt-1 text-sm text-gray-500">Extend wallet functionality with custom plugins</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Resources Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('resources')} 
                className="flex items-center text-base font-medium text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                Resources
                <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'resources' && (
                <div className="absolute z-10 -ml-4 mt-3 w-screen max-w-md transform px-2 sm:px-0 lg:ml-0 lg:left-1/2 lg:-translate-x-1/2">
                  <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                    <div className="relative grid gap-6 bg-white px-5 py-6 sm:gap-8 sm:p-8">
                      <Link href="/security" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-red-400 to-red-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Security</p>
                          <p className="mt-1 text-sm text-gray-500">Learn about our security measures</p>
                        </div>
                      </Link>
                      <Link href="/blog" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-yellow-400 to-yellow-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Blog</p>
                          <p className="mt-1 text-sm text-gray-500">Latest news, updates and insights</p>
                        </div>
                      </Link>
                      <Link href="/support" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-blue-400 to-red-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Support</p>
                          <p className="mt-1 text-sm text-gray-500">Get help with any issues or questions</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Socials */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('socials')} 
                className="flex items-center text-base font-medium text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                Socials
                <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              
              {activeDropdown === 'socials' && (
                <div className="absolute z-10 -ml-4 mt-3 w-screen max-w-md transform px-2 sm:px-0 lg:ml-0 lg:left-1/2 lg:-translate-x-1/2">
                  <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                    <div className="relative grid gap-6 bg-white px-5 py-6 sm:gap-8 sm:p-8">
                      <Link href="https://x.com/" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-green-400 to-red-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">X</p>
                          <p className="mt-1 text-sm text-gray-500">Or twitter, whatever you call it</p>
                        </div>
                      </Link>
                      <Link href="https://farcaster.xyz/" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-blue-400 to-yellow-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Farcaster</p>
                          <p className="mt-1 text-sm text-gray-500">Building the Cosmos community on web3&apos;s social platform</p>
                        </div>
                      </Link>
                      <Link href="https://www.reddit.com/" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-purple-400 to-red-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">Reddit</p>
                          <p className="mt-1 text-sm text-gray-500">Figuring this one out still, gonna be posting more memes here perhaps</p>
                        </div>
                      </Link>
                      <Link href="https://debank.com/" className="-m-3 p-3 flex items-start rounded-lg hover:bg-gray-50 transition ease-in-out duration-150">
                      <div className="w-8 h-8 rounded-[8px] bg-gradient-to-br from-orange-400 to-red-600 flex-shrink-0"></div>
                        <div className="ml-4">
                          <p className="text-base font-medium text-gray-900">DeBank</p>
                          <p className="mt-1 text-sm text-gray-500">Renee with the whales</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>
          
          <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0">
            <Link href="/download" className="ml-8 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-black bg-primary hover:bg-primaryDark transition-colors duration-200">
              Download
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on mobile menu state */}
      {isMenuOpen && (
        <div className="absolute top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden">
          <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-white divide-y-2 divide-gray-50">
            <div className="pt-5 pb-6 px-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="h-8 w-auto text-xl font-bold text-primary">Renee Wallet</span>
                </div>
                <div className="-mr-2">
                  <button
                    type="button"
                    className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                    onClick={toggleMenu}
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <nav className="grid gap-y-8">
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-900">For Explorers</h3>
                    <div className="pl-3 space-y-2">
                      <Link href="/mobile" className="text-base font-medium text-gray-900 hover:text-primary">Mobile App</Link>
                      <Link href="/extension" className="text-base font-medium text-gray-900 hover:text-primary">Browser Extension</Link>
                      <Link href="/dashboard" className="text-base font-medium text-gray-900 hover:text-primary">Renee Dashboard</Link>
                      <Link href="/ecosystem/chains" className="text-base font-medium text-gray-900 hover:text-primary">Chains</Link>
                      <Link href="/ecosystem/dapps" className="text-base font-medium text-gray-900 hover:text-primary">dApps</Link>
                      <Link href="/ecosystem/validators" className="text-base font-medium text-gray-900 hover:text-primary">Validators</Link>
                      <Link href="/ecosystem/updates" className="text-base font-medium text-gray-900 hover:text-primary">Ecosystem Updates</Link>
                    </div>
                  </div>
                  <Link href="/for-builders/elements" className="text-base font-medium text-gray-900 hover:text-primary">For Builders</Link>
                  <Link href="/security" className="text-base font-medium text-gray-900 hover:text-primary">Security</Link>
                  <Link href="/blog" className="text-base font-medium text-gray-900 hover:text-primary">Blog</Link>
                  <Link href="/support" className="text-base font-medium text-gray-900 hover:text-primary">Support</Link>
                  <Link href="#" className="text-base font-medium text-gray-900 hover:text-primary">Socials</Link>
                </nav>
              </div>
            </div>
            <div className="py-6 px-5 space-y-6">
              <div>
                <Link
                  href="/download"
                  className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary hover:bg-primaryDark transition-colors duration-200"
                >
                  Download
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;