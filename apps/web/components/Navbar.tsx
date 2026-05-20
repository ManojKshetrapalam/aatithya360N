"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const portalLinks = [
  { name: 'Customer Dashboard', href: '/customer' },
  { name: 'Sales CRM', href: '/crm' },
  { name: 'Vendor Portal', href: '/vendor' },
  { name: 'Affiliate Portal', href: '/affiliate' },
  { name: 'Super Admin', href: '/admin' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortalsOpen, setIsPortalsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gold-400 bg-white/90 p-0.5 shadow-inner">
                <Image
                  src="/logo.png"
                  alt="AATITHYA360 Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-secondary">
                AATITHYA<span className="text-gold-500">360</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="font-sans text-sm font-medium hover:text-gold-500 transition-colors">
              Home
            </Link>
            <Link href="/destinations" className="font-sans text-sm font-medium hover:text-gold-500 transition-colors">
              Destinations
            </Link>
            <Link href="/packages" className="font-sans text-sm font-medium hover:text-gold-500 transition-colors">
              Tours & Packages
            </Link>
            <Link href="/hotels" className="font-sans text-sm font-medium hover:text-gold-500 transition-colors">
              Hotels & Resorts
            </Link>
            <Link href="/itinerary" className="font-sans text-sm font-medium text-accent hover:text-accent/90 transition-colors border border-accent/20 px-3 py-1.5 rounded-full bg-accent/5 hover:bg-accent/10">
              Custom Itinerary
            </Link>
            <Link href="/blog" className="font-sans text-sm font-medium hover:text-gold-500 transition-colors">
              Editorial Blog
            </Link>

            {/* Portals Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsPortalsOpen(!isPortalsOpen)}
                onBlur={() => setTimeout(() => setIsPortalsOpen(false), 200)}
                className="flex items-center gap-1 font-sans text-sm font-medium hover:text-gold-500 transition-colors focus:outline-none"
              >
                Portals
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isPortalsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isPortalsOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none z-50 transition-all">
                  <div className="py-1">
                    {portalLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gold-50 hover:text-gold-900 transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/login"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/95 px-5 py-2 rounded-full font-sans text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-lg"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gold-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gold-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-inner">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50"
            >
              Home
            </Link>
            <Link
              href="/destinations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50"
            >
              Destinations
            </Link>
            <Link
              href="/packages"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50"
            >
              Tours & Packages
            </Link>
            <Link
              href="/hotels"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50"
            >
              Hotels & Resorts
            </Link>
            <Link
              href="/itinerary"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-accent hover:bg-accent/5"
            >
              Custom Itinerary Builder
            </Link>
            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50"
            >
              Editorial Blog
            </Link>
            <div className="border-t border-gray-100 my-2 pt-2">
              <span className="block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Portals & Access
              </span>
              {portalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gold-500 hover:bg-gray-50"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 px-3">
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex justify-center items-center bg-secondary text-secondary-foreground hover:bg-secondary/95 px-5 py-3 rounded-full font-sans text-base font-semibold tracking-wide transition-all shadow-md"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
